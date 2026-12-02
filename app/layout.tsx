import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cruzamento | Aprende o circuíto',
  description: 'Simulador interactivo de cruzamento para FP Básica en Galicia. Aprende a controlar unha lámpada desde tres puntos.',
  applicationName: 'Cruzamento',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Cruzamento' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f5f6f2',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="gl">
      <body>{children}</body>
    </html>
  );
}
