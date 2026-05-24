'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const data = await response.json();
      const redirectPath = data.role === 'admin' ? '/admin/dashboard' : '/client/dashboard';
      router.push(redirectPath);
      return;
    }

    const body = await response.json();
    setError(body?.message || 'Invalid credentials');
  }

  return (
    <main className="page-shell container">
      <div className="card" style={{ maxWidth: 500, margin: 'auto' }}>
        <h1 className="page-title">Sign in</h1>
        <p>Use one of the demo accounts below.</p>
        <div className="alert">
          <strong>Admin:</strong> admin@example.com / admin123
          <br />
          <strong>Client:</strong> client1@example.com / client123
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              className="input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              className="input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && <div className="alert" style={{ color: '#b91c1c' }}>{error}</div>}
          <button className="button" type="submit">
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
