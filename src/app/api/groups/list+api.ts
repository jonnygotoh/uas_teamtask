import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const user_id = Number(searchParams.get("user_id"));
    const project_id = Number(searchParams.get("project_id"));

    // Validate input
    if (
      !Number.isInteger(user_id) ||
      user_id <= 0 ||
      !Number.isInteger(project_id) ||
      project_id <= 0
    ) {
      return Response.json(
        {
          success: false,
          message: "Valid user_id and project_id are required",
        },
        { status: 400 }
      );
    }

    // Check project membership
    const [members] = await pool.execute<any>(
      `SELECT project_member_id
       FROM project_members
       WHERE project_id = ? AND user_id = ?`,
      [project_id, user_id]
    );

    if (members.length === 0) {
      return Response.json(
        {
          success: false,
          message: "You are not a member of this project",
        },
        { status: 403 }
      );
    }

    // Retrieve groups
    const [groups] = await pool.execute<any>(
      `SELECT
          g.group_id,
          g.group_name,
          g.project_id,
          g.created_by,
          u.name AS creator_name,
          g.created_at
       FROM groups g
       INNER JOIN users u
          ON g.created_by = u.user_id
       WHERE g.project_id = ?
       ORDER BY g.created_at ASC`,
      [project_id]
    );

    return Response.json(
      {
        success: true,
        message: "Groups retrieved successfully",
        data: groups,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("LIST GROUP ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve groups",
        error: error.message,
      },
      { status: 500 }
    );
  }
}