import { SPELLS } from "../data/spells";
import type { SpellEntry } from "../types";

export const MAGIC_CLASSES = ["Mago","Hechicero","Clérigo","Druida","Oráculo"];

export function isMagicClass(cls: string | null): boolean {
  return cls ? MAGIC_CLASSES.includes(cls) : false;
}

export function getStartingSpells(school: string | null): SpellEntry[] {
  if (!school || !SPELLS[school]) return [];
  return (SPELLS[school][0] || []).slice(0, 2).map(s => ({
    name: s.split(" — ")[0],
    desc: s,
    level: 0,
    school
  }));
}

export function getCantripSpells(cantripNames: string[]): SpellEntry[] {
  const result: SpellEntry[] = [];
  for (const school in SPELLS) {
    const cantrips = SPELLS[school][0] || [];
    for (const c of cantrips) {
      const name = c.split(" — ")[0];
      if (cantripNames.includes(name)) {
        result.push({ name, desc: c, level: 0, school });
      }
    }
  }
  return result;
}
