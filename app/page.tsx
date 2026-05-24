import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="page-shell container">
      <div className="card" style={{ maxWidth: 720, margin: 'auto' }}>
        <h1 className="page-title">Fortress Billing Portal</h1>
        <p>Secure role-based billing for administrators and clients.</p>
        <div style={{ marginTop: 32 }}>
          <Link href="/login" className="button">
            Sign in to continue
          </Link>
        </div>
      </div>
    </main>
  );
}
