
import db from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { group_id, group_name, user_id } = body;

    if (!group_id || !group_name || !user_id) {
      return Response.json(
        {
          success: false,
          message: "group_id, group_name, and user_id are required",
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
      `UPDATE groups
       SET group_name = ?
       WHERE group_id = ?`,
      [group_name.trim(), group_id]
    );

    return Response.json({
      success: true,
      message: "Group updated successfully",
    });
  } catch (error) {
    console.error("Update group error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to update group",
      },
      { status: 500 }
    );
  }
}
