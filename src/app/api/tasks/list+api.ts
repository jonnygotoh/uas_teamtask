import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) {
      return Response.json(
        {
          success: false,
          message: "user_id is required",
        },
        { status: 400 }
      );
    }

    const [rows]: any = await pool.execute(
      `SELECT
          t.task_id,
          t.task_name,
          t.description,
          t.project_id,
          t.group_id,
          t.assigned_to,
          t.created_by,
          t.status,
          DATE_FORMAT(t.deadline, '%Y-%m-%d') AS deadline,
          t.created_at,
          p.project_name
       FROM tasks t
       INNER JOIN projects p
          ON t.project_id = p.project_id
       WHERE t.created_by = ?
       ORDER BY t.created_at DESC`,
      [user_id]
    );

    return Response.json({
      success: true,
      message: "Tasks retrieved successfully",
      data: rows,
    });
  } catch (error: any) {
    console.error("Task list error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to retrieve tasks",
      },
      { status: 500 }
    );
  }
}