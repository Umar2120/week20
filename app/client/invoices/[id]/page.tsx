'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';

export default function InvoiceDetailPage() {
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const [invoice, setInvoice] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await fetch('/api/invoices', { credentials: 'same-origin' });
      const data = await res.json();
      if (res.ok) {
        const found = data.invoices.find((inv: any) => inv.id === id);
        setInvoice(found || null);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  async function handleDownload() {
    if (!id || downloading) return;
    setDownloading(true);
    setMessage('Preparing PDF...');

    try {
      const res = await fetch(`/api/invoices/${encodeURIComponent(id as string)}/pdf`, { credentials: 'same-origin' });

      if (!res.ok) {
        let body: any = {};
        try {
          body = await res.json();
        } catch (e) {
          try {
            body = { message: await res.text() };
          } catch {
            body = { message: 'Unable to download PDF' };
          }
        }
        setMessage((body?.message || 'Unable to download PDF') + (body?.detail ? (': ' + body.detail) : ''));
        setDownloading(false);
        return;
      }

      // ensure response is actually PDF (server may return JSON error)
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/pdf')) {
        let bodyText = '';
        try { bodyText = await res.text(); } catch {};
        setMessage((bodyText || 'Unexpected response from server'));
        setDownloading(false);
        return;
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setMessage('Download started');
    } catch (err) {
      setMessage('Network error during download.');
    } finally {
      setDownloading(false);
    }
  }

  if (loading) return (
    <main className="page-shell container"><p>Loading…</p></main>
  );

  if (!invoice) return (
    <main className="page-shell container">
      <NavBar role="client" />
      <div className="card" style={{ maxWidth: 640, margin: 'auto', textAlign: 'center' }}>
        <h1 className="page-title">Invoice not found</h1>
        <button className="button" onClick={() => router.push('/client/dashboard')}>Back</button>
      </div>
    </main>
  );

  return (
    <main className="page-shell container">
      <NavBar role="client" />
      <div className="card" style={{ maxWidth: 720, margin: 'auto' }}>
        <h1 className="page-title">Invoice {invoice.id}</h1>
        <p><strong>Client:</strong> {invoice.clientEmail}</p>
        <p><strong>Description:</strong> {invoice.description}</p>
        <p><strong>Amount:</strong> ${invoice.amount.toFixed(2)}</p>
        <p><strong>Due:</strong> {invoice.dueDate}</p>
        <p><strong>Status:</strong> {invoice.status}</p>

        {message && <div className="alert">{message}</div>}

        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button className="button" onClick={handleDownload} disabled={downloading} aria-disabled={downloading}>
            {downloading ? <span className="spinner"></span> : null}
            {downloading ? 'Preparing…' : 'Download PDF'}
          </button>
          <button className="button secondary" onClick={() => router.push('/client/dashboard')}>Back to billing</button>
        </div>
      </div>
    </main>
  );
}
