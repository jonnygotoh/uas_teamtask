
import db from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { task_id, user_id, progress, notes } = body;

    if (
      !task_id ||
      !user_id ||
      progress === undefined ||
      progress === null
    ) {
      return Response.json(
        {
          success: false,
          message: "task_id, user_id, and progress are required",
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

    // Check project membership through task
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

    const [result]: any = await db.query(
      `INSERT INTO task_updates
       (task_id, user_id, progress, notes)
       VALUES (?, ?, ?, ?)`,
      [task_id, user_id, progress, notes || null]
    );

    return Response.json(
      {
        success: true,
        message: "Progress update created successfully",
        update_id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create progress error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to create progress update",
      },
      { status: 500 }
    );
  }
}
