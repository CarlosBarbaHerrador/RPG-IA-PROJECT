import type { GameState } from "../../hooks/useGameState";
import { ONI_RITUALS } from "../../data/rituals";

const pageStyle = {
  minHeight: "100vh", background: "#0a0612",
  color: "#e8d5a3", fontFamily: "Georgia,serif" as const, padding: "1.2rem"
};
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

interface Props {
  game: GameState;
}

export function RitualSelect({ game }: Props) {
  return (
    <div style={pageStyle}>
      <h2 style={{ textAlign: "center", color: "#c090ff", marginBottom: "0.2rem" }}>👹 Elige tu Ritual</h2>
      <p style={{ textAlign: "center", color: "#9a70b0", marginBottom: "1rem", fontSize: "0.82rem" }}>
        Los Oni usan rituales en lugar de clases
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))",
        gap: "0.6rem", maxWidth: "950px", margin: "0 auto 1.2rem"
      }}>
        {ONI_RITUALS.map(r => {
          const selected = game.selRitual?.name === r.name;
          return (
            <div key={r.name} onClick={() => game.setSelRitual({ name: r.name, clan: r.clan, desc: r.desc })}
              style={{
                border: `2px solid ${selected ? "#c090ff" : "#3a1050"}`,
                borderRadius: "8px", padding: "0.75rem", cursor: "pointer",
                background: selected ? "#100818" : "#0e060e", transition: "all 0.2s"
              }}>
              <div style={{ fontWeight: "bold", color: selected ? "#c090ff" : "#d0a0f0", marginBottom: "0.15rem", fontSize: "0.8rem" }}>
                {r.name}
              </div>
              <div style={{ fontSize: "0.66rem", color: "#8060a0", marginBottom: "0.15rem" }}>Clan: {r.clan}</div>
              <div style={{ fontSize: "0.7rem", color: "#9a80a0", lineHeight: "1.3" }}>{r.desc}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("race")} style={btnB}>← Volver</button>
        <button
          onClick={() => game.setPhase("name")}
          style={btnP(!!game.selRitual, "linear-gradient(135deg,#5a1080,#a030c0)")}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
