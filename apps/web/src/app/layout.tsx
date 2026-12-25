import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GoDeels CRM',
  description: 'The operational workspace for the GoDeels real-estate ecosystem.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
