
import { pool } from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const room_id = Number(body.room_id);
    const user_id = Number(body.user_id);
    const room_name = String(body.room_name || "").trim();

    const description = body.description
      ? String(body.description).trim()
      : null;

    if (!room_id || !user_id || !room_name) {
      return Response.json(
        { success: false, message: "Invalid room data" },
        { status: 400 }
      );
    }

    const [rooms]: any = await pool.query(
      `SELECT created_by
       FROM discussion_rooms
       WHERE room_id = ?`,
      [room_id]
    );

    if (!rooms.length) {
      return Response.json(
        { success: false, message: "Room not found" },
        { status: 404 }
      );
    }

    if (Number(rooms[0].created_by) !== user_id) {
      return Response.json(
        { success: false, message: "Only creator can update room" },
        { status: 403 }
      );
    }

    await pool.query(
      `UPDATE discussion_rooms
       SET room_name = ?, description = ?
       WHERE room_id = ?`,
      [room_name, description, room_id]
    );

    return Response.json({
      success: true,
      message: "Room updated successfully",
    });
  } catch (error) {
    console.error("Discussion Update Error:", error);

    return Response.json(
      { success: false, message: "Failed to update room" },
      { status: 500 }
    );
  }
}
