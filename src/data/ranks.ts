export const ADVENTURER_RANKS = ["F","E","D","C","B","A","S","SS","SSS"];

export const RANK_DESC: Record<string, string> = {
  F:"Recién iniciado.",E:"Aprendiz.",D:"Aventurero establecido.",C:"Veterano.",
  B:"Élite.",A:"Leyenda viva.",S:"Héroe de una generación.",
  SS:"Amenaza continental.",SSS:"Amenaza existencial."
};

export const RANK_COLORS: Record<string, string> = {
  F:"#888",E:"#8a8",D:"#4a4",C:"#48a",B:"#88f",A:"#fa4",S:"#f80",SS:"#f44",SSS:"#c0f"
};

export function getNextRank(current: string): string {
  const idx = ADVENTURER_RANKS.indexOf(current);
  if (idx < 0 || idx >= ADVENTURER_RANKS.length - 1) return current;
  return ADVENTURER_RANKS[idx + 1];
}
