
import db from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { update_id, user_id, progress, notes } = body;

    if (
      !update_id ||
      !user_id ||
      progress === undefined ||
      progress === null
    ) {
      return Response.json(
        {
          success: false,
          message: "update_id, user_id, and progress are required",
        },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(progress) ||
      progress < 0 ||
      progress > 100
    ) {
      return Response.json(
        {
          success: false,
          message: "Progress must be an integer between 0 and 100",
        },
        { status: 400 }
      );
    }

    // Only the original author can edit their update
    const [updates]: any = await db.query(
      `SELECT tu.update_id
       FROM task_updates tu
       JOIN tasks t
         ON tu.task_id = t.task_id
       JOIN project_members pm
         ON pm.project_id = t.project_id
       WHERE tu.update_id = ?
         AND tu.user_id = ?
         AND pm.user_id = ?`,
      [update_id, user_id, user_id]
    );

    if (updates.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Update not found or access denied",
        },
        { status: 403 }
      );
    }

    await db.query(
      `UPDATE task_updates
       SET progress = ?,
           notes = ?
       WHERE update_id = ?`,
      [progress, notes ?? null, update_id]
    );

    return Response.json({
      success: true,
      message: "Progress update modified successfully",
    });
  } catch (error) {
    console.error("Update progress error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to update progress",
      },
      { status: 500 }
    );
  }
}
