
import { pool } from "../../../lib/db";
import { hash } from "bcryptjs";
import { createToken } from "../../../lib/auth";

export async function POST(request: Request) {
  console.log("========== REGISTER API HIT ==========");

  try {
    // 1. Read request body
    const body = await request.json();

    console.log("REGISTER BODY RECEIVED");

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    // 2. Validate input
    if (!name || !email || !password) {
      return Response.json(
        {
          success: false,
          message: "Name, email and password are required",
        },
        { status: 400 }
      );
    }

    if (name.length > 100) {
      return Response.json(
        {
          success: false,
          message: "Name must not exceed 100 characters",
        },
        { status: 400 }
      );
    }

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

    if (password.length < 8) {
      return Response.json(
        {
          success: false,
          message: "Password must be at least 8 characters",
        },
        { status: 400 }
      );
    }

    console.log("REGISTER VALIDATION PASSED");

    // 3. Check database connection
    const [connectionTest] = await pool.execute(
      "SELECT 1 AS connected"
    );

    console.log("MYSQL CONNECTION SUCCESS:", connectionTest);

    // 4. Check duplicate email
    const [existingUsers]: any = await pool.execute(
      "SELECT user_id FROM users WHERE email = ?",
      [email]
    );

    if (existingUsers.length > 0) {
      console.log("EMAIL ALREADY EXISTS");

      return Response.json(
        {
          success: false,
          message: "Email is already registered",
        },
        { status: 409 }
      );
    }

    // 5. Hash password
    const hashedPassword = await hash(password, 10);

    console.log("PASSWORD HASH SUCCESS");

    // 6. Insert user into MySQL
    const [insertResult]: any = await pool.execute(
      `INSERT INTO users (name, email, password)
       VALUES (?, ?, ?)`,
      [name, email, hashedPassword]
    );

    console.log("MYSQL INSERT RESULT:", insertResult);

    if (!insertResult.insertId) {
      throw new Error("User insert failed: no insertId returned");
    }

    const user_id = insertResult.insertId;

    // 7. Create JWT token
    const token = createToken({
      user_id,
      name,
      email,
    });

    console.log("REGISTER SUCCESS:", user_id);
    console.log("========== REGISTER END ==========");

    // 8. Return success only after successful insert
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
    console.error("========== REGISTER ERROR ==========");
    console.error(error);
    console.error("========== REGISTER END ERROR ==========");

    return Response.json(
      {
        success: false,
        message: error.message || "Registration failed",
      },
      { status: 500 }
    );
  }
}
