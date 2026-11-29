
import { pool } from "../../../lib/db";

export async function GET() {
  try {
    const [rows]: any = await pool.query(`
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
      ORDER BY g.group_id DESC
    `);

    return Response.json({
      success: true,
      groups: rows,
    });
  } catch (error: any) {
    console.error("Group list error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Failed to load groups",
      },
      { status: 500 }
    );
  }
}
