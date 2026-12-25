import type { FastifyRequest, FastifyReply } from 'fastify';
import { verifyAccessToken } from '@passthemic/auth';
import { getPermissionsForRoles, hasPermission, type PermissionName, type RoleName } from '@passthemic/permissions';
import { config } from '../config.js';

export interface AuthContext {
  userId: string;
  email: string;
  roles: RoleName[];
  permissions: PermissionName[];
  sessionId: string;
}

declare module 'fastify' {
  interface FastifyRequest {
    auth?: AuthContext;
  }
}

export async function requireAuth(request: FastifyRequest, reply: FastifyReply) {
  const authHeader = request.headers.authorization;
  const cookieToken = request.cookies?.ptm_access_token;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : cookieToken;

  if (!token) {
    return reply.status(401).send({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
    });
  }

  try {
    const payload = await verifyAccessToken(token, config.jwtAccessSecret);
    request.auth = {
      userId: payload.sub,
      email: payload.email,
      roles: payload.roles,
      permissions: getPermissionsForRoles(payload.roles),
      sessionId: payload.sessionId,
    };
  } catch {
    return reply.status(401).send({
      success: false,
      error: { code: 'INVALID_TOKEN', message: 'Invalid or expired access token' },
    });
  }
}

export function requirePermission(permission: PermissionName) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!request.auth) {
      return reply.status(401).send({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
      });
    }
    if (!hasPermission(request.auth.permissions, permission)) {
      return reply.status(403).send({
        success: false,
        error: { code: 'FORBIDDEN', message: `Missing permission: ${permission}` },
      });
    }
  };
}
