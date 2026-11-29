
import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const user_id = Number(searchParams.get("user_id"));
    const project_id = Number(searchParams.get("project_id"));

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
    const [membership] = await pool.execute<any>(
      `SELECT project_member_id
       FROM project_members
       WHERE project_id = ? AND user_id = ?`,
      [project_id, user_id]
    );

    if (membership.length === 0) {
      return Response.json(
        {
          success: false,
          message: "You are not a member of this project",
        },
        { status: 403 }
      );
    }

    // Retrieve project
    const [projects] = await pool.execute<any>(
      `SELECT
          project_id,
          project_name,
          description,
          created_by,
          created_at
       FROM projects
       WHERE project_id = ?`,
      [project_id]
    );

    if (projects.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Project not found",
        },
        { status: 404 }
      );
    }

    // Retrieve project members
    const [members] = await pool.execute<any>(
      `SELECT
          u.user_id,
          u.name,
          u.email,
          pm.joined_at
       FROM project_members pm
       INNER JOIN users u
          ON pm.user_id = u.user_id
       WHERE pm.project_id = ?
       ORDER BY pm.joined_at ASC`,
      [project_id]
    );

    return Response.json({
      success: true,
      message: "Project detail retrieved successfully",
      data: {
        ...projects[0],
        members,
      },
    });
  } catch (error: any) {
    console.error("PROJECT DETAIL ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve project detail",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
