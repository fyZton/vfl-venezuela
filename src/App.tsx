import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { JornadasSection } from './components/JornadasSection';
import { StandingsSection } from './components/StandingsSection';
import { McsSection } from './components/McsSection';
import { TicketsSponsorsSection } from './components/TicketsSponsorsSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { McProfileModal } from './components/McProfileModal';
import { ALL_BATTLES } from './data/jornadas';
import { getJornadaLabel } from './domain/standings';
import { Battle, McProfile } from './types/vfl';

interface ActiveVideoState {
  youtubeId: string;
  title: string;
  subtitle?: string;
  battle?: Battle;
}

export function App() {
  const [activeVideo, setActiveVideo] = useState<ActiveVideoState | null>(null);
  const [selectedMc, setSelectedMc] = useState<McProfile | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mediaKitOpen, setMediaKitOpen] = useState(false);

  // Centralized body scroll lock prevents modal/drawer race conditions
  const hasOverlayOpen = Boolean(activeVideo || selectedMc || mobileMenuOpen || mediaKitOpen);
  useEffect(() => {
    document.body.style.overflow = hasOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasOverlayOpen]);

  const handleCloseVideo = useCallback(() => setActiveVideo(null), []);
  const handleCloseMc = useCallback(() => setSelectedMc(null), []);

  const handlePlayBattle = useCallback((battle: Battle) => {
    setActiveVideo({
      youtubeId: battle.youtubeId,
      title: battle.title,
      subtitle: `${getJornadaLabel(battle.jornadaId)} · ${battle.views} visualizaciones · ${battle.duration}`,
      battle,
    });
  }, []);

  const nextBattle = useMemo(() => {
    if (!activeVideo) return null;
    if (!activeVideo.battle) {
      return ALL_BATTLES[0] ?? null;
    }
    const sameJornada = ALL_BATTLES.filter((b) => b.jornadaId === activeVideo.battle!.jornadaId);
    const idx = sameJornada.findIndex((b) => b.youtubeId === activeVideo.youtubeId);
    if (idx >= 0 && idx + 1 < sameJornada.length) {
      return sameJornada[idx + 1];
    }
    const globalIdx = ALL_BATTLES.findIndex((b) => b.youtubeId === activeVideo.youtubeId);
    if (globalIdx >= 0 && globalIdx + 1 < ALL_BATTLES.length) {
      return ALL_BATTLES[globalIdx + 1];
    }
    return null;
  }, [activeVideo]);

  return (
    <div className="min-h-screen bg-[#141418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:bg-[#d20a0a] focus:text-white focus:px-4 focus:py-2 focus:font-condensed focus:uppercase"
      >
        Saltar al contenido principal
      </a>

      <Navbar onMenuOpenChange={setMobileMenuOpen} />

      <main id="main-content">
        <HeroSection onPlayVideo={setActiveVideo} />
        <JornadasSection onPlayVideo={setActiveVideo} />
        <StandingsSection onSelectMc={setSelectedMc} />
        <McsSection onSelectMc={setSelectedMc} />
        <TicketsSponsorsSection onMediaKitOpenChange={setMediaKitOpen} />
      </main>

      <Footer />

      <McProfileModal
        mc={selectedMc}
        isTopMost={!activeVideo}
        onClose={handleCloseMc}
        onPlayVideo={setActiveVideo}
      />
      <VideoModal
        video={activeVideo}
        nextBattle={nextBattle}
        onSelectNext={handlePlayBattle}
        onClose={handleCloseVideo}
      />
    </div>
  );
}

export default App;
