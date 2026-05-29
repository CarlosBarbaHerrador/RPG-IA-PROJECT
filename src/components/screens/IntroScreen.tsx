import type { GameState } from "../../hooks/useGameState";

const cardS = (sel: boolean, col = "#f0c060") => ({
  border: `2px solid ${sel ? col : "#3a2a1a"}`,
  borderRadius: "8px", padding: "0.75rem", cursor: "pointer",
  background: sel ? "#150f05" : "#110d06", transition: "all 0.2s"
});
const btnP = (active = true, col = "linear-gradient(135deg,#8b4513,#c8860a)") => ({
  background: active ? col : "#333",
  color: active ? "#fff" : "#666",
  border: "none", padding: "0.7rem 2rem", fontSize: "0.95rem",
  borderRadius: "8px", cursor: active ? "pointer" : "not-allowed",
  fontFamily: "Georgia,serif" as const
});
const btnB = {
  background: "#2a1a0a", color: "#b8a070",
  border: "1px solid #5a3a1a", padding: "0.7rem 1.5rem",
  fontSize: "0.95rem", borderRadius: "8px", cursor: "pointer",
  fontFamily: "Georgia,serif" as const
};
const pageStyle = {
  minHeight: "100vh", background: "#0a0612",
  color: "#e8d5a3", fontFamily: "Georgia,serif" as const, padding: "1.2rem"
};

interface Props {
  game: GameState;
}

export function IntroScreen({ game }: Props) {
  return (
    <div style={{ ...pageStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚔️</div>
      <h1 style={{ fontSize: "2.2rem", color: "#f0c060", marginBottom: "0.5rem", textShadow: "0 0 20px #f0c06080" }}>
        Chronicles of Aethoria
      </h1>
      <p style={{ fontSize: "1rem", color: "#b8a070", maxWidth: "480px", lineHeight: "1.7", marginBottom: "2rem" }}>
        Un mundo de Alta Fantasía te aguarda.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("race")} style={btnP()}>⚔️ Nueva Partida</button>
        {game.hasSave && (
          <button onClick={game.loadGame} style={btnP(true, "linear-gradient(135deg,#1a4a8a,#2060c0)")}>
            📂 Continuar
          </button>
        )}
      </div>
      {game.hasSave && (
        <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span style={{ color: "#6a8060", fontSize: "0.78rem" }}>Partida guardada</span>
          <button onClick={game.deleteSave} style={{
            background: "none", border: "1px solid #5a3030", color: "#a06060",
            padding: "0.2rem 0.5rem", borderRadius: "4px", cursor: "pointer", fontSize: "0.73rem"
          }}>🗑 Borrar</button>
        </div>
      )}
    </div>
  );
}
