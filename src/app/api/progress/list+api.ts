
import db from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const task_id = searchParams.get("task_id");
    const user_id = searchParams.get("user_id");

    if (!task_id || !user_id) {
      return Response.json(
        {
          success: false,
          message: "task_id and user_id are required",
        },
        { status: 400 }
      );
    }

    // Check access to task
    const [tasks]: any = await db.query(
      `SELECT t.task_id, t.project_id
       FROM tasks t
       JOIN project_members pm
         ON pm.project_id = t.project_id
       WHERE t.task_id = ?
         AND pm.user_id = ?`,
      [task_id, user_id]
    );

    if (tasks.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Task not found or access denied",
        },
        { status: 403 }
      );
    }

    // Retrieve progress history
    const [updates]: any = await db.query(
      `SELECT
          tu.update_id,
          tu.task_id,
          tu.user_id,
          u.name AS user_name,
          tu.progress,
          tu.notes,
          tu.updated_at
       FROM task_updates tu
       JOIN users u
         ON tu.user_id = u.user_id
       WHERE tu.task_id = ?
       ORDER BY tu.updated_at DESC, tu.update_id DESC`,
      [task_id]
    );

    return Response.json({
      success: true,
      message: "Progress history retrieved successfully",
      data: updates,
    });
  } catch (error) {
    console.error("List progress error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve progress history",
      },
      { status: 500 }
    );
  }
}
