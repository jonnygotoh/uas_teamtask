
import { pool } from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const groupId = Number(body.group_id);
    const groupName = String(body.group_name || "").trim();
    const projectId = Number(body.project_id);

    if (!groupId || !groupName || !projectId) {
      return Response.json(
        {
          success: false,
          message: "Group ID, group name and project ID are required.",
        },
        { status: 400 }
      );
    }

    // Check group exists
    const [groups]: any = await pool.query(
      "SELECT group_id FROM groups WHERE group_id = ? LIMIT 1",
      [groupId]
    );

    if (!groups.length) {
      return Response.json(
        {
          success: false,
          message: "Group not found.",
        },
        { status: 404 }
      );
    }

    // Check project exists
    const [projects]: any = await pool.query(
      "SELECT project_id FROM projects WHERE project_id = ? LIMIT 1",
      [projectId]
    );

    if (!projects.length) {
      return Response.json(
        {
          success: false,
          message: "Project not found.",
        },
        { status: 404 }
      );
    }

    await pool.query(
      `
      UPDATE groups
      SET group_name = ?, project_id = ?
      WHERE group_id = ?
      `,
      [groupName, projectId, groupId]
    );

    return Response.json({
      success: true,
      message: "Group updated successfully.",
    });
  } catch (error: any) {
    console.error("Update group error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to update group.",
      },
      { status: 500 }
    );
  }
}
