import { useState } from 'react';
import { ThreeJusticeScene } from './components/ThreeJusticeScene';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { TrackRecordSection } from './components/TrackRecordSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BciDisclaimerModal } from './components/BciDisclaimerModal';
import { ConsultationModal } from './components/ConsultationModal';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<string | undefined>(undefined);

  const handleOpenBooking = (areaTitle?: string) => {
    setSelectedArea(areaTitle);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#061510] text-[#F6F3EB]">
      {/* Real-time Interactive 3D Three.js WebGL Background */}
      <ThreeJusticeScene />

      {/* Subtle ambient gradient overlays for contrast & legibility */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_top_left,rgba(16,56,42,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(6,21,16,0.92),transparent_65%)]"
        aria-hidden="true"
      />

      <Navbar onBookConsultation={() => handleOpenBooking()} />

      <main className="relative z-10">
        <HeroSection onBookConsultation={() => handleOpenBooking()} />
        <AboutSection />
        <PracticeAreasSection onSelectPracticeArea={(title) => handleOpenBooking(title)} />
        <TrackRecordSection />
        <ContactSection preselectedArea={selectedArea} />
      </main>

      <Footer />

      <BciDisclaimerModal />
      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultPracticeArea={selectedArea}
      />
    </div>
  );
}

export default App;
