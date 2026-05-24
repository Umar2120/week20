'use client';

import { Invoice } from '@/lib/data';

type InvoiceTableProps = {
  invoices: Invoice[];
  onPay?: (invoiceId: string) => void;
  pendingIds?: string[];
};

export default function InvoiceTable({ invoices, onPay, pendingIds }: InvoiceTableProps) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Invoice</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Due</th>
          <th>Status</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {invoices.map((invoice) => (
          <tr key={invoice.id}>
            <td>
              <a href={`/client/invoices/${invoice.id}`} style={{ color: '#1d4ed8', textDecoration: 'underline' }}>{invoice.id}</a>
            </td>
            <td>{invoice.description}</td>
            <td>${invoice.amount.toFixed(2)}</td>
            <td>{invoice.dueDate}</td>
            <td>
              <span className={`badge ${invoice.status === 'paid' ? 'paid' : invoice.status === 'due' ? 'due' : 'overdue'}`}>
                {invoice.status}
              </span>
            </td>
            <td>
              {onPay && invoice.status !== 'paid' ? (
                (() => {
                  const isPending = (typeof pendingIds !== 'undefined' && pendingIds.includes(invoice.id));
                  return (
                    <button
                      className={`button secondary`}
                      type="button"
                      onClick={() => !isPending && onPay(invoice.id)}
                      disabled={isPending}
                      aria-disabled={isPending}
                    >
                      {isPending ? <span className={`spinner ${'dark'}`}></span> : null}
                      {isPending ? 'Processing…' : 'Pay now'}
                    </button>
                  );
                })()
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
