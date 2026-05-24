import { NextResponse } from 'next/server';
import { verifyAuthToken, getAuthFromRequest } from '@/lib/auth';
import { buildCheckoutSession } from '@/lib/stripe';
import { invoices } from '@/lib/data';

export async function POST(request: Request) {
  const auth = await getAuthFromRequest(request);

  if (!auth || auth.role !== 'client') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const invoice = invoices.find((item) => item.id === body.invoiceId && item.clientEmail === auth.email);

  if (!invoice) {
    return NextResponse.json({ message: 'Invoice not found' }, { status: 404 });
  }

  const session = await buildCheckoutSession(invoice);
  return NextResponse.json({ url: session.url });
}
