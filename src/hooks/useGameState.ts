import { useState, useEffect, useRef, useCallback } from "react";
import type { Phase, Race, ClassData, OniRitual, RitualSelection, Stats, SpellEntry, GameMessage, DiceRoll, Ability, Follower } from "../types";
import { FLAT_RACES } from "../data/races";
import { CLASSES } from "../data/classes";
import { ONI_RITUALS } from "../data/rituals";
import { SPELLS } from "../data/spells";

import { getNextRank, RANK_COLORS } from "../data/ranks";
import { isMagicClass, getStartingSpells, getCantripSpells } from "../mechanics/magic";
import { buildStats, getUnlocked, getAvailableClasses, calcMaxHp, getLevelUpStats, getAccumulatedStats } from "../mechanics/stats";
import { rollDice, rollD50 } from "../mechanics/dice";
import { saveGameRaw, loadGameRaw, deleteSaveRaw, hasSaveRaw } from "../mechanics/storage";
import { callGroq, buildSystemPrompt } from "../api/groq";

export interface GameState {
  phase: Phase;
  selRace: string | null;
  selClass: string | null;
  selRitual: RitualSelection | null;
  selMagicSchool: string | null;
  selSlannMagic: string | null;
  charName: string;
  messages: GameMessage[];
  input: string;
  loading: boolean;
  lastRoll: DiceRoll | null;
  charStats: Stats | null;
  hp: number | null;
  maxHp: number | null;
  showSheet: boolean;
  showMap: boolean;
  charLevel: number;
  raceLevel: number;
  saveMsg: string;
  hasSave: boolean;
  guildMember: boolean;
  guildMerchant: boolean;
  guildMiner: boolean;
  guildRank: string;
  merchantRank: string;
  minerRank: string;
  knownSpells: SpellEntry[];
  scene: string;
  followers: Follower[];
  customDesc: string;
  customEquip: string[];
  customAbilities: Ability[];
  bottomRef: React.RefObject<HTMLDivElement | null>;
  inputRef: React.RefObject<HTMLInputElement | null>;

  // Derived
  isOni: boolean;
  raceData: Race | null;
  classData: ClassData | null;
  ritualData: OniRitual | null;
  ritualAbilities: (typeof ONI_RITUALS)[number]["abilities"];
  advRank: string;
  rankColor: string;
  isMagic: boolean;
  activeSchool: string | null;
  needsMagicSchool: boolean;
  needsSlannMagic: boolean;
  statDisplay: [string, number][];
  hpPct: number;
  hpColor: string;

  // Setters
  setPhase: (p: Phase) => void;
  setSelRace: (r: string | null) => void;
  setSelClass: (c: string | null) => void;
  setSelRitual: (r: RitualSelection | null) => void;
  setSelMagicSchool: (s: string | null) => void;
  setSelSlannMagic: (s: string | null) => void;
  setCharName: (n: string) => void;
  setInput: (i: string) => void;
  setShowSheet: (s: boolean) => void;
  setShowMap: (s: boolean) => void;
  setMessages: (m: GameMessage[]) => void;
  setCustomDesc: (d: string) => void;

  // Actions
  confirmChar: () => void;
  confirmCustom: () => Promise<void>;
  sendAction: () => Promise<void>;
  saveGame: () => void;
  loadGame: () => void;
  deleteSave: () => void;
}

