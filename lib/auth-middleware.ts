import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || '';

const secretKey = new TextEncoder().encode(JWT_SECRET);

export async function verifyJWTMiddleware(token: string) {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  }
  catch (err) {
    return null;
  }
}