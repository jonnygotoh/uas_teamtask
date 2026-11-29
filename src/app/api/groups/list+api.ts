
import { pool } from "../../../lib/db";

export async function GET() {
  try {
    const [rows]: any = await pool.query(
      `SELECT
        g.group_id,
        g.group_name,
        g.project_id,
        g.created_by,
        g.created_at,
        p.project_name,
        u.name AS creator_name,
        (
          SELECT COUNT(*)
          FROM tasks t
          WHERE t.group_id = g.group_id
        ) AS total_tasks
      FROM \`groups\` g
      LEFT JOIN projects p
        ON p.project_id = g.project_id
      LEFT JOIN users u
        ON u.user_id = g.created_by
      ORDER BY g.group_id DESC`
    );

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
