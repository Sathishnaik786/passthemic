import argon2 from 'argon2';
import { SignJWT, jwtVerify } from 'jose';
import type { RoleName } from '@passthemic/permissions';

export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 4,
  });
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  return argon2.verify(hash, password);
}

export interface AccessTokenPayload {
  sub: string;
  email: string;
  roles: RoleName[];
  sessionId: string;
}

export async function signAccessToken(
  payload: AccessTokenPayload,
  secret: string,
  expiresIn = '15m',
): Promise<string> {
  const key = new TextEncoder().encode(secret);
  return new SignJWT({
    email: payload.email,
    roles: payload.roles,
    sessionId: payload.sessionId,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key);
}

export async function verifyAccessToken(
  token: string,
  secret: string,
): Promise<AccessTokenPayload> {
  const key = new TextEncoder().encode(secret);
  const { payload } = await jwtVerify(token, key);
  return {
    sub: payload.sub as string,
    email: payload.email as string,
    roles: (payload.roles as RoleName[]) ?? [],
    sessionId: payload.sessionId as string,
  };
}

export async function signRefreshToken(
  userId: string,
  sessionId: string,
  secret: string,
  expiresIn = '7d',
): Promise<string> {
  const key = new TextEncoder().encode(secret);
  return new SignJWT({ sessionId })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key);
}

export async function verifyRefreshToken(
  token: string,
  secret: string,
): Promise<{ sub: string; sessionId: string }> {
  const key = new TextEncoder().encode(secret);
  const { payload } = await jwtVerify(token, key);
  return {
    sub: payload.sub as string,
    sessionId: payload.sessionId as string,
  };
}
