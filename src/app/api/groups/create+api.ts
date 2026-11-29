
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const groupName = String(body.group_name || "").trim();
    const projectId = Number(body.project_id);
    const createdBy = Number(body.created_by);

    if (!groupName || !projectId || !createdBy) {
      return Response.json(
        {
          success: false,
          message: "Group name, project ID and user ID are required.",
        },
        { status: 400 }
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

    const [result]: any = await pool.query(
      `
      INSERT INTO groups (group_name, project_id, created_by)
      VALUES (?, ?, ?)
      `,
      [groupName, projectId, createdBy]
    );

    return Response.json(
      {
        success: true,
        message: "Group created successfully.",
        group_id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create group error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to create group.",
      },
      { status: 500 }
    );
  }
}
