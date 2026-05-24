import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { sendReceiptEmail } from '@/lib/email';
import { invoices } from '@/lib/data';

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get('session_id');
  if (!sessionId) {
    return NextResponse.json({ message: 'Missing session_id' }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['payment_intent'],
  });

  if (!session.payment_status || session.payment_status !== 'paid') {
    return NextResponse.json({ message: 'Payment not completed' }, { status: 400 });
  }

  const invoiceId = session.metadata?.invoiceId;
  const clientEmail = session.metadata?.clientEmail;
  const invoice = invoices.find((item) => item.id === invoiceId && item.clientEmail === clientEmail);

  if (!invoice) {
    return NextResponse.json({ message: 'Invoice not found' }, { status: 404 });
  }

  await sendReceiptEmail({
    invoiceId: invoice.id,
    clientEmail: invoice.clientEmail,
    description: invoice.description,
    amount: invoice.amount,
    paidAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
