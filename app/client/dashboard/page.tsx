'use client';

import { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import InvoiceTable from '@/components/InvoiceTable';
import type { Invoice } from '@/lib/data';

export default function ClientDashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [pendingIds, setPendingIds] = useState<string[]>([]);

  useEffect(() => {
    async function loadInvoices() {
      const response = await fetch('/api/invoices');
      const data = await response.json();
      if (response.ok) {
        setInvoices(data.invoices);
      }
      setLoading(false);
    }
    loadInvoices();
  }, []);

  async function handlePay(invoiceId: string) {
    // prevent duplicate submissions
    if (pendingIds.includes(invoiceId)) return;

    setPendingIds((p) => [...p, invoiceId]);
    setMessage('Redirecting to secure payment...');

    try {
      const response = await fetch('/api/payments/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoiceId }),
      });
      const data = await response.json();

      if (!response.ok || !data.url) {
        setMessage(data.message || 'Unable to start payment session.');
        setPendingIds((p) => p.filter((id) => id !== invoiceId));
        return;
      }

      // navigate to Stripe Checkout; no need to clear pending because page will unload
      window.location.href = data.url;
    } catch (err) {
      setMessage('Network error starting payment. Please try again.');
      setPendingIds((p) => p.filter((id) => id !== invoiceId));
    }
  }

  return (
    <main className="page-shell container">
      <NavBar role="client" />
      <div className="page-title">
        <h1>Billing dashboard</h1>
        <p>Your invoices and secure payment flow.</p>
      </div>
      <div className="card" style={{ marginTop: 24 }}>
        <h2>My invoices</h2>
        {message && <div className="alert">{message}</div>}
        {loading ? <p>Loading invoices…</p> : <InvoiceTable invoices={invoices} onPay={handlePay} pendingIds={pendingIds} />}
      </div>
    </main>
  );
}
