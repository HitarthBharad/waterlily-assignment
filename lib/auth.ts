import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import { query } from './db';


const JWT_SECRET = process.env.JWT_SECRET || '';

export async function createUser(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  const result = await query(`
  insert into users (email, password) values($1, $2) returning id, email 
  `, [email, passwordHash]);
  return result.rows[0];
}

export async function findUserByEmail(email: string) {
  const result = await query(`
  select * from users where email = $1
  `, [email]);

  return result.rows[0];
}

export function signJwt(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

export function validatePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
};
