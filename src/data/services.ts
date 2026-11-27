import type { Service } from '../types/domain';

export const services: Service[] = [
  {
    id: 'website-development',
    name: 'Website Development',
    shortDescription: 'Website usaha yang menjelaskan layanan dan memudahkan pelanggan menemukan bisnis Anda.',
    description: 'Pembuatan website untuk kebutuhan profil usaha, katalog produk, toko online, atau sistem pemesanan.',
    scope: ['Company profile', 'Katalog produk', 'Online store', 'Sistem pemesanan'],
    icon: 'globe',
  },
  {
    id: 'network-solutions',
    name: 'Network Solutions',
    shortDescription: 'Jaringan usaha yang tertata untuk menunjang aktivitas sehari-hari.',
    description: 'Perencanaan dan instalasi jaringan sesuai kondisi lokasi dan kebutuhan operasional usaha.',
    scope: ['Instalasi Wi-Fi', 'Konfigurasi router', 'Instalasi CCTV', 'Penataan jaringan usaha'],
    icon: 'network',
  },
  {
    id: 'it-support',
    name: 'IT Support',
    shortDescription: 'Bantuan saat perangkat atau sistem usaha mengalami kendala teknis.',
    description: 'Troubleshooting dan konsultasi teknis untuk membantu operasional IT usaha.',
    scope: ['Troubleshooting', 'Konsultasi teknis', 'Dukungan operasional IT'],
    icon: 'life-buoy',
  },
  {
    id: 'maintenance-support',
    name: 'Maintenance & Support',
    shortDescription: 'Pemeliharaan website dan jaringan dengan dukungan teknis berlangganan.',
    description: 'Pemeliharaan rutin dan dukungan teknis untuk sistem digital yang digunakan usaha.',
    scope: ['Maintenance website', 'Pemeliharaan jaringan', 'Monitoring', 'Dukungan teknis berlangganan'],
    icon: 'wrench',
  },
];
