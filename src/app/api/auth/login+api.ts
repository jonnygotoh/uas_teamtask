import db from "../../../lib/db";
import bcrypt from "bcryptjs";
import { createToken } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!email || !password) {
      return Response.json(
        {
          success: false,
          message: "Email and password are required",
        },
        { status: 400 }
      );
    }

    const [rows] = await db.execute(
      "SELECT user_id, name, email, password FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    const users = rows as Array<{
      user_id: number;
      name: string;
      email: string;
      password: string;
    }>;

    if (users.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    const userData = users[0];

    const passwordMatch = await bcrypt.compare(
      password,
      userData.password
    );

    if (!passwordMatch) {
      return Response.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    const user = {
      user_id: userData.user_id,
      name: userData.name,
      email: userData.email,
    };

    const token = createToken(user);

    return Response.json({
      success: true,
      message: "Login successful",
      user,
      token,
    });

  } catch (error) {
    console.error("Login error:", error);

    return Response.json(
      {
        success: false,
        message: "Login failed",
      },
      { status: 500 }
    );
  }
}