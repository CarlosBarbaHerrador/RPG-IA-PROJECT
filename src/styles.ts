import type { CSSProperties, MouseEvent } from "react";

export const theme = {
  bg: "#08040e",
  bgCard: "#0e0816",
  bgCardHover: "#140c20",
  bgInput: "#120a1e",
  gold: "#f0c060",
  goldBright: "#f8d070",
  goldDim: "#b08a40",
  purple: "#c090ff",
  purpleBright: "#d8b0ff",
  purpleDim: "#7050a0",
  blue: "#80c0ff",
  green: "#60d090",
  greenDim: "#408060",
  red: "#d05050",
  text: "#e0d0b0",
  textBright: "#f0e8d0",
  textDim: "#9a8070",
  border: "#2a1a3a",
  borderLight: "#4a2a5a",
  font: "Georgia,serif" as const,
  fontMono: "Courier New,monospace" as const,
};

export const pageStyle: CSSProperties = {
  minHeight: "100vh",
  background: `radial-gradient(ellipse at 50% 10%, #1a0a2e 0%, #0c0418 35%, ${theme.bg} 100%)`,
  color: theme.text,
  fontFamily: theme.font,
  padding: "1.2rem",
  position: "relative",
};

export function btnP(active = true, from = "#6b3410", to = "#c8860a"): CSSProperties {
  return {
    background: active
      ? `linear-gradient(180deg,${to},${from})`
      : "#1a1020",
    color: active ? theme.textBright : "#504060",
    border: active
      ? "1px solid rgba(240,192,96,0.3)"
      : "1px solid #2a2030",
    padding: "0.7rem 2rem",
    fontSize: "0.95rem",
    borderRadius: "10px",
    cursor: active ? "pointer" : "not-allowed",
    fontFamily: theme.font,
    letterSpacing: "0.5px",
    boxShadow: active
      ? `0 4px 16px rgba(200,134,10,0.3), inset 0 1px 0 rgba(255,255,200,0.15)`
      : "none",
    transition: "all 0.2s",
    transform: "translateY(0)",
    textShadow: active ? "0 1px 2px rgba(0,0,0,0.5)" : "none",
    position: "relative" as const,
    overflow: "hidden",
  };
}

export function btnPHover(e: MouseEvent<HTMLButtonElement>) {
  e.currentTarget.style.transform = "translateY(-2px)";
  e.currentTarget.style.boxShadow = "0 6px 24px rgba(200,134,10,0.5), inset 0 1px 0 rgba(255,255,200,0.3)";
}
export function btnPLeave(e: MouseEvent<HTMLButtonElement>) {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = "0 4px 16px rgba(200,134,10,0.3), inset 0 1px 0 rgba(255,255,200,0.15)";
}

export const btnB: CSSProperties = {
  background: `linear-gradient(180deg, ${theme.bgCardHover}, ${theme.bgCard})`,
  color: theme.goldDim,
  border: `1px solid ${theme.borderLight}`,
  padding: "0.7rem 1.5rem",
  fontSize: "0.95rem",
  borderRadius: "10px",
  cursor: "pointer",
  fontFamily: theme.font,
  transition: "all 0.2s",
};

export function btnBHover(e: MouseEvent<HTMLButtonElement>) {
  e.currentTarget.style.borderColor = theme.gold + "60";
  e.currentTarget.style.color = theme.gold;
  e.currentTarget.style.boxShadow = `0 0 20px ${theme.gold}15, inset 0 0 20px ${theme.gold}08`;
}
export function btnBLeave(e: MouseEvent<HTMLButtonElement>) {
  e.currentTarget.style.borderColor = theme.borderLight;
  e.currentTarget.style.color = theme.goldDim;
  e.currentTarget.style.boxShadow = "none";
}

