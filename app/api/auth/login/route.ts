import { NextResponse } from 'next/server';
import { users } from '@/lib/data';
import { generateAuthToken } from '@/lib/auth';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) {
    return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
  }

  const token = await generateAuthToken({ email: user.email, role: user.role });
  const response = NextResponse.json({ success: true, role: user.role });
  response.cookies.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
  return response;
}
