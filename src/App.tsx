import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StandingsSection } from './components/StandingsSection';
import { JornadasSection } from './components/JornadasSection';
import { McsSection } from './components/McsSection';
import { TicketsSponsorsSection } from './components/TicketsSponsorsSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { McProfileModal } from './components/McProfileModal';
import { McProfile } from './types/vfl';

export function App() {
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const [selectedMc, setSelectedMc] = useState<McProfile | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F2EFE9] film-grain">
      <Navbar />

      <main>
        <HeroSection onPlayVideo={setActiveVideo} />
        <StandingsSection onSelectMc={setSelectedMc} />
        <JornadasSection onPlayVideo={setActiveVideo} />
        <McsSection onSelectMc={setSelectedMc} />
        <TicketsSponsorsSection />
      </main>

      <Footer />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <McProfileModal
        mc={selectedMc}
        onClose={() => setSelectedMc(null)}
        onPlayVideo={setActiveVideo}
      />
    </div>
  );
}

export default App;