export const cardStyle = (selected: boolean, accent = theme.gold): CSSProperties => ({
  border: `1px solid ${selected ? accent + "80" : theme.border}`,
  borderRadius: "12px",
  padding: "0.85rem",
  cursor: "pointer",
  background: selected
    ? `linear-gradient(160deg, ${accent}12, ${theme.bgCardHover} 80%)`
    : `linear-gradient(160deg, ${theme.bgCard}, ${theme.bg})`,
  boxShadow: selected
    ? `0 0 24px ${accent}20, inset 0 1px 0 ${accent}15`
    : `0 2px 12px rgba(0,0,0,0.3), inset 0 1px 0 ${theme.border}30`,
  transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
  backdropFilter: "blur(4px)",
});

export function cardHover(e: MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.borderColor = theme.goldDim + "80";
  e.currentTarget.style.boxShadow = `0 6px 28px rgba(0,0,0,0.4), inset 0 0 30px ${theme.gold}06`;
  e.currentTarget.style.transform = "translateY(-2px)";
}
export function cardLeave(e: MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.borderColor = theme.border;
  e.currentTarget.style.boxShadow = `0 2px 12px rgba(0,0,0,0.3), inset 0 1px 0 ${theme.border}30`;
  e.currentTarget.style.transform = "translateY(0)";
}

export const inputStyle: CSSProperties = {
  background: `linear-gradient(135deg, ${theme.bgInput}, ${theme.bg})`,
  border: `1px solid ${theme.borderLight}`,
  color: theme.text,
  padding: "0.75rem 1.1rem",
  fontSize: "1rem",
  borderRadius: "10px",
  fontFamily: theme.font,
  outline: "none",
  transition: "all 0.25s",
  boxShadow: "inset 0 2px 6px rgba(0,0,0,0.4)",
};

export function inputFocus(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = theme.gold + "80";
  e.currentTarget.style.boxShadow = `0 0 20px ${theme.gold}15, inset 0 2px 6px rgba(0,0,0,0.4)`;
}
export function inputBlur(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = theme.borderLight;
  e.currentTarget.style.boxShadow = "inset 0 2px 6px rgba(0,0,0,0.4)";
}

export const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))",
  gap: "0.65rem",
  maxWidth: "960px",
  margin: "0 auto 1.2rem",
};

export const modalOverlay: CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(2,1,6,0.92)",
  backdropFilter: "blur(12px)",
  zIndex: 100,
  overflowY: "auto",
  padding: "0.8rem",
  animation: "fadeIn 0.3s ease",
};

export const modalContent: CSSProperties = {
  maxWidth: "700px",
  margin: "2rem auto",
  background: `linear-gradient(160deg, #1a0c28, #0e0816)`,
  border: `1px solid ${theme.borderLight}`,
  borderRadius: "16px",
  padding: "1.2rem",
  boxShadow: `0 0 80px ${theme.purpleDim}15, 0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 ${theme.purpleDim}15`,
  animation: "slideUp 0.35s ease",
};

export const statBadge = (value: number, label: string): CSSProperties => {
  const col = value >= 200 ? theme.green : value >= 100 ? theme.gold : "#c08060";
  return {
    fontSize: "0.6rem",
    color: col,
    background: `${col}12`,
    border: `1px solid ${col}30`,
    borderRadius: "4px",
    padding: "0.08rem 0.3rem",
    whiteSpace: "nowrap",
    fontFamily: theme.fontMono,
  };
};

export const sectionTitle: CSSProperties = {
  color: theme.gold,
  fontWeight: "bold",
  fontSize: "0.78rem",
  letterSpacing: "1px",
  marginBottom: "0.4rem",
  textTransform: "uppercase" as const,
};

export const glowText: CSSProperties = {
  textShadow: `0 0 20px ${theme.gold}50, 0 0 40px ${theme.gold}20`,
};

export const cardTitle: CSSProperties = {
  fontWeight: "bold",
  fontSize: "0.9rem",
  color: theme.text,
  letterSpacing: "0.3px",
};
