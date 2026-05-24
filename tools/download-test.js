const fs = require('fs');
const fetch = global.fetch || require('node-fetch');

async function run() {
  try {
    const base = process.env.TEST_BASE || 'http://localhost:3000';
    const loginRes = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client1@example.com', password: 'client123' }),
    });

    console.log('Login status', loginRes.status);
    const setCookie = loginRes.headers.get('set-cookie');
    console.log('set-cookie header:', setCookie);

    const cookieHeader = setCookie ? setCookie.split(';')[0] : '';

    const pdfRes = await fetch(`${base}/api/invoices/INV-1001/pdf`, {
      method: 'GET',
      headers: { cookie: cookieHeader },
    });

    console.log('PDF status', pdfRes.status, 'content-type:', pdfRes.headers.get('content-type'));

    if (!pdfRes.ok) {
      let body;
      try { body = await pdfRes.json(); } catch { body = await pdfRes.text(); }
      console.log('PDF error body:', body);
      return;
    }

    const buffer = Buffer.from(await pdfRes.arrayBuffer());
    fs.writeFileSync('inv.pdf', buffer);
    console.log('Saved inv.pdf, size', buffer.length);
  } catch (err) {
    console.error('Test script error', err);
  }
}

run();
