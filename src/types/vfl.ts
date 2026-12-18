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
  winnerId: OfficialMcId | (string & {});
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
  mcAId?: McId | (string & {});
  mcBId?: McId | (string & {});
  views: string;
  viewsCount: number;
  duration: string;
  category: BattleCategory;
  jornadaId: string;
  note?: string;
  result?: LeagueBattleResult;
}

export interface ActiveVideoState {
  youtubeId: string;
  title: string;
  subtitle?: string;
  battle?: Battle;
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

export const FORM_LABELS: Record<FormResult, string> = {
  V: 'Victoria directa (3 pts)',
  VR: 'Victoria tras réplica (2 pts)',
  DR: 'Derrota tras réplica (1 pt)',
  D: 'Derrota directa (0 pts)',
};

export const FORM_BADGE_CLASS: Record<FormResult, string> = {
  V: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  VR: 'bg-sky-50 text-sky-800 border-sky-200',
  DR: 'bg-amber-50 text-amber-800 border-amber-200',
  D: 'bg-rose-50 text-[#b30808] border-rose-200',
};

export interface McSocials {
  instagramHandle?: string;
  instagramUrl?: string;
  youtubeUrl: string;
}

interface BaseMcProfile {
  id: McId;
  name: string;
  realName?: string;
  hometown: string;
  state: string;
  stateCode: string;
  isChampion?: boolean;
  tagline: string;
  highlights?: string[];
  styles: string[];
  bio: string;
  photo: string;
  photoPosition?: string;
  featuredBattleId: string;
  socials: McSocials;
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
