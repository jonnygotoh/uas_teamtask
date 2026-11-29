
import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = Number(searchParams.get("user_id"));

    if (!Number.isInteger(user_id) || user_id <= 0) {
      return Response.json(
        {
          success: false,
          message: "Valid user_id is required",
        },
        { status: 400 }
      );
    }

    const [rows] = await pool.execute<any>(
      `SELECT
          p.project_id,
          p.project_name,
          p.description,
          p.created_by,
          p.created_at
       FROM projects p
       INNER JOIN project_members pm
          ON p.project_id = pm.project_id
       WHERE pm.user_id = ?
       ORDER BY p.created_at DESC`,
      [user_id]
    );

    return Response.json({
      success: true,
      message: "Projects retrieved successfully",
      data: rows,
    });
  } catch (error: any) {
    console.error("LIST PROJECT ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve projects",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
