'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';

export default function PaymentSuccessPage() {
  const [status, setStatus] = useState('Sending your receipt via email...');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const currentId = params.get('session_id');
    setSessionId(currentId);

    if (!currentId) {
      setStatus('Missing payment session.');
      return;
    }

    async function confirmReceipt() {
      const response = await fetch(`/api/payments/receipt?session_id=${encodeURIComponent(currentId as string)}`);
      if (response.ok) {
        setStatus('Payment confirmed. Receipt has been sent to your email.');
      } else {
        const data = await response.json();
        setStatus(data.message || 'Unable to send receipt.');
      }
    }

    confirmReceipt();
  }, []);

  return (
    <main className="page-shell container">
      <NavBar role="client" />
      <div className="card" style={{ maxWidth: 640, margin: 'auto', textAlign: 'center' }}>
        <h1 className="page-title">Payment success</h1>
        <p>{status}</p>
        <button className="button" type="button" onClick={() => router.push('/client/dashboard')}>
          Back to billing
        </button>
      </div>
    </main>
  );
}
