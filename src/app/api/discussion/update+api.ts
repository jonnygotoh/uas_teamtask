
import { pool } from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const {
      discussion_id,
      message,
    } = body;

    if (!discussion_id || !message?.trim()) {
      return Response.json(
        {
          success: false,
          message: "Discussion ID dan message wajib diisi.",
        },
        { status: 400 }
      );
    }

    const [result]: any = await pool.execute(
      `UPDATE discussions
       SET message = ?
       WHERE discussion_id = ?`,
      [message.trim(), discussion_id]
    );

    if (result.affectedRows === 0) {
      return Response.json(
        {
          success: false,
          message: "Discussion tidak ditemukan.",
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Discussion berhasil diperbarui.",
    });
  } catch (error) {
    console.error("Update discussion error:", error);

    return Response.json(
      {
        success: false,
        message: "Gagal memperbarui discussion.",
      },
      { status: 500 }
    );
  }
}
