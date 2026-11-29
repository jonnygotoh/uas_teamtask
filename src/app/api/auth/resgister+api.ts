
import { pool } from "../../../lib/db";
import { hash } from "bcryptjs";
import { createToken } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    // Validate required fields
    if (!name || !email || !password) {
      return Response.json(
        {
          success: false,
          message: "Name, email and password are required",
        },
        { status: 400 }
      );
    }

    // Validate name
    if (name.length > 100) {
      return Response.json(
        {
          success: false,
          message: "Name must not exceed 100 characters",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Invalid email format",
        },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 8) {
      return Response.json(
        {
          success: false,
          message: "Password must be at least 8 characters",
        },
        { status: 400 }
      );
    }

    // Check existing email
    const [existingUsers] = await pool.execute<any>(
      `SELECT user_id FROM users WHERE email = ?`,
      [email]
    );

    if (existingUsers.length > 0) {
      return Response.json(
        {
          success: false,
          message: "Email is already registered",
        },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    // Insert user
    const [result] = await pool.execute<any>(
      `INSERT INTO users (name, email, password)
       VALUES (?, ?, ?)`,
      [name, email, hashedPassword]
    );

    const user_id = result.insertId;

    // Create JWT token
    const token = createToken({
      user_id,
      name,
      email,
    });

    return Response.json(
      {
        success: true,
        message: "Registration successful",
        data: {
          user_id,
          name,
          email,
          token,
        },
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("REGISTER ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Registration failed",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
