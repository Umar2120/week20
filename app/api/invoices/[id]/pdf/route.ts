import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { invoices } from '@/lib/data';
import { generateInvoicePdf } from '@/lib/pdf';
import { verifyAuthToken, getAuthFromRequest } from '@/lib/auth';
import { getCachedInvoicePdf, setCachedInvoicePdf, getCachedByIdempotency, setCachedByIdempotency, isRateLimited } from '@/lib/pdfCache';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) {
    return NextResponse.json({ message: 'Invoice not found' }, { status: 404 });
  }
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  // only allow admins or the invoice owner to download
  if (auth.role !== 'admin' && auth.email !== invoice.clientEmail) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  // rate limit by user email
  const rateKey = auth.email || 'anon';
  if (isRateLimited(rateKey)) {
    return NextResponse.json({ message: 'Too many requests' }, { status: 429 });
  }

  // support idempotency key header
  const idem = request.headers.get('idempotency-key') || request.headers.get('Idempotency-Key') || undefined;
  if (idem) {
    const cached = getCachedByIdempotency(idem);
    if (cached) {
      return new Response(cached, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${invoice.id}.pdf"`,
          'Content-Length': String(cached.length),
        },
      });
    }
  }

  // check invoice-level cache
  const invoiceCached = getCachedInvoicePdf(id);
  if (invoiceCached) {
    // also store to idempotency mapping if provided
    if (idem) setCachedByIdempotency(idem, invoiceCached);
    return new Response(invoiceCached, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${invoice.id}.pdf"`,
        'Content-Length': String(invoiceCached.length),
      },
    });
  }
  try {
    const pdfBuffer = await generateInvoicePdf(invoice);

    // cache results
    setCachedInvoicePdf(id, pdfBuffer);
    if (idem) setCachedByIdempotency(idem, pdfBuffer);

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${invoice.id}.pdf"`,
        'Content-Length': String(pdfBuffer.length),
      },
    });
  } catch (err: any) {
    // log full error server-side for debugging
    console.error('PDF generation error for invoice', id, err);
    // return structured JSON error so client can show a clear message
    return NextResponse.json({ message: 'Error generating PDF', detail: String(err?.stack || err?.message || err) }, { status: 500 });
  }
}
