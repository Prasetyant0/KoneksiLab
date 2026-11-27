import type { Metadata } from 'next';
import { business } from '../data/business';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: business.siteUrl ? new URL(business.siteUrl) : undefined,
  title: 'KoneksiLab | Solusi Digitalisasi UMKM',
  description: 'KoneksiLab membantu UMKM berkembang melalui layanan pembuatan website, solusi jaringan, IT support, dan maintenance digital di Yogyakarta.',
  openGraph: {
    title: 'KoneksiLab | Solusi Digitalisasi UMKM',
    description: 'Layanan website, jaringan, IT support, dan maintenance untuk UMKM di Yogyakarta.',
    locale: 'id_ID',
    type: 'website',
    ...(business.siteUrl ? { url: business.siteUrl } : {}),
  },
  ...(business.siteUrl ? { alternates: { canonical: business.siteUrl } } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
