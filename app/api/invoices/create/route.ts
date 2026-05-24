import { NextResponse } from 'next/server';
import { verifyAuthToken, getAuthFromRequest } from '@/lib/auth';
import { createInvoice, invoices } from '@/lib/data';

export async function POST(request: Request) {
  const auth = await getAuthFromRequest(request);

  if (!auth || auth.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const payload = {
    id: `INV-${Math.floor(1000 + invoices.length + 1)}`,
    clientEmail: body.clientEmail,
    description: body.description,
    amount: Number(body.amount),
    dueDate: body.dueDate,
    status: 'due' as const,
  };
  createInvoice(payload);

  return NextResponse.json({ success: true, invoice: payload });
}
