'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NavBar({ role }: { role: 'admin' | 'client' }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  }

  return (
    <div className="navbar">
      <div className="logo">Fortress Billing</div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {role === 'admin' ? (
          <Link href="/admin/dashboard">Dashboard</Link>
        ) : (
          <Link href="/client/dashboard">Billing</Link>
        )}
        <button className="button secondary" type="button" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  );
}
