
import db from "../../../lib/db";

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const { group_id, user_id } = body;

    if (!group_id || !user_id) {
      return Response.json(
        {
          success: false,
          message: "group_id and user_id are required",
        },
        { status: 400 }
      );
    }

    const [groups]: any = await db.query(
      `SELECT g.group_id, g.project_id
       FROM groups g
       JOIN project_members pm
         ON pm.project_id = g.project_id
       WHERE g.group_id = ?
         AND pm.user_id = ?`,
      [group_id, user_id]
    );

    if (groups.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Group not found or access denied",
        },
        { status: 403 }
      );
    }

    await db.query(
      `DELETE FROM groups
       WHERE group_id = ?`,
      [group_id]
    );

    return Response.json({
      success: true,
      message: "Group deleted successfully",
    });
  } catch (error) {
    console.error("Delete group error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to delete group",
      },
      { status: 500 }
    );
  }
}
