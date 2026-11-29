import { pool } from "../../../lib/db";

export async function DELETE(request: Request) {
  let connection: any;

  try {
    const body = await request.json();
    const groupId = Number(body.group_id);

    if (!groupId) {
      return Response.json(
        {
          success: false,
          message: "Group ID is required.",
        },
        { status: 400 }
      );
    }

    connection = await pool.getConnection();

    await connection.beginTransaction();

    const [groups]: any = await connection.query(
      "SELECT group_id FROM `groups` WHERE group_id = ? FOR UPDATE",
      [groupId]
    );

    if (!groups.length) {
      await connection.rollback();

      return Response.json(
        {
          success: false,
          message: "Group not found.",
        },
        { status: 404 }
      );
    }

    // Preserve tasks and detach them from the deleted group
    await connection.query(
      "UPDATE tasks SET group_id = NULL WHERE group_id = ?",
      [groupId]
    );

    await connection.query(
      "DELETE FROM `groups` WHERE group_id = ?",
      [groupId]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Group deleted successfully. Tasks were preserved.",
    });
  } catch (error: any) {
    if (connection) {
      try {
        await connection.rollback();
      } catch {}
    }

    console.error("Delete group error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to delete group.",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}