import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Sora } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SwiftRoute Logistics India Pvt. Ltd. | Moving Business Forward',
  description:
    'SwiftRoute Logistics India Pvt. Ltd. — premium logistics & transport company based in Bengaluru. Full truck load, part load, express delivery, freight, last-mile and supply chain support across India.',
  keywords: [
    'logistics company India',
    'transport company Bengaluru',
    'full truck load',
    'part load transportation',
    'express delivery',
    'freight transportation',
    'last-mile delivery',
    'supply chain support',
    'SwiftRoute Logistics',
  ],
  authors: [{ name: 'SwiftRoute Logistics India Pvt. Ltd.' }],
  openGraph: {
    title: 'SwiftRoute Logistics India Pvt. Ltd.',
    description:
      'Moving Business Forward, One Route at a Time. Premium logistics & transport services across India.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SwiftRoute Logistics India Pvt. Ltd.',
    description:
      'Moving Business Forward, One Route at a Time. Premium logistics & transport services across India.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
