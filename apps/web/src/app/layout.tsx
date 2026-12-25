import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { DemoAuthProvider } from '@/providers/demo-auth-provider';
import { I18nProvider } from '@/providers/i18n-provider';

export const metadata: Metadata = {
  title: 'PASS THE MIC — Beyond The Headlines',
  description:
    'Your Voice. Your Story. Your Platform. Bilingual digital journalism, conversations, podcasts, and community stories from Hyderabad, Telangana, and Andhra Pradesh.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    images: ['/brand-kit/07_Favicon_Social/link_preview_1200x630.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-brand-ivory font-sans antialiased">
        <I18nProvider>
          <DemoAuthProvider>
            <Navbar />
            <main className="pb-16 md:pb-0">{children}</main>
            <Footer />
            <MobileBottomNav />
          </DemoAuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
