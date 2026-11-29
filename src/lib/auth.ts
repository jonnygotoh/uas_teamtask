import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured");
}

const secret: string = JWT_SECRET;

export function createToken(user: {
  user_id: number;
  name: string;
  email: string;
}) {
  return jwt.sign(
    {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
    },
    secret,
    { expiresIn: "7d" }
  );
}