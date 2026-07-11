import type { Race, RacialCombat } from "../types";

export const RACIAL_COMBAT_STATS: Record<string, RacialCombat> = {};

export const RACES: Race[] = [
  {
    name: "Humano", icon: "👤",
    desc: "Equilibrio absoluto, versátiles y sin especializaciones biológicas. El estándar del universo.",
    baseStats: { fuerza: 100, defensa: 100, agilidad: 100, velocidad: 100, magia: 100 },
    senseMult: { vis: 100, oid: 100, olf: 100, tac: 100, int: 100 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Versatilidad", type: "pasiva", desc: "Ganas +1 a un stat elegido al subir nivel de raza." },
      { lvl: 1, name: "Voluntad Humana", type: "pasiva", desc: "+1 a tiradas de resistencia mental." },
    ], evolutions: [],
  },
  {
    name: "Orco", icon: "💪",
    desc: "Potencia física masiva y rastreo. Capaces de vencer a 3 humanos comunes simultáneamente.",
    baseStats: { fuerza: 250, defensa: 180, agilidad: 85, velocidad: 80, magia: 20 },
    senseMult: { vis: 110, oid: 110, olf: 65, tac: 50, int: 90 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Furia Salvaje", type: "activa", desc: "+3 fuerza y +1 daño por 2 turnos." },
      { lvl: 1, name: "Resistencia Bruta", type: "pasiva", desc: "+30 HP. Ignora el primer punto de daño." },
    ], evolutions: [],
  },
  {
    name: "Elfo", icon: "🧝",
    desc: "Gráciles, veloces y eruditos. Gran afinidad mágica y sentidos muy agudos. Vencen a 3 humanos usando distancia, velocidad y magia.",
    baseStats: { fuerza: 100, defensa: 100, agilidad: 180, velocidad: 175, magia: 180 },
    senseMult: { vis: 110, oid: 100, olf: 60, tac: 60, int: 85 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Gracia Élfica", type: "pasiva", desc: "+2 a agilidad y velocidad." },
      { lvl: 1, name: "Sentidos Agudos", type: "pasiva", desc: "+2 a vista y oído." },
    ], evolutions: [],
  },
  {
    name: "Enano", icon: "⚒️",
    desc: "Búnkeres vivientes. Su defensa y robustez hacen que los ataques de 3 humanos comunes reboten.",
    baseStats: { fuerza: 170, defensa: 240, agilidad: 75, velocidad: 60, magia: 60 },
    senseMult: { vis: 90, oid: 140, olf: 60, tac: 60, int: 120 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Resistencia Enana", type: "pasiva", desc: "+40 HP. Resistencia a venenos." },
      { lvl: 1, name: "Maestría Rúnica", type: "pasiva", desc: "Puede grabar runas mágicas básicas en objetos." },
    ], evolutions: [],
  },
  {
    name: "Goblin", icon: "👺",
    desc: "Físicamente débiles y más lentos que un humano. Mente gregaria y maliciosa. Se requiere grupo de mínimo 3 para matar a 1 humano.",
    baseStats: { fuerza: 45, defensa: 50, agilidad: 125, velocidad: 85, magia: 30 },
    senseMult: { vis: 120, oid: 150, olf: 100, tac: 100, int: 100 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Esquivo", type: "pasiva", desc: "+3 a sigilo y agilidad en grupo." },
      { lvl: 1, name: "Mente Gregaria", type: "pasiva", desc: "+1 por cada aliado goblin en 10m." },
    ], evolutions: [],
  },
  {
    name: "Gnomo", icon: "⚗️",
    desc: "Mentes brillantes en cuerpos pequeños. Pierden en combate directo contra un humano pero lo compensan con inteligencia y alquimia.",
    baseStats: { fuerza: 50, defensa: 65, agilidad: 115, velocidad: 75, magia: 130 },
    senseMult: { vis: 110, oid: 110, olf: 80, tac: 130, int: 130 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Genio Inventor", type: "pasiva", desc: "+2 a inteligencia y tacto para artilugios." },
      { lvl: 1, name: "Ilusión Menor", type: "activa", desc: "Ilusiones pequeñas a voluntad." },
    ], evolutions: [],
  },
  {
    name: "Tiefling", icon: "😈",
    desc: "Humanoides con herencia infernal diluida. Físicamente más duros que un humano, con buena visión nocturna y magia innata caótica.",
    baseStats: { fuerza: 120, defensa: 125, agilidad: 110, velocidad: 105, magia: 145 },
    senseMult: { vis: 130, oid: 100, olf: 100, tac: 80, int: 85 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Legado Infernal", type: "activa", desc: "Lanza Taumaturgia a voluntad." },
      { lvl: 1, name: "Resistencia Infernal", type: "pasiva", desc: "Resistencia al fuego." },
    ], evolutions: [],
  },
  {
    name: "Demonio", icon: "🔥",
    desc: "Seres de pura raza infernal. Estadísticas letales y magia destructiva masiva. Se requieren 2-3 humanos coordinados para abatirlos.",
    baseStats: { fuerza: 180, defensa: 160, agilidad: 150, velocidad: 160, magia: 240 },
    senseMult: { vis: 100, oid: 80, olf: 70, tac: 50, int: 55 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Esencia Infernal", type: "pasiva", desc: "+2 a magia y velocidad." },
      { lvl: 1, name: "Piroquinesis", type: "activa", desc: "Proyectiles de fuego que ignoran resistencias." },
    ], evolutions: [],
  },
  {
    name: "Ángel", icon: "👼",
    desc: "Contraparte directa del Demonio. Enfoque defensivo, justo y estratégico. Poseen vista divina y alta inteligencia táctica.",
    baseStats: { fuerza: 160, defensa: 200, agilidad: 140, velocidad: 150, magia: 240 },
    senseMult: { vis: 130, oid: 95, olf: 65, tac: 55, int: 65 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Esencia Divina", type: "pasiva", desc: "+2 a defensa y vista." },
      { lvl: 1, name: "Luz Sagrada", type: "activa", desc: "Cura 2d8 HP a un aliado." },
    ], evolutions: [],
  },
  {
    name: "Slime", icon: "🟢",
    desc: "El eslabón más bajo de la cadena. Ultra débiles, lentos y biológicamente ciegos y sordos. Sienten el entorno mediante vibraciones táctiles.",
    baseStats: { fuerza: 10, defensa: 30, agilidad: 20, velocidad: 15, magia: 25 },
    senseMult: { vis: 0, oid: 0, olf: 50, tac: 150, int: 50 },
    restrictedClasses: [],
    abilities: [
      { lvl: 1, name: "Cuerpo Gelatinoso", type: "pasiva", desc: "Resistencia a daño contundente. Inmune a críticos." },
      { lvl: 1, name: "Vibrotacto", type: "pasiva", desc: "Siente vibraciones en 10m a pesar de no tener vista u oído." },
    ], evolutions: [],
  },
  {
    name: "Hombre Lagarto", icon: "🦎",
    desc: "Seres escamosos de cuatro castas. Elegí una subraza.",
    baseStats: {}, restrictedClasses: [],
    senseMult: { vis: 100, oid: 100, olf: 100, tac: 100, int: 100 },
    abilities: [], evolutions: [],
    subRaces: [
      {
        name: "Saurio", icon: "🦎",
        desc: "Casta guerrera. Soldados de primera línea. Piel de escamas durísimas. Diseñados para resistir y matar a 3-4 humanos a la vez.",
        baseStats: { fuerza: 260, defensa: 280, agilidad: 110, velocidad: 110, magia: 30 },
        senseMult: { vis: 100, oid: 80, olf: 60, tac: 25, int: 80 },
        restrictedClasses: [],
        abilities: [
          { lvl: 1, name: "Escamas Gruesas", type: "pasiva", desc: "+4 armadura natural. Resistencia a daño físico." },
          { lvl: 1, name: "Mordisco Poderoso", type: "activa", desc: "2d6 + puede apresar al objetivo." },
        ], evolutions: [],
      },
      {
        name: "Slann", icon: "🐸",
        desc: "Casta sacerdotal. Sapos ancestrales físicamente nulos y lentos, pero con el pico más alto de inteligencia y poder mágico latente de nivel mortal.",
        baseStats: { fuerza: 40, defensa: 100, agilidad: 30, velocidad: 50, magia: 350 },
        senseMult: { vis: 110, oid: 100, olf: 80, tac: 100, int: 70 },
        restrictedClasses: [],
        abilities: [
          { lvl: 1, name: "Mente Antigua", type: "pasiva", desc: "+3 a inteligencia y magia." },
          { lvl: 1, name: "Levitación", type: "activa", desc: "Flotas lentamente. No eres objetivo de ataques de tierra." },
        ], evolutions: [],
      },
      {
        name: "Eslizón", icon: "🦎",
        desc: "Casta hostigadora. Pequeños y rápidos. Ágiles pero sin masa muscular. En combate directo pierden contra un humano común.",
        baseStats: { fuerza: 65, defensa: 70, agilidad: 150, velocidad: 140, magia: 50 },
        senseMult: { vis: 90, oid: 80, olf: 140, tac: 100, int: 100 },
        restrictedClasses: [],
        abilities: [
          { lvl: 1, name: "Puntería Natural", type: "pasiva", desc: "+3 a ataques con armas a distancia." },
          { lvl: 1, name: "Sigilo Reptil", type: "pasiva", desc: "+3 sigilo en terreno natural." },
        ], evolutions: [],
      },
      {
        name: "Kroxigor", icon: "🐊",
        desc: "Casta monstruosa de 4m. Armas vivientes colosales. Fuerza y defensa masivas. Mentalmente muy simples y sin magia.",
        baseStats: { fuerza: 450, defensa: 320, agilidad: 80, velocidad: 120, magia: 10 },
        senseMult: { vis: 90, oid: 80, olf: 40, tac: 15, int: 30 },
        restrictedClasses: [],
        abilities: [
          { lvl: 1, name: "Fuerza Titánica", type: "pasiva", desc: "Daño físico +4. Mueve objetos enormes." },
          { lvl: 1, name: "Piel de Cocodrilo", type: "pasiva", desc: "+6 armadura natural." },
        ], evolutions: [],
      },
    ],
  },
];

export const FLAT_RACES: Race[] = RACES.flatMap(r => r.subRaces ? r.subRaces : [r]);
