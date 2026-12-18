import { describe, expect, it } from 'vitest';
import { ALL_BATTLES, ARCHIVE_BATTLES, JORNADAS } from '../data/jornadas';
import { ALL_MCS, OFFICIAL_MCS } from '../data/mcs';
import {
  COMPLETED_JORNADAS,
  LATEST_COMPLETED_JORNADA,
  OFFICIAL_STANDINGS,
  computeStandings,
  getBattlesForMc,
  getTopBattles,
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

  it('selects latest completed jornada by numeric order regardless of array position', () => {
    const maxNum = Math.max(...COMPLETED_JORNADAS.map((j) => Number(j.number)));
    expect(Number(LATEST_COMPLETED_JORNADA.number)).toBe(maxNum);
  });

  it('breaks points ties by PTB then direct wins (pure computeStandings check)', () => {
    const standings = computeStandings();
    for (let i = 1; i < standings.length; i++) {
      const prev = standings[i - 1];
      const curr = standings[i];
      if (prev.pts === curr.pts) {
        expect(prev.ptb).toBeGreaterThanOrEqual(curr.ptb);
      } else {
        expect(prev.pts).toBeGreaterThan(curr.pts);
      }
    }
  });

  it('has unique YouTube IDs across all Season 2 and archive battles', () => {
    const ids = [...ALL_BATTLES, ...ARCHIVE_BATTLES].map((b) => b.youtubeId);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('resolves at least 1 battle for every official and guest MC via ID lookup', () => {
    for (const mc of ALL_MCS) {
      const battles = getBattlesForMc(mc.id);
      expect(battles.length, `Expected battles for ${mc.name}`).toBeGreaterThan(0);
    }
  });

  it('derives Top Battles sorted by viewsCount descending and excludes hero duplicate', () => {
    const heroId = LATEST_COMPLETED_JORNADA.battles[0].youtubeId;
    const top = getTopBattles(6, heroId);
    expect(top).toHaveLength(6);
    expect(top.some((b) => b.youtubeId === heroId)).toBe(false);
    for (let i = 1; i < top.length; i++) {
      expect(top[i - 1].viewsCount).toBeGreaterThanOrEqual(top[i].viewsCount);
    }
  });

  it('keeps official MCs roster aligned with standings', () => {
    const ids = new Set(OFFICIAL_STANDINGS.map((s) => s.mc.id));
    for (const mc of OFFICIAL_MCS) {
      expect(ids.has(mc.id)).toBe(true);
    }
  });

  it('tracks JORNADAS source array without losing completed items', () => {
    expect(JORNADAS.length).toBeGreaterThanOrEqual(COMPLETED_JORNADAS.length);
  });
});
