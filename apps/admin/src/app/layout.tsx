import type { Metadata } from 'next';
import './globals.css';
import { DemoAdminProvider } from '@/lib/demo-store';
import { I18nProvider } from '@/providers/i18n-provider';
import { AdminSidebar } from '@/components/AdminSidebar';
import { AdminHeader } from '@/components/AdminHeader';

export const metadata: Metadata = {
  title: 'PASS THE MIC — Editorial CMS',
  description: 'Editorial workflow, content management, and administration dashboard.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-ivory font-sans antialiased">
        <I18nProvider>
          <DemoAdminProvider>
          <div className="flex min-h-screen">
            <AdminSidebar />
            <div className="flex flex-1 flex-col">
              <AdminHeader />
              <main className="flex-1">{children}</main>
              <footer className="border-t border-brand-purple/10 bg-brand-white px-6 py-3 text-xs text-brand-purple/60">
                © {new Date().getFullYear()} PASS THE MIC. Editorial Management System.
              </footer>
            </div>
          </div>
        </DemoAdminProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
