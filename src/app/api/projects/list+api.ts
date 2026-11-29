import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) {
      return Response.json(
        { success: false, message: "user_id is required" },
        { status: 400 }
      );
    }

    const [rows]: any = await pool.execute(
      `SELECT DISTINCT
          p.project_id,
          p.project_name,
          p.description,
          p.created_by,
          p.created_at
       FROM projects p
       LEFT JOIN project_members pm
          ON p.project_id = pm.project_id
       WHERE p.created_by = ?
          OR pm.user_id = ?
       ORDER BY p.created_at DESC`,
      [user_id, user_id]
    );

    return Response.json({
      success: true,
      message: "Projects retrieved successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Projects list error:", error);

    return Response.json(
      { success: false, message: "Failed to retrieve projects" },
      { status: 500 }
    );
  }
}
