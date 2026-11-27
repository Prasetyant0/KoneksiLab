export const business = {
  name: 'KoneksiLab',
  tagline: 'Bisnis Lokal, Naik Kelas Digital.',
  description:
    'KoneksiLab membantu UMKM berkembang melalui layanan pembuatan website, solusi jaringan, IT support, dan maintenance digital di Yogyakarta.',
  serviceArea: ['Sleman', 'Yogyakarta', 'Bantul'],
  copyrightYear: 2026,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? '',
};
