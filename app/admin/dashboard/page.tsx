'use client';

import { useEffect, useMemo, useState } from 'react';
import NavBar from '@/components/NavBar';
import InvoiceTable from '@/components/InvoiceTable';
import type { Invoice } from '@/lib/data';

export default function AdminDashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [invoiceForm, setInvoiceForm] = useState({ clientEmail: '', description: '', amount: '', dueDate: '' });

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/invoices');
      const data = await response.json();
      if (response.ok) {
        const invoicesData = data.invoices as Invoice[];
        setInvoices(invoicesData);
        setClients(Array.from(new Set(invoicesData.map((invoice) => invoice.clientEmail))).sort());
      }
      setLoading(false);
    }
    load();
  }, []);

  const totalRevenue = useMemo(() => invoices.filter((invoice) => invoice.status === 'paid').reduce((sum, invoice) => sum + invoice.amount, 0), [invoices]);
  const outstanding = useMemo(() => invoices.filter((invoice) => invoice.status !== 'paid').reduce((sum, invoice) => sum + invoice.amount, 0), [invoices]);

  async function handleCreateInvoice(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    const response = await fetch('/api/invoices/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoiceForm),
    });

    if (response.ok) {
      const data = await response.json();
      setInvoices((prev) => [data.invoice, ...prev]);
      setMessage('Invoice created successfully.');
      setInvoiceForm({ clientEmail: '', description: '', amount: '', dueDate: '' });
      return;
    }

    const body = await response.json();
    setMessage(body?.message || 'Unable to create invoice.');
  }

  return (
    <main className="page-shell container">
      <NavBar role="admin" />
      <div className="page-title">
        <h1>Admin dashboard</h1>
        <p>Master billing overview and invoice creation.</p>
      </div>
      <div className="card">
        <h2>Total revenue</h2>
        <p>${totalRevenue.toFixed(2)}</p>
        <h2>Outstanding balance</h2>
        <p>${outstanding.toFixed(2)}</p>
        <h2>Active clients</h2>
        <p>{clients.length}</p>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h2>Create new invoice</h2>
        {message && <div className="alert">{message}</div>}
        <form onSubmit={handleCreateInvoice} style={{ display: 'grid', gap: 12 }}>
          <label>
            Client email
            <input
              className="input"
              type="email"
              value={invoiceForm.clientEmail}
              onChange={(event) => setInvoiceForm({ ...invoiceForm, clientEmail: event.target.value })}
              required
            />
          </label>
          <label>
            Description
            <input
              className="input"
              type="text"
              value={invoiceForm.description}
              onChange={(event) => setInvoiceForm({ ...invoiceForm, description: event.target.value })}
              required
            />
          </label>
          <label>
            Amount
            <input
              className="input"
              type="number"
              min="1"
              step="0.01"
              value={invoiceForm.amount}
              onChange={(event) => setInvoiceForm({ ...invoiceForm, amount: event.target.value })}
              required
            />
          </label>
          <label>
            Due date
            <input
              className="input"
              type="date"
              value={invoiceForm.dueDate}
              onChange={(event) => setInvoiceForm({ ...invoiceForm, dueDate: event.target.value })}
              required
            />
          </label>
          <button className="button" type="submit">
            Create invoice
          </button>
        </form>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h2>All invoices</h2>
        {loading ? <p>Loading invoices…</p> : <InvoiceTable invoices={invoices} />}
      </div>
    </main>
  );
}
