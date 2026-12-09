import { ConsultationPage } from '../components/layout/ConsultationPage';
import { SiteHeader } from '../components/layout/SiteHeader';
import { HeroSection } from '../components/sections/HeroSection';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <ConsultationPage />
      </main>
    </>
  );
}
