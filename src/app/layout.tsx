import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'TRUTHPIX AI — See Beyond the Pixels | Digital Image Forensics',
  description:
    'Advanced image intelligence platform that analyses digital images using AI detection, image forensics, provenance verification, metadata inspection, and explainable machine learning.',
  keywords: [
    'AI image detection',
    'image forensics',
    'deepfake detector',
    'C2PA provenance',
    'digital forensics',
    'content credentials',
    'Error Level Analysis',
  ],
  authors: [{ name: 'TRUTHPIX AI Intelligence Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#08090D',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased min-h-screen flex flex-col selection:bg-accent/30 selection:text-highlight">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
