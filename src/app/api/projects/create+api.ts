import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection;

  try {
    const body = await request.json();

    const user_id = Number(body.user_id);
    const project_name = String(body.project_name ?? "").trim();
    const description = body.description ?? null;

    if (!Number.isInteger(user_id) || user_id <= 0 || !project_name) {
      return Response.json(
        {
          success: false,
          message: "Valid user_id and project_name are required",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();

    await connection.beginTransaction();

    const [result] = await connection.execute<any>(
      `INSERT INTO projects (project_name, description, created_by)
       VALUES (?, ?, ?)`,
      [project_name, description, user_id]
    );

    const project_id = result.insertId;

    await connection.execute<any>(
      `INSERT INTO project_members (project_id, user_id)
       VALUES (?, ?)`,
      [project_id, user_id]
    );

    await connection.commit();

    return Response.json(
      {
        success: true,
        message: "Project created successfully",
        data: {
          project_id,
          project_name,
          description,
          created_by: user_id,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (connection) {
      await connection.rollback();
    }

    console.error("CREATE PROJECT ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to create project",
        error: error.message,
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}