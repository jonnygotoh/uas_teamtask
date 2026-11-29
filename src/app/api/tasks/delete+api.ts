import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const { user_id, task_id } = body;

    if (!user_id || !task_id) {
      return Response.json(
        {
          success: false,
          message: "user_id and task_id are required",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();

    await connection.beginTransaction();

    // 1. Check task ownership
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

    // 2. Delete related task updates
    await connection.execute(
      `DELETE FROM task_updates
       WHERE task_id = ?`,
      [task_id]
    );

    // 3. Delete the task
    const [deleteResult]: any = await connection.execute(
      `DELETE FROM tasks
       WHERE task_id = ?
       AND created_by = ?`,
      [task_id, user_id]
    );

    if (deleteResult.affectedRows === 0) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Task could not be deleted",
        },
        { status: 404 }
      );
    }

    await connection.commit();

    return Response.json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error: any) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Delete Task API Error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to delete task",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}