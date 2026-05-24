import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page-shell container">
      <div className="card" style={{ maxWidth: 640, margin: 'auto', textAlign: 'center' }}>
        <h1 className="page-title">404 — Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link href="/login" className="button" style={{ marginTop: 24 }}>
          Back to login
        </Link>
      </div>
    </main>
  );
}
