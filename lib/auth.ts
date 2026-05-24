import { jwtVerify, SignJWT } from 'jose';

export type UserRole = 'admin' | 'client';

export interface AuthTokenPayload {
  email: string;
  role: UserRole;
}

const secret = new TextEncoder().encode(process.env.AUTH_SECRET || 'fortress-secret-please-change');

export async function generateAuthToken(payload: AuthTokenPayload) {
  return await new SignJWT(payload as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(secret);
}

export async function verifyAuthToken(token: string): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as AuthTokenPayload;
  } catch {
    return null;
  }
}

// Extract auth token from a Request-like object (supports cookie or Authorization header)
export async function getAuthFromRequest(request: { headers?: any; cookies?: any } | Request): Promise<AuthTokenPayload | null> {
  // Try cookie first
  try {
    // handles NextRequest with cookies.get
    if ((request as any).cookies?.get) {
      const token = (request as any).cookies.get('auth_token')?.value;
      if (token) return await verifyAuthToken(token);
    }
  } catch (e) {
    // ignore
  }

  // Try header-based cookie (Node Request)
  try {
    const headers = (request as any).headers || (request as any).headersRaw || {};
    const cookieHeader = typeof headers.get === 'function' ? headers.get('cookie') : headers['cookie'] || headers.cookie;
    if (cookieHeader) {
      const m = cookieHeader.match(/auth_token=([^;]+)/);
      if (m) return await verifyAuthToken(m[1]);
    }
    // Authorization: Bearer <token>
    const authHeader = typeof headers.get === 'function' ? headers.get('authorization') : headers['authorization'] || headers.Authorization;
    if (authHeader) {
      const b = authHeader.match(/Bearer\s+(.+)/i);
      if (b) return await verifyAuthToken(b[1]);
    }
  } catch (e) {
    // ignore
  }

  return null;
}
