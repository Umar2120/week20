export type InvoiceStatus = 'paid' | 'due' | 'overdue';

export interface Invoice {
  id: string;
  clientEmail: string;
  description: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
}

export const users = [
  { email: 'admin@example.com', password: 'admin123', role: 'admin' as const },
  { email: 'client1@example.com', password: 'client123', role: 'client' as const },
  { email: 'client2@example.com', password: 'client123', role: 'client' as const },
];

export const invoices: Invoice[] = [
  {
    id: 'INV-1001',
    clientEmail: 'client1@example.com',
    description: 'Quarterly consulting retainer',
    amount: 1850,
    dueDate: '2026-06-05',
    status: 'due',
  },
  {
    id: 'INV-1002',
    clientEmail: 'client2@example.com',
    description: 'Platform setup and onboarding',
    amount: 1290,
    dueDate: '2026-05-30',
    status: 'paid',
  },
  {
    id: 'INV-1003',
    clientEmail: 'client1@example.com',
    description: 'Custom analytics dashboard',
    amount: 980,
    dueDate: '2026-06-15',
    status: 'due',
  },
];

export function getInvoicesForClient(email: string) {
  return invoices.filter((invoice) => invoice.clientEmail === email);
}

export function getAllClients() {
  return Array.from(new Set(invoices.map((invoice) => invoice.clientEmail))).sort();
}

export function getTotalRevenue() {
  return invoices.filter((invoice) => invoice.status === 'paid').reduce((sum, invoice) => sum + invoice.amount, 0);
}

export function createInvoice(invoice: Invoice) {
  invoices.unshift(invoice);
}
