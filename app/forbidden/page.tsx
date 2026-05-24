import Link from 'next/link';

export default function ForbiddenPage() {
  return (
    <main className="page-shell container">
      <div className="card" style={{ maxWidth: 640, margin: 'auto', textAlign: 'center' }}>
        <h1 className="page-title">403 — Unauthorized</h1>
        <p>You do not have access to this page.</p>
        <Link href="/login" className="button" style={{ marginTop: 24 }}>
          Return to login
        </Link>
      </div>
    </main>
  );
}
