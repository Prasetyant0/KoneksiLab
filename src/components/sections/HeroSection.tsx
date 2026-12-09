import { ArrowDown, ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">Solusi digital untuk UMKM</p>
          <h1 id="hero-title">Satu partner untuk kebutuhan digital usaha.</h1>
          <p className="hero-lede">Dari website hingga jaringan dan dukungan IT, KoneksiLab membantu usaha Anda memiliki kebutuhan digital yang lebih tertata.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Diskusikan Kebutuhan <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#services">Pelajari Layanan <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-visual">
          <svg className="hero-illustration" viewBox="0 0 640 480" role="img" aria-labelledby="hero-visual-title hero-visual-description">
            <title id="hero-visual-title">Ilustrasi katalog digital dan jaringan usaha</title>
            <desc id="hero-visual-description">Tampilan konseptual website katalog usaha kecil, didampingi perangkat jaringan dan bantuan teknis.</desc>
            <defs>
              <filter id="screen-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#101d35" floodOpacity=".10" />
              </filter>
            </defs>
            <path d="M108 398h430" stroke="#dce3ec" strokeWidth="2" strokeLinecap="round" />
            <path d="M164 365h320" stroke="#edf1f6" strokeWidth="1" />
            <g filter="url(#screen-shadow)">
              <rect x="101" y="68" width="420" height="284" rx="12" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
              <path d="M101 80a12 12 0 0 1 12-12h396a12 12 0 0 1 12 12v28H101z" fill="#f5f7fa" />
              <circle cx="120" cy="85" r="4" fill="#c3ccda" />
              <circle cx="135" cy="85" r="4" fill="#c3ccda" />
              <circle cx="150" cy="85" r="4" fill="#c3ccda" />
              <rect x="196" y="78" width="226" height="14" rx="7" fill="#fff" stroke="#dce3ec" />
              <rect x="121" y="126" width="378" height="28" rx="4" fill="#fff" />
              <text x="137" y="145" fill="#101d35" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">Ruang Rasa</text>
              <text x="406" y="144" fill="#475569" fontSize="7" fontFamily="Arial, sans-serif">Menu</text>
              <text x="437" y="144" fill="#475569" fontSize="7" fontFamily="Arial, sans-serif">Tentang</text>
              <text x="476" y="144" fill="#475569" fontSize="7" fontFamily="Arial, sans-serif">Kontak</text>
              <rect x="121" y="154" width="378" height="176" rx="4" fill="#f8fafc" />
              <rect x="139" y="171" width="145" height="141" rx="5" fill="#dbeafe" />
              <path d="M139 268l43-45 30 29 26-34 46 43v51H139z" fill="#93c5fd" />
              <path d="M164 229c0-14 11-25 25-25s25 11 25 25v18h-50z" fill="#f8fafc" />
              <path d="M174 246v-14a15 15 0 0 1 30 0v14" fill="none" stroke="#2563eb" strokeWidth="4" />
              <rect x="175" y="246" width="29" height="18" rx="4" fill="#2563eb" />
              <text x="306" y="184" fill="#101d35" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif">Kopi dan roti, dibuat harian.</text>
              <text x="306" y="202" fill="#64748b" fontSize="7" fontFamily="Arial, sans-serif">Pilihan sederhana untuk menemani hari.</text>
              <text x="306" y="226" fill="#101d35" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif">Kopi susu gula aren</text>
              <text x="306" y="240" fill="#64748b" fontSize="7" fontFamily="Arial, sans-serif">Dibuat dari kopi lokal pilihan.</text>
              <text x="306" y="257" fill="#2563eb" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif">Mulai Rp18.000</text>
              <rect x="306" y="270" width="72" height="22" rx="4" fill="#2563eb" />
              <text x="321" y="284" fill="#fff" fontSize="7" fontWeight="700" fontFamily="Arial, sans-serif">Lihat menu</text>
              <rect x="386" y="270" width="74" height="22" rx="4" fill="#fff" stroke="#cbd5e1" />
              <text x="400" y="284" fill="#475569" fontSize="7" fontFamily="Arial, sans-serif">Hubungi usaha</text>
              <rect x="139" y="317" width="84" height="5" rx="2.5" fill="#cbd5e1" />
              <rect x="241" y="317" width="84" height="5" rx="2.5" fill="#cbd5e1" />
              <rect x="343" y="317" width="84" height="5" rx="2.5" fill="#cbd5e1" />
              <path d="M279 352v28m65 0h-130" stroke="#aab6c6" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g className="hero-router">
              <path d="M454 385v-35m35 35v-35" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
              <rect x="430" y="382" width="82" height="27" rx="7" fill="#fff" stroke="#aab6c6" strokeWidth="2" />
              <path d="M449 395h4m9 0h4m9 0h4m9 0h4" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
              <path d="M454 361c8-8 21-8 29 0m-23-7c5-5 13-5 18 0" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g className="hero-support">
              <circle cx="549" cy="303" r="26" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
              <path d="M538 304v-3a11 11 0 0 1 22 0v3m-22-1h4v10h-2a4 4 0 0 1-4-4zm22 0h-4v10h2a4 4 0 0 0 4-4z" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinejoin="round" />
            </g>
          </svg>
          <p className="hero-visual-caption">Contoh visual layanan, bukan tampilan klien tertentu.</p>
        </div>
      </div>
    </section>
  );
}