export function useGameState(): GameState {
  const [phase, setPhase] = useState<Phase>("intro");
  const [selRace, setSelRace] = useState<string | null>(null);
  const [selClass, setSelClass] = useState<string | null>(null);
  const [selRitual, setSelRitual] = useState<RitualSelection | null>(null);
  const [selMagicSchool, setSelMagicSchool] = useState<string | null>(null);
  const [selSlannMagic, setSelSlannMagic] = useState<string | null>(null);
  const [charName, setCharName] = useState("");
  const [messages, setMessages] = useState<GameMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastRoll, setLastRoll] = useState<DiceRoll | null>(null);
  const [charStats, setCharStats] = useState<Stats | null>(null);
  const [hp, setHp] = useState<number | null>(null);
  const [maxHp, setMaxHp] = useState<number | null>(null);
  const [showSheet, setShowSheet] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [charLevel, setCharLevel] = useState(1);
  const [raceLevel, setRaceLevel] = useState(1);
  const [saveMsg, setSaveMsg] = useState("");
  const [hasSave, setHasSave] = useState(false);
  const [guildMember, setGuildMember] = useState(false);
  const [guildMerchant, setGuildMerchant] = useState(false);
  const [guildMiner, setGuildMiner] = useState(false);
  const [guildRank, setGuildRank] = useState("F");
  const [merchantRank, setMerchantRank] = useState("Bronce");
  const [minerRank, setMinerRank] = useState("Pico");
  const [knownSpells, setKnownSpells] = useState<SpellEntry[]>([]);
  const [scene, setScene] = useState("default");
  const [followers, setFollowers] = useState<Follower[]>([]);
  const [customDesc, setCustomDesc] = useState("");
  const [customEquip, setCustomEquip] = useState<string[]>([]);
  const [customAbilities, setCustomAbilities] = useState<Ability[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Derived values
  const isOni = selRace === "Oni";
  const raceData = FLAT_RACES.find(r => r.name === selRace) || null;
  const classData = CLASSES.find(c => c.name === selClass) || null;
  const ritualData = selRitual ? ONI_RITUALS.find(r => r.name === selRitual.name) || null : null;
  const ritualAbilities = ritualData?.abilities || [];
  const advRank = guildMember ? guildRank : "—";
  const rankColor = RANK_COLORS[guildRank] || "#888";
  const isMagic = isMagicClass(selClass) || selRace === "Slann";
  const activeSchool = selRace === "Slann" ? selSlannMagic : selMagicSchool;
  const needsMagicSchool = isMagicClass(selClass) && selRace !== "Slann";
  const needsSlannMagic = selRace === "Slann";
  const hpPct = Math.max(0, (hp || 0) / (maxHp || 1) * 100);
  const hpColor = hpPct > 60 ? "#40c060" : hpPct > 30 ? "#c0a020" : "#c04040";
  const statDisplay = charStats
    ? Object.entries(charStats).filter(([, v]) => v > 0) as [string, number][]
    : [];

  // Check for existing save on mount
  useEffect(() => {
    try {
      setHasSave(hasSaveRaw());
    } catch { /* ignore */ }
  }, []);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const confirmChar = useCallback(() => {
    try {
      const stats = buildStats(selRace, selClass);
      const hpVal = calcMaxHp(stats.defensa || 0, 1);
      setCharStats(stats);
      setHp(hpVal);
      setMaxHp(hpVal);

      const classCantrips = classData?.cantrips || [];
      const school = selRace === "Slann" ? selSlannMagic : selMagicSchool;
      let startSpells: SpellEntry[] = [];
      if (classCantrips.length > 0) {
        startSpells = getCantripSpells(classCantrips);
      } else if (isMagic && school && selClass !== "Mago") {
        startSpells = getStartingSpells(school);
      }
      setKnownSpells(startSpells);

      const eq = (classData?.equipment) || ["Ropa básica", "20 monedas de oro"];
      const rAbs = (raceData?.abilities || []).filter(a => a.lvl === 1 && a.type !== "especial");
      const cAbs = isOni
        ? (ritualAbilities.filter(a => a.lvl === 1))
        : (classData?.abilities || []).filter(a => a.lvl === 1 && a.type !== "especial");

      const ritLine = selRitual ? `\n**Ritual:** ${selRitual.name} (${selRitual.clan})` : "";
      const schoolLine = isMagic && school ? `\n**Escuela de Magia:** ${school}` : "";
      const spellLine = startSpells.length > 0
        ? `\n**Trucos conocidos:**\n${startSpells.map(s => `• ${s.desc}`).join("\n")}`
        : "";
      const rcLine = raceData?.racialCombat
        ? `\n**Stats Raciales:** ${Object.entries(raceData.racialCombat).map(([k, v]) => `${k}: ${v}`).join(" · ")}`
        : "";

      const intro = `**${charName}** — *${selRace} · ${isOni ? "Ritualista" : selClass}* — Nivel 1\n❤️ HP: ${hpVal}/${hpVal}${rcLine}${ritLine}${schoolLine}${spellLine}\n\n**Equipo inicial:**\n${eq.map((e: string) => `• ${e}`).join("\n")}\n\n**Habilidades iniciales:**\n${[...rAbs, ...cAbs].map(a => `• [${a.type.toUpperCase()}] **${a.name}**: ${a.desc}`).join("\n")}\n\n*Pulsa 📋 para tu hoja de personaje completa.*\n*Pulsa 🗺️ para ver el mapa y las naciones del mundo.*\n\nEl mundo te espera. ¿Cuál es tu primer movimiento?`;

      setMessages([{ role: "assistant", content: intro }]);
      setPhase("game");
    } catch (e) {
      console.error("confirmChar error:", e);
    }
  }, [selRace, selClass, selRitual, selMagicSchool, selSlannMagic, charName, isOni, isMagic, raceData, classData, ritualAbilities]);

  const confirmCustom = useCallback(async () => {
    if (!customDesc.trim() || !charName.trim()) return;
    setLoading(true);
    try {
      const parsePrompt = `Eres un asistente que convierte descripciones de personajes de RPG en datos estructurados para una hoja de personaje.

Descripción del jugador: """${customDesc.trim()}"""

Basado en la descripción, responde SOLO con JSON válido en este formato exacto, sin texto adicional:
{
  "race": "nombre de la raza (Humano, Elfo, Enano, etc.)",
  "className": "nombre de la clase (Guerrero, Mago, Pícaro, etc. o Personalizado)",
  "appearance": "descripción física del personaje",
  "background": "historia o motivación del personaje",
  "stats": {"fuerza":0,"defensa":0,"agilidad":0,"velocidad":0,"magia":0,"vista":0,"oido":0,"olfato":0,"tacto":0,"inteligencia":0},
  "equipment": ["objeto1", "objeto2"],
  "abilities": [{"name":"Nombre Habilidad","desc":"Descripción corta"}]
}

Los stats deben sumar entre 8 y 15 puntos total distribuidos. Usa valores entre 0 y 6.
Las habilidades deben ser 2-4 habilidades que reflejen la descripción.`;

      const text = await callGroq(parsePrompt, [{ role: "user", content: customDesc.trim() }]);
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) data = JSON.parse(match[0]);
        else throw new Error("No JSON found");
      }

      const raceName = data.race || "Humano";
      const className = data.className || "Personalizado";
      const raceData = FLAT_RACES.find(r => r.name === raceName);
      const stats: Stats = {} as Stats;
      for (const k of ["fuerza","defensa","agilidad","velocidad","magia","vista","oido","olfato","tacto","inteligencia"] as const) {
        stats[k] = Math.max(0, data.stats?.[k] || 0);
      }
      const hpVal = calcMaxHp(stats.defensa || 0, 1);

      setSelRace(raceName);
      setSelClass(className);
      setCharStats(stats);
      setHp(hpVal);
      setMaxHp(hpVal);
      setCustomEquip(data.equipment || []);
      const parsedAbilities: Ability[] = (data.abilities || []).map((a: any) => ({
        name: a.name,
        desc: a.desc,
        lvl: a.lvl || 1,
        type: (a.type === "activa" || a.type === "pasiva" || a.type === "especial") ? a.type : "pasiva"
      }));
      setCustomAbilities(parsedAbilities);

      const eq = data.equipment?.length ? data.equipment : ["Ropa básica", "20 monedas de oro"];
      const cAbs = data.abilities?.length ? data.abilities : [];
      const rcLine = raceData?.racialCombat
        ? `\n**Stats Raciales:** ${Object.entries(raceData.racialCombat).map(([k, v]) => `${k}: ${v}`).join(" · ")}`
        : "";

      const intro = `**${charName}** — *${raceName} · ${className}* — Nivel 1\n❤️ HP: ${hpVal}/${hpVal}${rcLine}\n\n**Apariencia:** ${data.appearance || "—"}\n**Trasfondo:** ${data.background || "—"}\n\n**Equipo inicial:**\n${eq.map((e: string) => `• ${e}`).join("\n")}\n\n**Habilidades:**\n${cAbs.map((a: any) => `• **${a.name}**: ${a.desc}`).join("\n")}\n\n*Pulsa 📋 para tu hoja de personaje completa.*\n*Pulsa 🗺️ para ver el mapa y las naciones del mundo.*\n\nEl mundo te espera. ¿Cuál es tu primer movimiento?`;

      setMessages([{ role: "assistant", content: intro }]);
      setPhase("game");
    } catch (e) {
      console.error("confirmCustom error:", e);
      setMessages([{ role: "assistant", content: "*(Error al crear personaje. Intenta ser más descriptivo.)*" }]);
      setPhase("game");
    }
    setLoading(false);
  }, [customDesc, charName]);

  const sendAction = useCallback(async () => {
    if (!input.trim() || loading) return;
    const userMsg: GameMessage = { role: "user", content: input.trim() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    const act = input.trim();
    setInput("");
    setLoading(true);
    setLastRoll(null);

    const joinGuild = !guildMember &&
      (/(inscrib|unir|apuntar|registrar|gremio|guild).*(aventur|gremio)/i.test(act) ||
       /(gremio).*(inscrib|unir)/i.test(act));

    const stats = charStats || {} as Stats;
    const statStr = Object.entries(stats)
      .filter(([, v]) => v > 0)
      .map(([k, v]) => `${k}:${v}`)
      .join(", ");

    const cAbs = isOni
      ? ritualAbilities.filter(a => a.lvl <= charLevel).map(a => a.name).join(", ")
      : getUnlocked(charLevel, classData).map(a => a.name).join(", ");
    const rAbs = getUnlocked(raceLevel, raceData).map(a => a.name).join(", ");
    const roll50 = rollD50();
    const spellStr = knownSpells.length > 0
      ? `Hechizos conocidos: ${knownSpells.map(s => `${s.name}(niv.${s.level})`).join(", ")}`
      : "Sin hechizos aún.";
    const schoolStr = isMagic && activeSchool ? `Escuela de magia: ${activeSchool}.` : "";
    const rankParts: string[] = [];
    if (guildMember) rankParts.push(`⚔️ Aventurero: ${guildRank}`);
    else rankParts.push("⚔️ Aventurero: ✗");
    if (guildMerchant) rankParts.push(`💰 Comerciante: ${merchantRank}`);
    if (guildMiner) rankParts.push(`⛏️ Minero: ${minerRank}`);
    const rankInfo = rankParts.join(" · ");
    const ritualStr = selRitual ? `Ritual: ${selRitual.name}.` : "";

    const system = buildSystemPrompt({
      charName: charName || "Héroe",
      selRace: selRace || "Desconocido",
      raceLevel,
      selClass: selClass || "Aventurero",
      charLevel,
      stats: statStr,
      hp: hp || 0,
      maxHp: maxHp || 1,
      rankInfo,
      schoolStr,
      spellStr,
      ritualStr,
      cAbs,
      rAbs,
      guildMember,
      merchantMember: guildMerchant,
      minerMember: guildMiner,
      advRank,
      isOni,
      roll50,
      customDesc,
      customEquip: customEquip.join(", "),
      customAbilities: customAbilities.map(a => `${a.name}: ${a.desc}`).join(", "),
      followers: followers.length > 0
        ? followers.map(f => `${f.name} (${f.className}, niv.${f.level}) — ${f.desc}`).join(" | ")
        : "",
    });

    try {
      const text = await callGroq(
        system,
        newMsgs.map(m => ({ role: m.role, content: m.content }))
      );

      let processedText = text;

      // Process guild joins
      if (processedText.includes("GUILD_JOINED") || joinGuild) {
        setGuildMember(true);
        processedText = processedText.replace("GUILD_JOINED", "").trim();
      }
      if (processedText.includes("MERCHANT_GUILD_JOINED")) {
        setGuildMerchant(true);
        processedText = processedText.replace("MERCHANT_GUILD_JOINED", "").trim();
      }
      if (processedText.includes("MINER_GUILD_JOINED")) {
        setGuildMiner(true);
        processedText = processedText.replace("MINER_GUILD_JOINED", "").trim();
      }

      // Process level up
      if (processedText.includes("LEVEL_UP")) {
        const newLevel = Math.min(charLevel + 1, 100);
        setCharLevel(newLevel);
        const gains = getLevelUpStats(newLevel, classData);
        const defGain = gains.defensa || 0;
        if (Object.keys(gains).length > 0) {
          setCharStats(prev => {
            if (!prev) return prev;
            const upd = { ...prev };
            for (const [k, v] of Object.entries(gains)) {
              upd[k as keyof Stats] = (upd[k as keyof Stats] || 0) + v;
            }
            return upd;
          });
        }
        const hpGain = 6 + defGain * 3;
        setMaxHp(p => (p || 20) + hpGain);
        setHp(p => (p || 20) + hpGain);
        processedText = processedText.replace("LEVEL_UP", "").trim();
      }

        // Process race level up
        if (processedText.includes("RACE_LEVEL_UP")) {
          const newRaceLevel = Math.min(raceLevel + 1, 10);
          setRaceLevel(newRaceLevel);
          processedText = processedText.replace("RACE_LEVEL_UP", "").trim();
        }

        // Process rank up
      if (processedText.includes("RANK_UP")) {
        setGuildRank(prev => getNextRank(prev));
        processedText = processedText.replace("RANK_UP", "").trim();
      }

      // Process spell learning
      const spellMatch = processedText.match(/SPELL_LEARNED:([^:]+):(\d+):([^\n]+)/);
      if (spellMatch) {
        const [, spName, spLvl, spSchool] = spellMatch;
        setKnownSpells(prev => [...prev, {
          name: spName.trim(),
          level: parseInt(spLvl),
          school: spSchool.trim(),
          desc: spName.trim()
        }]);
        processedText = processedText.replace(/SPELL_LEARNED:[^\n]+/, "").trim();
      }

      // Process follower join (flexible: espacios, "Nivel X", HP, Hab, stats)
      const fJoinMatch = processedText.match(/FOLLOWER_JOINED\s*:\s*([^:]+?)\s*:\s*([^:]+?)\s*:\s*(.+?)\s*:\s*(.+)/i);
      if (fJoinMatch) {
        const [, fName, fClass, fLevelRaw, fRest] = fJoinMatch;
        const fLevel = parseInt(fLevelRaw.replace(/\D/g, "")) || 1;
        const parts = fRest.split("|").map(s => s.trim());
        const desc = parts[0];
        const extra: Partial<Follower> = { name: fName.trim(), className: fClass.trim(), level: fLevel, desc };
        for (const p of parts) {
          const hpM = p.match(/HP\s*:\s*(\d+)\s*\/\s*(\d+)/i);
          if (hpM) { extra.hp = parseInt(hpM[1]); extra.maxHp = parseInt(hpM[2]); continue; }
          const habM = p.match(/Hab(?:\s*:\s*)(.+)/i);
          if (habM) { extra.abilities = habM[1].split(",").map(s => s.trim()); continue; }
          const raceM = p.match(/Raza(?:\s*:\s*)(.+)/i);
          if (raceM) { extra.race = raceM[1].trim(); continue; }
          if (/^(FUE|DEF|AGI|VEL|MAG|VIS|OID|OLF|TAC|INT)/i.test(p)) {
            extra.stats = extra.stats ? extra.stats + " | " + p : p;
          }
        }
        setFollowers(prev => [...prev, extra as Follower]);
        processedText = processedText.replace(/^FOLLOWER_JOINED[^\n]*\n?/mi, "").trim();
      }

      // Process follower leave (flexible)
      const fLeftMatch = processedText.match(/FOLLOWER_LEFT\s*:\s*(.+?)\s*$/im);
      if (fLeftMatch) {
        const fName = fLeftMatch[1].trim();
        setFollowers(prev => prev.filter(f => f.name !== fName));
        processedText = processedText.replace(/^FOLLOWER_LEFT[^\n]*\n?/mi, "").trim();
      }

      // Strip NPC_STATS (internal tracking, not visible)
      processedText = processedText.replace(/^NPC_STATS[^\n]*\n?/gmi, "").trim();

      // Process dice
      const dm = processedText.match(/^DADO:(\d+):(\d+)\n?/);
      if (dm) {
        setLastRoll({ sides: parseInt(dm[1]), result: parseInt(dm[2]) });
        processedText = processedText.replace(/^DADO:\d+:\d+\n?/, "");
      }

      // Process scene (tolerates spaces and multi-word)
      const sceneMatch = processedText.match(/SCENE\s*:\s*(.+?)\s*$/im);
      if (sceneMatch) {
        setScene(sceneMatch[1].trim().toLowerCase());
        processedText = processedText.replace(/^SCENE\s*:\s*.+?\s*$/im, "").trim();
      }

      // Process damage
      const dmg = processedText.match(/-(\d+)\s*HP/i);
      if (dmg) {
        setHp(p => Math.max(0, (p || 0) - parseInt(dmg[1])));
      }

      setMessages(prev => [...prev, { role: "assistant", content: processedText }]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      console.error("sendAction error:", msg);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `*(Error: ${msg}. Inténtalo de nuevo.)*`
      }]);
    }

    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [input, loading, messages, guildMember, charStats, isOni, ritualAbilities, charLevel, classData, raceLevel, raceData, knownSpells, isMagic, activeSchool, selRitual, charName, selRace, selClass, advRank, hp, maxHp, customDesc, customEquip, customAbilities]);

  const saveGame = useCallback(() => {
    const state = {
      selRace, selClass, selRitual, selMagicSchool, selSlannMagic,
      charName,
      messages: messages.slice(-30),
      charStats, hp, maxHp, charLevel, raceLevel,
      guildMember, guildMerchant, guildMiner,
      guildRank, merchantRank, minerRank, knownSpells,
      followers,
      customDesc, customEquip, customAbilities
    };
    try {
      saveGameRaw(state);
      setSaveMsg("✅ Guardado");
    } catch {
      setSaveMsg("❌ Error");
    }
    setTimeout(() => setSaveMsg(""), 2500);
  }, [selRace, selClass, selRitual, selMagicSchool, selSlannMagic, charName, messages, charStats, hp, maxHp, charLevel, raceLevel, guildMember, knownSpells, followers, customDesc, customEquip, customAbilities]);

  const loadGame = useCallback(() => {
    const s = loadGameRaw();
    if (!s) return;
    setSelRace(s.selRace);
    setSelClass(s.selClass);
    setSelRitual(s.selRitual);
    setSelMagicSchool(s.selMagicSchool);
    setSelSlannMagic(s.selSlannMagic);
    setCharName(s.charName);
    setMessages(s.messages || []);
    setCharStats(s.charStats);
    setHp(s.hp);
    setMaxHp(s.maxHp);
    setCharLevel(s.charLevel || 1);
    setRaceLevel(s.raceLevel || 1);
    setGuildMember(s.guildMember || false);
    setGuildMerchant(s.guildMerchant || false);
    setGuildMiner(s.guildMiner || false);
    setGuildRank(s.guildRank || "F");
    setMerchantRank(s.merchantRank || "Bronce");
    setMinerRank(s.minerRank || "Pico");
    setKnownSpells(s.knownSpells || []);
    setFollowers(s.followers || []);
    setCustomDesc(s.customDesc || "");
    setCustomEquip(s.customEquip || []);
    setCustomAbilities(s.customAbilities || []);
    setPhase("game");
  }, []);

  const deleteSave = useCallback(() => {
    deleteSaveRaw();
    setHasSave(false);
  }, []);

  return {
    phase, selRace, selClass, selRitual, selMagicSchool, selSlannMagic,
    charName, messages, input, loading, lastRoll,
    charStats, hp, maxHp, showSheet, showMap, charLevel, raceLevel,
    saveMsg, hasSave, guildMember, guildMerchant, guildMiner,
    guildRank, merchantRank, minerRank, knownSpells,
    scene, followers, customDesc, customEquip, customAbilities,
    bottomRef, inputRef,
    isOni, raceData, classData, ritualData, ritualAbilities,
    advRank, rankColor, isMagic, activeSchool,
    needsMagicSchool, needsSlannMagic, statDisplay,
    hpPct, hpColor,
    setPhase, setSelRace, setSelClass, setSelRitual,
    setSelMagicSchool, setSelSlannMagic, setCharName,
    setInput, setShowSheet, setShowMap, setMessages,
    setCustomDesc,
    confirmChar, confirmCustom, sendAction, saveGame, loadGame, deleteSave,
  };
}
