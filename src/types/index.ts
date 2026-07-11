export type AbilityType = "pasiva" | "activa" | "especial";

export interface Ability {
  lvl: number;
  name: string;
  type: AbilityType;
  desc: string;
}

export interface Evolution {
  name: string;
  desc: string;
}

export interface RacialCombat {
  armadura_natural?: number;
  mordisco?: string;
  cola?: string;
  regeneracion?: number | string;
  regeneracion_combate?: number | string;
  intimidacion_pasiva?: number;
  levitacion?: boolean;
  mente_colmena?: number | string;
  barrera_magica?: number | string;
  sigilo_pasivo?: number;
  veneno_dardo?: string;
  mimetismo?: boolean | string;
  aliento_elemental?: string;
  vuelo_parcial?: boolean | string;
  carga_extra?: string;
  lanzar_roca?: string;
  aplastamiento?: string;
  agarre?: string;
  mandibulas?: string;
  tromba?: string;
  carga?: string;
}

export interface SenseMult {
  vis: number;
  oid: number;
  olf: number;
  tac: number;
  int: number;
}

export interface Race {
  name: string;
  icon: string;
  desc: string;
  baseStats: Partial<Record<StatKey, number>>;
  senseMult: SenseMult;
  restrictedClasses: string[];
  abilities: Ability[];
  evolutions: Evolution[];
  racialCombat?: RacialCombat;
  subRaces?: Race[];
}

export interface ClassData {
  name: string;
  icon: string;
  desc: string;
  baseStats: Partial<Record<StatKey, number>>;
  primaryStats: StatKey[];
  secondaryStats: StatKey[];
  equipment: string[];
  abilities: Ability[];
  evolutions: Evolution[];
  magicClass?: boolean;
  cantrips?: string[];
}

export const STAT_KEYS = [
  "fuerza", "defensa", "agilidad", "velocidad", "magia",
  "vista", "oido", "olfato", "tacto", "inteligencia"
] as const;

export type StatKey = typeof STAT_KEYS[number];

export type Stats = Record<StatKey, number>;

export interface SpellEntry {
  name: string;
  desc: string;
  level: number;
  school: string;
}

export interface OniRitual {
  name: string;
  clan: string;
  desc: string;
  abilities: Ability[];
}

export interface RitualSelection {
  name: string;
  clan: string;
  desc: string;
}

export type Phase =
  | "intro"
  | "race"
  | "class"
  | "ritual"
  | "slannmagic"
  | "magicschool"
  | "name"
  | "custom"
  | "game";

export interface GameMessage {
  role: "user" | "assistant";
  content: string;
}

export interface DiceRoll {
  sides: number;
  result: number;
}

export interface Follower {
  name: string;
  className: string;
  level: number;
  desc: string;
  race?: string;
  hp?: number;
  maxHp?: number;
  abilities?: string[];
  stats?: string;
}

export interface SaveState {
  selRace: string | null;
  selClass: string | null;
  selRitual: RitualSelection | null;
  selMagicSchool: string | null;
  selSlannMagic: string | null;
  charName: string;
  messages: GameMessage[];
  charStats: Stats | null;
  hp: number | null;
  maxHp: number | null;
  charLevel: number;
  raceLevel: number;
  guildMember: boolean;
  guildMerchant: boolean;
  guildMiner: boolean;
  guildRank: string;
  merchantRank: string;
  minerRank: string;
  knownSpells: SpellEntry[];
  followers?: Follower[];
  customDesc?: string;
  customEquip?: string[];
  customAbilities?: Ability[];
}
