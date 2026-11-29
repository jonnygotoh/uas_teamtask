
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { user_id, project_name, description } = body;

    if (!user_id || !project_name?.trim()) {
      return Response.json(
        {
          success: false,
          message: "user_id and project_name are required",
        },
        { status: 400 }
      );
    }

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [projectResult]: any = await connection.execute(
        `INSERT INTO projects
         (project_name, description, created_by)
         VALUES (?, ?, ?)`,
        [project_name.trim(), description || null, user_id]
      );

      const project_id = projectResult.insertId;

      await connection.execute(
        `INSERT INTO project_members (project_id, user_id)
         VALUES (?, ?)`,
        [project_id, user_id]
      );

      await connection.commit();

      return Response.json({
        success: true,
        message: "Project created successfully",
        data: {
          project_id,
          project_name: project_name.trim(),
          description: description || null,
          created_by: user_id,
        },
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Project create error:", error);

    return Response.json(
      { success: false, message: "Failed to create project" },
      { status: 500 }
    );
  }
}
