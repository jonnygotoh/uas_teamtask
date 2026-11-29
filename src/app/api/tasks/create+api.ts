import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const {
      user_id,
      project_id,
      task_name,
      description,
      status,
      deadline,
    } = body;

    if (
      !user_id ||
      !project_id ||
      !task_name?.trim()
    ) {
      return Response.json(
        {
          success: false,
          message: "user_id, project_id and task_name are required",
        },
        { status: 400 }
      );
    }

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return Response.json(
        {
          success: false,
          message: "Invalid task status",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();

    // Verify project ownership
    const [projectRows]: any = await connection.execute(
      `SELECT project_id
       FROM projects
       WHERE project_id = ?
       AND created_by = ?`,
      [project_id, user_id]
    );

    if (projectRows.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Project not found or not owned by user",
        },
        { status: 404 }
      );
    }

    const [result]: any = await connection.execute(
      `INSERT INTO tasks
       (
         task_name,
         description,
         project_id,
         group_id,
         assigned_to,
         created_by,
         status,
         deadline
       )
       VALUES (?, ?, ?, NULL, NULL, ?, ?, ?)`,
      [
        task_name.trim(),
        description || null,
        project_id,
        user_id,
        status || "Pending",
        deadline || null,
      ]
    );

    return Response.json({
      success: true,
      message: "Task created successfully",
      data: {
        task_id: result.insertId,
        task_name: task_name.trim(),
        project_id,
        status,
      },
    });
  } catch (error: any) {
    console.error("Task create error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to create task",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}