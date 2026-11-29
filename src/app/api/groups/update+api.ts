import { pool } from "../../../lib/db";

export async function PUT(request: Request) {
  let connection: any;

  try {
    const body = await request.json();

    const groupId = Number(body.group_id);
    const groupName = String(body.group_name || "").trim();

    if (!groupId || !groupName) {
      return Response.json(
        {
          success: false,
          message: "Group ID and group name are required.",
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

    await connection.query(
      "UPDATE `groups` SET group_name = ? WHERE group_id = ?",
      [groupName, groupId]
    );

    await connection.commit();

    return Response.json({
      success: true,
      message: "Group updated successfully.",
    });
  } catch (error: any) {
    if (connection) {
      try {
        await connection.rollback();
      } catch {}
    }

    console.error("Update group error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to update group.",
      },
      { status: 500 }
    );
  } finally {
    if (connection) {
      connection.release();
    }
  }
}