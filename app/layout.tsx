import type { Metadata } from 'next';
import './globals.css';
import BackgroundEffects from '@/components/BackgroundEffects';

export const metadata: Metadata = {
  title: 'Fortress Billing Portal',
  description: 'Secure RBAC portal for admins and clients.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BackgroundEffects />
        {children}
      </body>
    </html>
  );
}
