
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const room_name = String(body.room_name || "").trim();
    const description = body.description
      ? String(body.description).trim()
      : null;

    const created_by = Number(body.created_by);

    const project_id =
      body.project_id !== null &&
      body.project_id !== undefined &&
      body.project_id !== ""
        ? Number(body.project_id)
        : null;

    if (!room_name || !created_by) {
      return Response.json(
        { success: false, message: "Room name and user are required" },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [users]: any = await connection.query(
      "SELECT user_id FROM users WHERE user_id = ?",
      [created_by]
    );

    if (!users.length) {
      await connection.rollback();

      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    if (project_id !== null) {
      const [projects]: any = await connection.query(
        "SELECT project_id FROM projects WHERE project_id = ?",
        [project_id]
      );

      if (!projects.length) {
        await connection.rollback();

        return Response.json(
          { success: false, message: "Project not found" },
          { status: 404 }
        );
      }
    }

    const [result]: any = await connection.query(
      `INSERT INTO discussion_rooms
       (project_id, room_name, description, created_by)
       VALUES (?, ?, ?, ?)`,
      [project_id, room_name, description, created_by]
    );

    const room_id = result.insertId;

    await connection.query(
      `INSERT INTO discussion_members
       (room_id, user_id)
       VALUES (?, ?)`,
      [room_id, created_by]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Room created successfully",
      room_id,
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Discussion Create Error:", error);

    return Response.json(
      { success: false, message: "Failed to create room" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}
