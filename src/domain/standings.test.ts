import { describe, expect, it } from 'vitest';
import { ALL_BATTLES, ARCHIVE_BATTLES, JORNADAS } from '../data/jornadas';
import { ALL_MCS, OFFICIAL_MCS } from '../data/mcs';
import { Jornada } from '../types/vfl';
import {
  COMPLETED_JORNADAS,
  LATEST_COMPLETED_JORNADA,
  OFFICIAL_STANDINGS,
  computeStandings,
  getBattleOutcomeForMc,
  getBattlesForMc,
  getCompletedJornadas,
  getJornadaLabel,
  getNextJornada,
  getSponsorKpis,
  getStandingByMcId,
  getTopBattles,
  getTourJornadas,
} from './standings';

describe('VFL Season 2 Data & Standings Integrity', () => {
  it('computes all 10 official MCs with consistent points formula (3*V + 2*VR + 1*DR)', () => {
    expect(OFFICIAL_STANDINGS).toHaveLength(10);

    for (const row of OFFICIAL_STANDINGS) {
      expect(row.v + row.vr + row.dr + row.d).toBe(row.pj);
      expect(row.form).toHaveLength(row.pj);
      expect(row.pts).toBe(row.v * 3 + row.vr * 2 + row.dr * 1);
      expect(row.ptb).toBeGreaterThan(0);
    }
  });

  it('keeps total MVPs equal to completed jornadas with an assigned MVP', () => {
    const jornadasWithMvp = COMPLETED_JORNADAS.filter((j) => Boolean(j.mvpId)).length;
    const totalMvps = OFFICIAL_STANDINGS.reduce((sum, row) => sum + row.mvp, 0);
    expect(totalMvps).toBe(jornadasWithMvp);
  });

  it('ensures every league battle has a valid winner and no MC battles twice in the same jornada', () => {
    const leagueBattles = ALL_BATTLES.filter((b) => b.category === 'liga');
    expect(leagueBattles.length).toBe(COMPLETED_JORNADAS.length * 5);

    for (const jornada of COMPLETED_JORNADAS) {
      const seen = new Set<string>();
      for (const battle of jornada.battles.filter((b) => b.category === 'liga')) {
        expect(battle.result).toBeDefined();
        expect([battle.mcAId, battle.mcBId]).toContain(battle.result!.winnerId);
        expect(seen.has(battle.mcAId!)).toBe(false);
        expect(seen.has(battle.mcBId!)).toBe(false);
        seen.add(battle.mcAId!);
        seen.add(battle.mcBId!);
      }
    }
  });

  it('produces identical standings and chronological form regardless of shuffled Jornada array order', () => {
    const shuffled = [JORNADAS[2], JORNADAS[0], JORNADAS[4], JORNADAS[3], JORNADAS[1]];
    const fromShuffled = computeStandings(shuffled, OFFICIAL_MCS);
    expect(fromShuffled).toEqual(OFFICIAL_STANDINGS);

    const completed = getCompletedJornadas(shuffled);
    expect(completed.map((j) => j.id)).toEqual(['j4', 'j3', 'j2', 'j1']);
    expect(getNextJornada(shuffled)?.id).toBe('j5');
    expect(getTourJornadas(shuffled).map((j) => j.id)).toEqual(['j1', 'j2', 'j3', 'j4', 'j5']);
  });

  it('excludes upcoming (proxima) jornadas even if placeholder battles are present', () => {
    const withUpcomingBattle: Jornada[] = [
      ...JORNADAS.filter((j) => j.status === 'completada'),
      {
        id: 'j5',
        number: '05',
        name: 'Jornada 05',
        city: 'Valencia',
        venue: 'Forum',
        date: 'Próximamente',
        shortDate: 'Próximamente',
        status: 'proxima',
        mvpId: 'bross',
        battles: [
          {
            id: 'future-1',
            youtubeId: 'FUTURE_ID',
            title: 'Bross vs. Lou T',
            mcA: 'Bross',
            mcB: 'Lou T',
            mcAId: 'bross',
            mcBId: 'lou-t',
            views: '0',
            viewsCount: 0,
            duration: '0:00',
            category: 'liga',
            jornadaId: 'j5',
            result: { winnerId: 'bross', hadReplica: false, ptbA: 500, ptbB: 100 },
          },
        ],
      },
    ];
    expect(computeStandings(withUpcomingBattle, OFFICIAL_MCS)).toEqual(OFFICIAL_STANDINGS);
  });

  it('breaks ties strictly by pts -> ptb -> direct wins (v)', () => {
    const synthetic: Jornada[] = [
      {
        id: 's1',
        number: '01',
        name: 'S1',
        city: 'CCS',
        venue: 'V',
        date: 'D',
        shortDate: 'D',
        status: 'completada',
        battles: [
          // lou-t gets V (3 pts, 100 ptb), sipno gets D (0 pts, 50 ptb)
          {
            id: 'b1',
            youtubeId: 'Y1',
            title: 'T1',
            mcA: 'Lou T',
            mcB: 'Sipno',
            mcAId: 'lou-t',
            mcBId: 'sipno',
            views: '1K',
            viewsCount: 1000,
            duration: '10:00',
            category: 'liga',
            jornadaId: 's1',
            result: { winnerId: 'lou-t', hadReplica: false, ptbA: 100, ptbB: 50 },
          },
          // letra gets VR (2 pts, 60 ptb), truck gets DR (1 pt, 55 ptb)
          {
            id: 'b2',
            youtubeId: 'Y2',
            title: 'T2',
            mcA: 'Letra',
            mcB: 'Truck',
            mcAId: 'letra',
            mcBId: 'truck',
            views: '1K',
            viewsCount: 1000,
            duration: '10:00',
            category: 'liga',
            jornadaId: 's1',
            result: { winnerId: 'letra', hadReplica: true, ptbA: 60, ptbB: 55 },
          },
        ],
      },
      {
        id: 's2',
        number: '02',
        name: 'S2',
        city: 'CCS',
        venue: 'V',
        date: 'D',
        shortDate: 'D',
        status: 'completada',
        battles: [
          // letra gets DR (1 pt, 40 ptb) -> total 3 pts, 100 ptb, 0 direct wins
          // lou-t gets D (0 pts, 0 ptb) -> total 3 pts, 100 ptb, 1 direct win => lou-t MUST rank above letra!
          {
            id: 'b3',
            youtubeId: 'Y3',
            title: 'T3',
            mcA: 'Letra',
            mcB: 'Reilly',
            mcAId: 'letra',
            mcBId: 'reilly',
            views: '1K',
            viewsCount: 1000,
            duration: '10:00',
            category: 'liga',
            jornadaId: 's2',
            result: { winnerId: 'reilly', hadReplica: true, ptbA: 40, ptbB: 90 },
          },
          {
            id: 'b4',
            youtubeId: 'Y4',
            title: 'T4',
            mcA: 'Lou T',
            mcB: 'Luca',
            mcAId: 'lou-t',
            mcBId: 'luca',
            views: '1K',
            viewsCount: 1000,
            duration: '10:00',
            category: 'liga',
            jornadaId: 's2',
            result: { winnerId: 'luca', hadReplica: false, ptbA: 0, ptbB: 10 },
          },
        ],
      },
    ];

    const res = computeStandings(synthetic, OFFICIAL_MCS);
    const loutPos = res.find((r) => r.mc.id === 'lou-t')!.officialRank;
    const letraPos = res.find((r) => r.mc.id === 'letra')!.officialRank;
    expect(loutPos).toBeLessThan(letraPos);
  });

  it('recalculates standings cleanly when Jornada 5 is completed', () => {
    const withJ5: Jornada[] = JORNADAS.map((j) =>
      j.id === 'j5'
        ? {
            ...j,
            status: 'completada',
            mvpId: 'luca',
            battles: [
              {
                id: 'j5-luca-lout',
                youtubeId: 'J5_LUCA_LOUT',
                title: 'Luca vs. Lou T',
                mcA: 'Luca',
                mcB: 'Lou T',
                mcAId: 'luca',
                mcBId: 'lou-t',
                views: '50K',
                viewsCount: 50000,
                duration: '15:00',
                category: 'liga',
                jornadaId: 'j5',
                result: { winnerId: 'luca', hadReplica: false, ptbA: 340, ptbB: 300 },
              },
            ],
          }
        : j
    );

    const updated = computeStandings(withJ5, OFFICIAL_MCS);
    const luca = updated.find((r) => r.mc.id === 'luca')!;
    expect(luca.pj).toBe(5);
    expect(luca.pts).toBe(13);
    expect(luca.mvp).toBe(2);
    expect(luca.officialRank).toBe(1);
    expect(getCompletedJornadas(withJ5)[0].id).toBe('j5');
  });

  it('resolves helpers (getBattleOutcomeForMc, getJornadaLabel, getStandingByMcId, getSponsorKpis)', () => {
    const j4Battle = LATEST_COMPLETED_JORNADA.battles.find((b) => b.id === 'j4-luca-imigrante')!;
    expect(getBattleOutcomeForMc(j4Battle, 'luca')).toBe('VR');
    expect(getBattleOutcomeForMc(j4Battle, 'imigrante')).toBe('DR');
    expect(getBattleOutcomeForMc(j4Battle, 'letra')).toBeNull();

    expect(getJornadaLabel('j4')).toBe('Jornada 04');
    expect(getJornadaLabel('t1')).toBe('Temporada 1');
    expect(getStandingByMcId('lou-t')?.officialRank).toBeLessThanOrEqual(2);
    expect(getSponsorKpis()).toHaveLength(4);
  });

  it('has unique YouTube IDs, valid MC battles, and non-duplicating Top Battles', () => {
    const ids = [...ALL_BATTLES, ...ARCHIVE_BATTLES].map((b) => b.youtubeId);
    expect(new Set(ids).size).toBe(ids.length);

    for (const mc of ALL_MCS) {
      const battles = getBattlesForMc(mc.id);
      expect(battles.length, `Expected battles for ${mc.name}`).toBeGreaterThan(0);
      expect(
        battles.some((b) => b.id === mc.featuredBattleId),
        `Expected valid featuredBattleId for ${mc.name}`
      ).toBe(true);

      expect(mc.photo, `Expected local VFL stage photo path for ${mc.name}`).toBe(`./mcs/${mc.id}.jpg`);
      expect(mc.hometown.length).toBeGreaterThan(4);
      expect(mc.socials.youtubeUrl).toMatch(/^https:\/\/www\.youtube\.com\/@LigaFreestyleVenezuela/);
      if (mc.socials.instagramUrl) {
        expect(mc.socials.instagramUrl).toMatch(/^https:\/\/www\.instagram\.com\/[a-zA-Z0-9._]+\/$/);
        expect(mc.socials.instagramHandle).toMatch(/^@[a-zA-Z0-9._]+$/);
      }
    }

    const heroId = LATEST_COMPLETED_JORNADA.battles[0].youtubeId;
    const top = getTopBattles(6, heroId);
    expect(top).toHaveLength(6);
    expect(top.some((b) => b.youtubeId === heroId)).toBe(false);
    for (let i = 1; i < top.length; i++) {
      expect(top[i - 1].viewsCount).toBeGreaterThanOrEqual(top[i].viewsCount);
    }
  });
});
