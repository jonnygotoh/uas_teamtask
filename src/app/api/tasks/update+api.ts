
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const {
      user_id,
      task_id,
      task_name,
      description,
      project_id,
      status,
      deadline,
    } = body;

    if (
      !user_id ||
      !task_id ||
      !task_name?.trim() ||
      !project_id
    ) {
      return Response.json(
        {
          success: false,
          message:
            "user_id, task_id, task_name and project_id are required",
        },
        { status: 400 }
      );
    }

    const allowedStatus = [
      "Pending",
      "In Progress",
      "Completed",
    ];

    if (!allowedStatus.includes(status)) {
      return Response.json(
        {
          success: false,
          message: "Invalid task status",
        },
        { status: 400 }
      );
    }

    if (
      deadline &&
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline)
    ) {
      return Response.json(
        {
          success: false,
          message: "Deadline must use YYYY-MM-DD format",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();

    await connection.beginTransaction();

    // Check task ownership
    const [taskRows]: any = await connection.execute(
      `SELECT task_id
       FROM tasks
       WHERE task_id = ?
       AND created_by = ?
       FOR UPDATE`,
      [task_id, user_id]
    );

    if (taskRows.length === 0) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Task not found or not owned by user",
        },
        { status: 404 }
      );
    }

    // Check project ownership
    const [projectRows]: any = await connection.execute(
      `SELECT project_id
       FROM projects
       WHERE project_id = ?
       AND created_by = ?`,
      [project_id, user_id]
    );

    if (projectRows.length === 0) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Project not found or not owned by user",
        },
        { status: 404 }
      );
    }

    // Update task
    const [updateResult]: any = await connection.execute(
      `UPDATE tasks
       SET task_name = ?,
           description = ?,
           project_id = ?,
           status = ?,
           deadline = ?
       WHERE task_id = ?
       AND created_by = ?`,
      [
        task_name.trim(),
        description || null,
        project_id,
        status,
        deadline || null,
        task_id,
        user_id,
      ]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Task updated successfully",
      affectedRows: updateResult.affectedRows,
    });
  } catch (error: any) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Update Task API Error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to update task",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}
