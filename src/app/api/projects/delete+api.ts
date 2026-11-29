
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();
    const { user_id, project_id } = body;

    if (!user_id || !project_id) {
      return Response.json(
        {
          success: false,
          message: "user_id dan project_id wajib diisi",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    // 1. Check project ownership
    const [projectRows]: any = await connection.execute(
      `SELECT project_id
       FROM projects
       WHERE project_id = ? AND created_by = ?`,
      [project_id, user_id]
    );

    if (projectRows.length === 0) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Project tidak ditemukan atau bukan milik Anda",
        },
        { status: 404 }
      );
    }

    // 2. Delete task updates
    await connection.execute(
      `DELETE FROM task_updates
       WHERE task_id IN (
         SELECT task_id
         FROM tasks
         WHERE project_id = ?
       )`,
      [project_id]
    );

    // 3. Delete discussions
    await connection.execute(
      `DELETE FROM discussions
       WHERE project_id = ?`,
      [project_id]
    );

    // 4. Delete tasks
    await connection.execute(
      `DELETE FROM tasks
       WHERE project_id = ?`,
      [project_id]
    );

    // 5. Delete groups
    await connection.execute(
      `DELETE FROM \`groups\`
       WHERE project_id = ?`,
      [project_id]
    );

    // 6. Delete project members
    await connection.execute(
      `DELETE FROM project_members
       WHERE project_id = ?`,
      [project_id]
    );

    // 7. Delete project
    await connection.execute(
      `DELETE FROM projects
       WHERE project_id = ? AND created_by = ?`,
      [project_id, user_id]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Project berhasil dihapus beserta data terkait",
    });

  } catch (error: any) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Project Delete Error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Gagal menghapus project",
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      connection.release();
    }
  }
}
