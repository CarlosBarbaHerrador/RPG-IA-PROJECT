export interface SceneStyle {
  bg: string;
  overlay?: string;
  textColor?: string;
  accentColor?: string;
}

export const SCENE_STYLES: Record<string, SceneStyle> = {
  default: {
    bg: "#0a0612",
  },
  bosque: {
    bg: "radial-gradient(ellipse at 20% 80%, #0a2a0a 0%, #050d05 100%)",
    textColor: "#c0e0b0",
    accentColor: "#60d060",
  },
  naturaleza: {
    bg: "radial-gradient(ellipse at 50% 100%, #0a2a0a 0%, #050d05 100%)",
    textColor: "#b0d0a0",
    accentColor: "#50c050",
  },
  selva: {
    bg: "radial-gradient(ellipse at 30% 70%, #0d2d0a 0%, #060e05 100%)",
    textColor: "#b0d0a0",
    accentColor: "#50c050",
  },
  taberna: {
    bg: "radial-gradient(ellipse at 50% 80%, #2a1a0a 0%, #0f0a05 100%)",
    textColor: "#e0c080",
    accentColor: "#c8860a",
  },
  posada: {
    bg: "radial-gradient(ellipse at 50% 80%, #2a1a0a 0%, #0f0a05 100%)",
    textColor: "#e0c080",
    accentColor: "#c8860a",
  },
  mazmorra: {
    bg: "radial-gradient(ellipse at 50% 60%, #1a0a0a 0%, #050205 100%)",
    textColor: "#b08080",
    accentColor: "#c04040",
  },
  cueva: {
    bg: "radial-gradient(ellipse at 50% 60%, #0a0a12 0%, #020205 100%)",
    textColor: "#808090",
    accentColor: "#6060a0",
  },
  ciudad: {
    bg: "radial-gradient(ellipse at 50% 30%, #1a1410 0%, #0a0806 100%)",
    textColor: "#d0b890",
    accentColor: "#c8860a",
  },
  calle: {
    bg: "radial-gradient(ellipse at 50% 30%, #1a1410 0%, #0a0806 100%)",
    textColor: "#d0b890",
    accentColor: "#c8860a",
  },
  plaza: {
    bg: "radial-gradient(ellipse at 50% 50%, #1a1810 0%, #0c0a06 100%)",
    textColor: "#d0c090",
    accentColor: "#d0a040",
  },
  mercado: {
    bg: "radial-gradient(ellipse at 50% 50%, #1a1810 0%, #0c0a06 100%)",
    textColor: "#d0b080",
    accentColor: "#c89020",
  },
  templo: {
    bg: "radial-gradient(ellipse at 50% 30%, #1a1a0a 0%, #0a0805 100%)",
    textColor: "#e0d0a0",
    accentColor: "#f0c060",
  },
  biblioteca: {
    bg: "radial-gradient(ellipse at 50% 40%, #0a101a 0%, #05080c 100%)",
    textColor: "#a0b0c0",
    accentColor: "#6090c0",
  },
  noche: {
    bg: "radial-gradient(ellipse at 50% 20%, #0a0a1a 0%, #030308 100%)",
    textColor: "#8080b0",
    accentColor: "#6060d0",
  },
  oscuro: {
    bg: "radial-gradient(ellipse at 50% 50%, #0a0a12 0%, #020204 100%)",
    textColor: "#606080",
    accentColor: "#4040a0",
  },
  costa: {
    bg: "radial-gradient(ellipse at 30% 80%, #0a1a1a 0%, #050a0a 100%)",
    textColor: "#90b0b0",
    accentColor: "#40a0a0",
  },
  mar: {
    bg: "radial-gradient(ellipse at 50% 100%, #0a0a1a 0%, #040610 100%)",
    textColor: "#7090b0",
    accentColor: "#3060c0",
  },
  montaña: {
    bg: "radial-gradient(ellipse at 50% 30%, #1a1a1a 0%, #080808 100%)",
    textColor: "#b0b0b0",
    accentColor: "#808080",
  },
  castillo: {
    bg: "radial-gradient(ellipse at 50% 40%, #1a1418 0%, #0a080a 100%)",
    textColor: "#c0b0a0",
    accentColor: "#a08050",
  },
  palacio: {
    bg: "radial-gradient(ellipse at 50% 40%, #1a1418 0%, #0a080a 100%)",
    textColor: "#d0c0a0",
    accentColor: "#c8a060",
  },
  fortaleza: {
    bg: "radial-gradient(ellipse at 50% 40%, #1a1418 0%, #0a080a 100%)",
    textColor: "#c0b0a0",
    accentColor: "#a08050",
  },
  tumba: {
    bg: "radial-gradient(ellipse at 50% 60%, #0a0510 0%, #030208 100%)",
    textColor: "#706080",
    accentColor: "#6040a0",
  },
  desierto: {
    bg: "radial-gradient(ellipse at 50% 80%, #1a1a0a 0%, #0a0a03 100%)",
    textColor: "#c0b080",
    accentColor: "#b89020",
  },
  puente: {
    bg: "radial-gradient(ellipse at 50% 50%, #0a1015 0%, #05080c 100%)",
    textColor: "#909090",
    accentColor: "#707070",
  },
  rio: {
    bg: "radial-gradient(ellipse at 30% 80%, #0a1518 0%, #05080a 100%)",
    textColor: "#80a0b0",
    accentColor: "#4080a0",
  },
  puerto: {
    bg: "radial-gradient(ellipse at 40% 70%, #0a1418 0%, #06080c 100%)",
    textColor: "#90a0b0",
    accentColor: "#5080a0",
  },
  academia: {
    bg: "radial-gradient(ellipse at 50% 30%, #0a0a18 0%, #050510 100%)",
    textColor: "#9090c0",
    accentColor: "#6060e0",
  },
  laboratorio: {
    bg: "radial-gradient(ellipse at 50% 30%, #0a0a18 0%, #050510 100%)",
    textColor: "#9090c0",
    accentColor: "#6060e0",
  },
  forja: {
    bg: "radial-gradient(ellipse at 50% 80%, #1a0a08 0%, #0a0503 100%)",
    textColor: "#c09060",
    accentColor: "#e07020",
  },
  cementerio: {
    bg: "radial-gradient(ellipse at 50% 60%, #0a0510 0%, #030208 100%)",
    textColor: "#706080",
    accentColor: "#504080",
  },
};

export function getSceneStyle(scene: string): SceneStyle {
  return SCENE_STYLES[scene] || SCENE_STYLES.default;
}
