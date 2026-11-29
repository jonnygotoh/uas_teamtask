
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { user_id, project_id, project_name, description } = body;

    if (!user_id || !project_id || !project_name?.trim()) {
      return Response.json(
        {
          success: false,
          message: "Data project tidak lengkap",
        },
        { status: 400 }
      );
    }

    const [result]: any = await pool.execute(
      `UPDATE projects
       SET project_name = ?, description = ?
       WHERE project_id = ? AND created_by = ?`,
      [
        project_name.trim(),
        description || null,
        project_id,
        user_id,
      ]
    );

    if (result.affectedRows === 0) {
      return Response.json(
        {
          success: false,
          message: "Project tidak ditemukan atau bukan milik Anda",
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Project updated successfully",
    });
  } catch (error) {
    console.error("Project update error:", error);

    return Response.json(
      { success: false, message: "Failed to update project" },
      { status: 500 }
    );
  }
}
