
import { pool } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      project_id,
      user_id,
      message,
    } = body;

    if (!project_id || !user_id || !message?.trim()) {
      return Response.json(
        {
          success: false,
          message: "Project ID, User ID, dan message wajib diisi.",
        },
        { status: 400 }
      );
    }

    const [result]: any = await pool.execute(
      `INSERT INTO discussions
       (project_id, user_id, message)
       VALUES (?, ?, ?)`,
      [project_id, user_id, message.trim()]
    );

    return Response.json(
      {
        success: true,
        message: "Discussion berhasil dibuat.",
        discussion_id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create discussion error:", error);

    return Response.json(
      {
        success: false,
        message: "Gagal membuat discussion.",
      },
      { status: 500 }
    );
  }
}
