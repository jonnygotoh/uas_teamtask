
import { pool } from "../../../lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const project_id = searchParams.get("project_id");

    if (!project_id) {
      return Response.json(
        {
          success: false,
          message: "Project ID wajib diisi.",
        },
        { status: 400 }
      );
    }

    const [rows]: any = await pool.execute(
      `SELECT
        d.discussion_id,
        d.project_id,
        d.user_id,
        d.message,
        d.created_at,
        u.name AS user_name
       FROM discussions d
       LEFT JOIN users u ON d.user_id = u.user_id
       WHERE d.project_id = ?
       ORDER BY d.created_at ASC`,
      [project_id]
    );

    return Response.json({
      success: true,
      message: "Discussion berhasil diambil.",
      data: rows,
    });
  } catch (error) {
    console.error("List discussion error:", error);

    return Response.json(
      {
        success: false,
        message: "Gagal mengambil discussion.",
      },
      { status: 500 }
    );
  }
}
