export type BattleCategory = 'liga' | 'showcase' | 'exhibicion' | 'playoff' | 'archivo';

export type OfficialMcId =
  | 'lou-t'
  | 'letra'
  | 'luca'
  | 'reilly'
  | 'imigrante'
  | 'blackstter'
  | 'sipno'
  | 'blackit'
  | 'truck'
  | 'bross';

export type GuestMcId = 'gona' | 'reis-belico' | 'lancer-lirical' | 'chang';

export type McId = OfficialMcId | GuestMcId;

export interface LeagueBattleResult {
  winnerId: OfficialMcId | 'kechu';
  hadReplica: boolean;
  ptbA: number;
  ptbB: number;
}

export interface Battle {
  id: string;
  youtubeId: string;
  title: string;
  mcA: string;
  mcB: string;
  mcAId?: McId | 'kechu' | 'dafp' | 'alfabeto' | 'gocho-flow';
  mcBId?: McId | 'kechu' | 'dafp' | 'alfabeto' | 'gocho-flow';
  views: string;
  viewsCount: number;
  duration: string;
  category: BattleCategory;
  jornadaId: string;
  note?: string;
  result?: LeagueBattleResult;
}

export interface Jornada {
  id: string;
  number: string;
  name: string;
  city: string;
  venue: string;
  date: string;
  shortDate: string;
  status: 'completada' | 'proxima';
  mvpId?: OfficialMcId;
  fullStreamYoutubeId?: string;
  fullStreamViews?: string;
  fullStreamDuration?: string;
  highlightsYoutubeId?: string;
  battles: Battle[];
}

export type FormResult = 'V' | 'VR' | 'DR' | 'D';

interface BaseMcProfile {
  id: McId;
  name: string;
  state: string;
  stateCode: string;
  isChampion?: boolean;
  tagline: string;
  styles: string[];
  bio: string;
  accentYoutubeId: string;
  thumbPosition?: 'object-center' | 'object-left' | 'object-right';
}

export interface OfficialMcProfile extends BaseMcProfile {
  id: OfficialMcId;
  role: 'oficial';
}

export interface GuestMcProfile extends BaseMcProfile {
  id: GuestMcId;
  role: 'leyenda';
}

export type McProfile = OfficialMcProfile | GuestMcProfile;

export interface ComputedStanding {
  mc: OfficialMcProfile;
  officialRank: number;
  pj: number;
  pts: number;
  v: number;
  vr: number;
  dr: number;
  d: number;
  ptb: number;
  mvp: number;
  form: FormResult[];
}

export interface SponsorItem {
  id: string;
  name: string;
  category: string;
  description: string;
  url?: string;
  group: 'comercial' | 'produccion';
}
