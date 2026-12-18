import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { JornadasSection } from './components/JornadasSection';
import { StandingsSection } from './components/StandingsSection';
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
    <div className="min-h-screen bg-[#141418]">
      <Navbar />

      <main>
        <HeroSection onPlayVideo={setActiveVideo} />
        <JornadasSection onPlayVideo={setActiveVideo} />
        <StandingsSection onSelectMc={setSelectedMc} />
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
