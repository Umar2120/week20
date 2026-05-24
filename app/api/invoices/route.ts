import { NextResponse } from 'next/server';
import { verifyAuthToken, getAuthFromRequest } from '@/lib/auth';
import { getInvoicesForClient, invoices } from '@/lib/data';

export async function GET(request: Request) {
  const auth = await getAuthFromRequest(request);

  if (!auth) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  if (auth.role === 'admin') {
    return NextResponse.json({ invoices });
  }

  return NextResponse.json({ invoices: getInvoicesForClient(auth.email) });
}
