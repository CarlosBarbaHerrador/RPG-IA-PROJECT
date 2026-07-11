import type { ClassData, Ability, Stats } from "../types";
import { STAT_KEYS } from "../types";
import { FLAT_RACES } from "../data/races";
import { CLASSES } from "../data/classes";

export const CLASS_SCALE = 10;

export function buildStats(raceName: string | null, className: string | null): Stats {
  const s: Stats = {} as Stats;
  STAT_KEYS.forEach(k => s[k] = 0);

  const raceData = raceName ? FLAT_RACES.find(r => r.name === raceName) : null;
  const classData = className ? CLASSES.find(c => c.name === className) : null;

  if (raceData) {
    Object.entries(raceData.baseStats).forEach(([k, v]) => {
      if (v) s[k as keyof Stats] = (s[k as keyof Stats] || 0) + v;
    });
  }
  if (classData) {
    Object.entries(classData.baseStats).forEach(([k, v]) => {
      if (v) s[k as keyof Stats] = (s[k as keyof Stats] || 0) + v * CLASS_SCALE;
    });
  }

  // Derive senses from main stats × racial multipliers
  if (raceData) {
    const m = raceData.senseMult;
    s.vista    = Math.floor(s.agilidad    * m.vis / 100);
    s.oido     = Math.floor(s.velocidad   * m.oid / 100);
    s.olfato   = Math.floor(s.fuerza      * m.olf / 100);
    s.tacto    = Math.floor(s.defensa     * m.tac / 100);
    s.inteligencia = Math.floor(s.magia   * m.int / 100);
  }

  return s;
}

export function getLevelUpStats(level: number, classData: ClassData | null): Partial<Record<keyof Stats, number>> {
  const gains: Partial<Record<keyof Stats, number>> = {};
  if (!classData) return gains;

  // Primary stat every 2 levels
  if (level % 2 === 0) {
    for (const stat of classData.primaryStats) {
      gains[stat] = (gains[stat] || 0) + 1;
    }
  }

  // Secondary stat every 4 levels
  if (level % 4 === 0) {
    for (const stat of classData.secondaryStats) {
      gains[stat] = (gains[stat] || 0) + 1;
    }
  }

  // All stats every 10 levels
  if (level % 10 === 0) {
    for (const key of STAT_KEYS) {
      gains[key] = (gains[key] || 0) + 1;
    }
  }

  return gains;
}

export function getAccumulatedStats(upToLevel: number, classData: ClassData | null): Partial<Record<keyof Stats, number>> {
  const total: Partial<Record<keyof Stats, number>> = {};
  for (let lvl = 2; lvl <= upToLevel; lvl++) {
    const gains = getLevelUpStats(lvl, classData);
    for (const [k, v] of Object.entries(gains)) {
      total[k as keyof Stats] = (total[k as keyof Stats] || 0) + v;
    }
  }
  return total;
}

export function getUnlocked(lvl: number, source: { abilities: Ability[] } | null): Ability[] {
  return (source?.abilities || []).filter(a => a.lvl <= lvl && a.type !== "especial");
}

export function getAvailableClasses(raceName: string | null): ClassData[] {
  if (!raceName) return CLASSES;
  const raceData = FLAT_RACES.find(r => r.name === raceName);
  const rc = raceData?.restrictedClasses || [];
  if (rc.includes("ALL_USE_RITUALS")) return [];
  if (rc.includes("ONLY_WARRIOR")) return CLASSES.filter(c => ["Guerrero"].includes(c.name));
  if (rc.includes("ONLY_MAGE")) return CLASSES.filter(c => ["Mago"].includes(c.name));
  if (rc.includes("ONLY_TANK")) return CLASSES.filter(c => ["Guerrero","Bárbaro","Tanque"].includes(c.name));
  return CLASSES.filter(c => !rc.includes(c.name));
}

export function calcMaxHp(defensa: number, level: number = 1): number {
  return Math.floor(defensa * 2 / 3) + (level - 1) * 20 + 20;
}
