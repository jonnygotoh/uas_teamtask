import db from "../../lib/db";

export async function GET() {
  try {
    const [rows] = await db.execute("SELECT 1 AS connected");

    return Response.json({
      success: true,
      message: "TeamTask API is running",
      database: "connected",
      result: rows,
    });
  } catch (error) {
    console.error("Database error:", error);

    return Response.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}