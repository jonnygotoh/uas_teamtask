
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const user_id = Number(body.user_id);
    const project_id = Number(body.project_id);
    const email = String(body.email ?? "").trim();

    if (
      !Number.isInteger(user_id) ||
      user_id <= 0 ||
      !Number.isInteger(project_id) ||
      project_id <= 0 ||
      !email
    ) {
      return Response.json(
        {
          success: false,
          message: "user_id, project_id and email are required",
        },
        { status: 400 }
      );
    }

    // Check project
    const [projects] = await pool.execute<any>(
      `SELECT project_id, created_by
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

    // Check owner
    if (Number(projects[0].created_by) !== user_id) {
      return Response.json(
        {
          success: false,
          message: "Only the project owner can add members",
        },
        { status: 403 }
      );
    }

    // Find user
    const [users] = await pool.execute<any>(
      `SELECT user_id, name, email
       FROM users
       WHERE email = ?`,
      [email]
    );

    if (users.length === 0) {
      return Response.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    const member = users[0];

    // Check existing membership
    const [existing] = await pool.execute<any>(
      `SELECT project_member_id
       FROM project_members
       WHERE project_id = ? AND user_id = ?`,
      [project_id, member.user_id]
    );

    if (existing.length > 0) {
      return Response.json(
        {
          success: false,
          message: "User is already a project member",
        },
        { status: 409 }
      );
    }

    // Add member
    await pool.execute<any>(
      `INSERT INTO project_members (project_id, user_id)
       VALUES (?, ?)`,
      [project_id, member.user_id]
    );

    return Response.json(
      {
        success: true,
        message: "Member added successfully",
        data: member,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("ADD MEMBER ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to add member",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
