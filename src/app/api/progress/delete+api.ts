
import db from "../../../lib/db";

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const { update_id, user_id } = body;

    if (!update_id || !user_id) {
      return Response.json(
        {
          success: false,
          message: "update_id and user_id are required",
        },
        { status: 400 }
      );
    }

    // Only the original author can delete their update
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
      `DELETE FROM task_updates
       WHERE update_id = ?`,
      [update_id]
    );

    return Response.json({
      success: true,
      message: "Progress update deleted successfully",
    });
  } catch (error) {
    console.error("Delete progress error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to delete progress update",
      },
      { status: 500 }
    );
  }
}
