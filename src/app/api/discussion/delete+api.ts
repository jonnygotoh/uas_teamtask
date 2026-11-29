
import { pool } from "../../../lib/db";

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const { discussion_id } = body;

    if (!discussion_id) {
      return Response.json(
        {
          success: false,
          message: "Discussion ID wajib diisi.",
        },
        { status: 400 }
      );
    }

    const [result]: any = await pool.execute(
      `DELETE FROM discussions
       WHERE discussion_id = ?`,
      [discussion_id]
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
      message: "Discussion berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete discussion error:", error);

    return Response.json(
      {
        success: false,
        message: "Gagal menghapus discussion.",
      },
      { status: 500 }
    );
  }
}
