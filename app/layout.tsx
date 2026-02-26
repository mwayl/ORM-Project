import './globals.css';
import type { Metadata } from 'next';
import { formaDJR } from './fonts';
import Header from '@/components/Header';
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'FakeStore Listing',
  description: 'Product listing page',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={formaDJR.variable}>

      <body className="font-forma-djr bg-gray-50">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}