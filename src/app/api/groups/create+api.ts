import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const user_id = Number(body.user_id);
    const project_id = Number(body.project_id);
    const group_name = String(body.group_name ?? "").trim();

    // Validate input
    if (
      !Number.isInteger(user_id) ||
      user_id <= 0 ||
      !Number.isInteger(project_id) ||
      project_id <= 0 ||
      !group_name
    ) {
      return Response.json(
        {
          success: false,
          message: "user_id, project_id and group_name are required",
        },
        { status: 400 }
      );
    }

    if (group_name.length > 100) {
      return Response.json(
        {
          success: false,
          message: "Group name must not exceed 100 characters",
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

    // Create group
    const [result] = await pool.execute<any>(
      `INSERT INTO groups (group_name, project_id, created_by)
       VALUES (?, ?, ?)`,
      [group_name, project_id, user_id]
    );

    return Response.json(
      {
        success: true,
        message: "Group created successfully",
        data: {
          group_id: result.insertId,
          group_name,
          project_id,
          created_by: user_id,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("CREATE GROUP ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to create group",
        error: error.message,
      },
      { status: 500 }
    );
  }
}