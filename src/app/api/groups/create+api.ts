import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const groupName = String(body.group_name || "").trim();
    const projectId = Number(body.project_id);
    const userId = Number(body.created_by);

    if (!groupName || !projectId || !userId) {
      return Response.json(
        {
          success: false,
          message: "Group name, project ID and user ID are required.",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Check project exists
    const [projects]: any = await connection.query(
      "SELECT project_id FROM projects WHERE project_id = ?",
      [projectId]
    );

    if (!projects.length) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Project not found.",
        },
        { status: 404 }
      );
    }

    // Check user exists
    const [users]: any = await connection.query(
      "SELECT user_id FROM users WHERE user_id = ?",
      [userId]
    );

    if (!users.length) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 }
      );
    }

    // Insert group according to the actual database schema
    const [result]: any = await connection.query(
      `INSERT INTO \`groups\`
       (group_name, project_id, created_by)
       VALUES (?, ?, ?)`,
      [groupName, projectId, userId]
    );

    await connection.commit();

    return Response.json(
      {
        success: true,
        message: "Group created successfully.",
        group_id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (connection) {
      try {
        await connection.rollback();
      } catch {}
    }

    console.error("Create group error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to create group.",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}