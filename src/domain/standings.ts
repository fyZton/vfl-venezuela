import { ALL_BATTLES, ARCHIVE_BATTLES, JORNADAS, VFL_CHANNEL_METRICS } from '../data/jornadas';
import { OFFICIAL_MCS } from '../data/mcs';
import {
  Battle,
  ComputedStanding,
  FormResult,
  Jornada,
  McId,
  OfficialMcId,
  OfficialMcProfile,
} from '../types/vfl';

export function getCompletedJornadas(jornadas: Jornada[] = JORNADAS): Jornada[] {
  return jornadas
    .filter((j) => j.status === 'completada')
    .sort((a, b) => Number(b.number) - Number(a.number));
}

export function getNextJornada(jornadas: Jornada[] = JORNADAS): Jornada | undefined {
  return jornadas
    .filter((j) => j.status === 'proxima')
    .sort((a, b) => Number(a.number) - Number(b.number))[0];
}

export function getTourJornadas(jornadas: Jornada[] = JORNADAS): Jornada[] {
  return [...jornadas].sort((a, b) => Number(a.number) - Number(b.number));
}

export const COMPLETED_JORNADAS: Jornada[] = getCompletedJornadas();
export const LATEST_COMPLETED_JORNADA: Jornada = COMPLETED_JORNADAS[0];
export const NEXT_JORNADA: Jornada | undefined = getNextJornada();
export const TOUR_JORNADAS: Jornada[] = getTourJornadas();

export function computeStandings(
  jornadas: Jornada[] = JORNADAS,
  mcs: OfficialMcProfile[] = OFFICIAL_MCS
): ComputedStanding[] {
  const map = new Map<OfficialMcId, Omit<ComputedStanding, 'officialRank'>>();

  for (const mc of mcs) {
    map.set(mc.id, {
      mc,
      pj: 0,
      pts: 0,
      v: 0,
      vr: 0,
      dr: 0,
      d: 0,
      ptb: 0,
      mvp: 0,
      form: [],
    });
  }

  const chronological = jornadas
    .filter((j) => j.status === 'completada')
    .sort((a, b) => Number(a.number) - Number(b.number));

  for (const jornada of chronological) {
    if (jornada.mvpId) {
      const mvpRow = map.get(jornada.mvpId);
      if (mvpRow) mvpRow.mvp += 1;
    }

    for (const battle of jornada.battles) {
      if (battle.category !== 'liga' || !battle.result) continue;

      const { winnerId, hadReplica, ptbA, ptbB } = battle.result;
      const rowA = battle.mcAId ? map.get(battle.mcAId as OfficialMcId) : undefined;
      const rowB = battle.mcBId ? map.get(battle.mcBId as OfficialMcId) : undefined;

      const applyOutcome = (
        row: Omit<ComputedStanding, 'officialRank'> | undefined,
        mcId: string | undefined,
        ptb: number
      ) => {
        if (!row || !mcId) return;
        const won = winnerId === mcId;
        row.pj += 1;
        row.ptb = Number((row.ptb + ptb).toFixed(1));

        let outcome: FormResult;
        if (won && !hadReplica) {
          row.v += 1;
          row.pts += 3;
          outcome = 'V';
        } else if (won && hadReplica) {
          row.vr += 1;
          row.pts += 2;
          outcome = 'VR';
        } else if (!won && hadReplica) {
          row.dr += 1;
          row.pts += 1;
          outcome = 'DR';
        } else {
          row.d += 1;
          outcome = 'D';
        }
        row.form.push(outcome);
      };

      applyOutcome(rowA, battle.mcAId, ptbA);
      applyOutcome(rowB, battle.mcBId, ptbB);
    }
  }

  return Array.from(map.values())
    .sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.ptb !== a.ptb) return b.ptb - a.ptb;
      return b.v - a.v;
    })
    .map((entry, idx) => ({
      ...entry,
      officialRank: idx + 1,
    }));
}

export const OFFICIAL_STANDINGS: ComputedStanding[] = computeStandings();

export function getStandingByMcId(id: McId): ComputedStanding | undefined {
  return OFFICIAL_STANDINGS.find((s) => s.mc.id === id);
}

export function getBattlesForMc(mcId: McId): Battle[] {
  const unique = new Map<string, Battle>();
  for (const battle of [...ALL_BATTLES, ...ARCHIVE_BATTLES]) {
    if (battle.mcAId === mcId || battle.mcBId === mcId) {
      unique.set(battle.youtubeId, battle);
    }
  }
  return Array.from(unique.values());
}

export function getBattleOutcomeForMc(battle: Battle, mcId: McId): FormResult | null {
  if (battle.category !== 'liga' || !battle.result) return null;
  if (battle.mcAId !== mcId && battle.mcBId !== mcId) return null;
  const won = battle.result.winnerId === mcId;
  if (won && !battle.result.hadReplica) return 'V';
  if (won && battle.result.hadReplica) return 'VR';
  if (!won && battle.result.hadReplica) return 'DR';
  return 'D';
}

export function getTopBattles(limit = 6, excludeYoutubeId?: string): Battle[] {
  return [...ALL_BATTLES]
    .filter((b) => b.youtubeId !== excludeYoutubeId)
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, limit);
}

export function getJornadaLabel(jornadaId: string, jornadas: Jornada[] = JORNADAS): string {
  const j = jornadas.find((item) => item.id === jornadaId);
  if (j) return `Jornada ${j.number}`;
  if (jornadaId === 't1') return 'Temporada 1';
  return jornadaId.toUpperCase();
}

export function getSponsorKpis() {
  const topBattle = getTopBattles(1)[0];
  const count = COMPLETED_JORNADAS.length;
  return [
    { value: VFL_CHANNEL_METRICS.totalViewsLabel, label: 'Vistas acumuladas en YouTube' },
    { value: `${VFL_CHANNEL_METRICS.subscribersLabel}+`, label: 'Suscriptores orgánicos' },
    { value: `${topBattle?.views ?? '436K'}+`, label: 'Récord en una batalla T2' },
    {
      value: `${count} ${count === 1 ? 'Jornada' : 'Jornadas'}`,
      label: 'Disputadas en Temporada 2',
    },
  ];
}
