
import { pool } from "../../../lib/db";

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const room_id = Number(body.room_id);
    const user_id = Number(body.user_id);

    if (!room_id || !user_id) {
      return Response.json(
        { success: false, message: "Invalid request" },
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
        { success: false, message: "Only creator can delete room" },
        { status: 403 }
      );
    }

    await pool.query(
      `DELETE FROM discussion_rooms
       WHERE room_id = ?`,
      [room_id]
    );

    return Response.json({
      success: true,
      message: "Room deleted successfully",
    });
  } catch (error) {
    console.error("Discussion Delete Error:", error);

    return Response.json(
      { success: false, message: "Failed to delete room" },
      { status: 500 }
    );
  }
}
