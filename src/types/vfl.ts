export type BattleCategory = 'liga' | 'historico' | 'exhibicion' | 'playoff' | 'resumen';

export interface Battle {
  id: string;
  youtubeId: string;
  title: string;
  mcA: string;
  mcB: string;
  views: string;
  duration: string;
  category: BattleCategory;
  jornadaId: string;
  highlight?: boolean;
  note?: string;
}

export interface Jornada {
  id: string;
  number: string;
  shortLabel: string;
  name: string;
  city: string;
  venue: string;
  date: string;
  status: 'completada' | 'proxima';
  mvp?: string;
  fullStreamYoutubeId?: string;
  fullStreamViews?: string;
  fullStreamDuration?: string;
  highlightsYoutubeId?: string;
  battles: Battle[];
}

export type FormResult = 'V' | 'VR' | 'DR' | 'D';

export interface McProfile {
  id: string;
  name: string;
  state: string;
  stateCode: string;
  role: 'oficial' | 'leyenda';
  rank?: number;
  isChampion?: boolean;
  tagline: string;
  styles: string[];
  bio: string;
  accentYoutubeId: string;
  thumbPosition?: 'object-center' | 'object-left' | 'object-right';
  instagramHandle?: string;
  stats?: {
    pts: number;
    v: number;
    vr: number;
    dr: number;
    d: number;
    ptb: number;
    mvp: number;
    form: FormResult[];
  };
}

export interface SponsorItem {
  id: string;
  name: string;
  category: string;
  description: string;
  url?: string;
  tier: 'principal' | 'aliado';
}
