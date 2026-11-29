
import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const groupId = Number(searchParams.get("group_id"));

    if (!groupId) {
      return Response.json(
        {
          success: false,
          message: "group_id is required",
        },
        { status: 400 }
      );
    }

    const [rows]: any = await pool.query(
      `
      SELECT
        g.group_id,
        g.group_name,
        g.project_id,
        g.created_by,
        g.created_at,
        p.project_name,
        p.description AS project_description
      FROM groups g
      LEFT JOIN projects p
        ON g.project_id = p.project_id
      WHERE g.group_id = ?
      LIMIT 1
      `,
      [groupId]
    );

    if (!rows.length) {
      return Response.json(
        {
          success: false,
          message: "Group not found",
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      group: rows[0],
    });
  } catch (error: any) {
    console.error("Group detail error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to load group",
      },
      { status: 500 }
    );
  }
}
