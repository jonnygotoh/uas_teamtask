
import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const user_id = Number(searchParams.get("user_id"));
    const room_id = Number(searchParams.get("room_id"));

    if (!user_id) {
      return Response.json(
        { success: false, message: "User ID is required" },
        { status: 400 }
      );
    }

    // GET MESSAGES INSIDE ROOM
    if (room_id) {
      const [members]: any = await pool.query(
        `SELECT room_id
         FROM discussion_members
         WHERE room_id = ? AND user_id = ?`,
        [room_id, user_id]
      );

      if (!members.length) {
        return Response.json(
          { success: false, message: "Room membership required" },
          { status: 403 }
        );
      }

      const [messages]: any = await pool.query(
        `SELECT
            dm.message_id,
            dm.room_id,
            dm.user_id,
            dm.message,
            dm.created_at,
            u.name AS sender_name
         FROM discussion_messages dm
         JOIN users u ON u.user_id = dm.user_id
         WHERE dm.room_id = ?
         ORDER BY dm.created_at ASC, dm.message_id ASC`,
        [room_id]
      );

      return Response.json({
        success: true,
        data: messages,
      });
    }

    // GET ROOM LIST
    const [rooms]: any = await pool.query(
      `SELECT
          dr.room_id,
          dr.room_name,
          dr.description,
          dr.project_id,
          dr.created_by,
          dr.created_at,
          creator.name AS creator_name,
          p.project_name,

          (
            SELECT COUNT(*)
            FROM discussion_members m
            WHERE m.room_id = dr.room_id
          ) AS member_count,

          (
            SELECT COUNT(*)
            FROM discussion_messages msg
            WHERE msg.room_id = dr.room_id
          ) AS message_count,

          (
            SELECT msg.message
            FROM discussion_messages msg
            WHERE msg.room_id = dr.room_id
            ORDER BY msg.created_at DESC, msg.message_id DESC
            LIMIT 1
          ) AS last_message,

          (
            SELECT msg.created_at
            FROM discussion_messages msg
            WHERE msg.room_id = dr.room_id
            ORDER BY msg.created_at DESC, msg.message_id DESC
            LIMIT 1
          ) AS last_message_at

       FROM discussion_rooms dr

       JOIN users creator
         ON creator.user_id = dr.created_by

       LEFT JOIN projects p
         ON p.project_id = dr.project_id

       JOIN discussion_members current_member
         ON current_member.room_id = dr.room_id
         AND current_member.user_id = ?

       ORDER BY COALESCE(
          (
            SELECT msg.created_at
            FROM discussion_messages msg
            WHERE msg.room_id = dr.room_id
            ORDER BY msg.created_at DESC, msg.message_id DESC
            LIMIT 1
          ),
          dr.created_at
       ) DESC`,
      [user_id]
    );

    return Response.json({
      success: true,
      data: rooms,
    });
  } catch (error) {
    console.error("Discussion List Error:", error);

    return Response.json(
      { success: false, message: "Failed to load rooms" },
      { status: 500 }
    );
  }
}

// SEND MESSAGE
export async function POST(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const room_id = Number(body.room_id);
    const user_id = Number(body.user_id);
    const message = String(body.message || "").trim();

    if (!room_id || !user_id || !message) {
      return Response.json(
        { success: false, message: "Invalid message" },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rooms]: any = await connection.query(
      `SELECT room_id
       FROM discussion_rooms
       WHERE room_id = ?`,
      [room_id]
    );

    if (!rooms.length) {
      await connection.rollback();

      return Response.json(
        { success: false, message: "Room not found" },
        { status: 404 }
      );
    }

    const [users]: any = await connection.query(
      `SELECT user_id
       FROM users
       WHERE user_id = ?`,
      [user_id]
    );

    if (!users.length) {
      await connection.rollback();

      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    await connection.query(
      `INSERT IGNORE INTO discussion_members
       (room_id, user_id)
       VALUES (?, ?)`,
      [room_id, user_id]
    );

    const [result]: any = await connection.query(
      `INSERT INTO discussion_messages
       (room_id, user_id, message)
       VALUES (?, ?, ?)`,
      [room_id, user_id, message]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Message sent",
      message_id: result.insertId,
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Discussion Send Message Error:", error);

    return Response.json(
      { success: false, message: "Failed to send message" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}
