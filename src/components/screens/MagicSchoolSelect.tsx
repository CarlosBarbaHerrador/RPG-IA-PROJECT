import type { GameState } from "../../hooks/useGameState";
import { MAGIC_SCHOOLS, SPELLS } from "../../data/spells";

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

export function MagicSchoolSelect({ game }: Props) {
  return (
    <div style={pageStyle}>
      <h2 style={{ textAlign: "center", color: "#80c0ff", marginBottom: "0.2rem" }}>🔮 Escuela de Magia</h2>
      <p style={{ textAlign: "center", color: "#7090b0", marginBottom: "1rem", fontSize: "0.82rem" }}>
        {game.selClass}s aprenden hechizos de grimorios. Elige tu especialización.
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))",
        gap: "0.55rem", maxWidth: "850px", margin: "0 auto 1.2rem"
      }}>
        {MAGIC_SCHOOLS.map(s => {
          const selected = game.selMagicSchool === s;
          return (
            <div key={s} onClick={() => game.setSelMagicSchool(s)} style={{
              border: `2px solid ${selected ? "#80c0ff" : "#1a3050"}`,
              borderRadius: "7px", padding: "0.65rem", cursor: "pointer",
              background: selected ? "#080e18" : "#080c14", textAlign: "center", transition: "all 0.2s"
            }}>
              <div style={{ fontWeight: "bold", color: selected ? "#80c0ff" : "#6090b0", fontSize: "0.85rem" }}>{s}</div>
              <div style={{ fontSize: "0.63rem", color: "#405060", marginTop: "0.15rem" }}>
                {(SPELLS[s]?.[0] || []).slice(0, 1).map(sp => sp.split(" — ")[0]).join("")}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("class")} style={btnB}>← Volver</button>
        <button
          onClick={() => game.setPhase("name")}
          style={btnP(!!game.selMagicSchool, "linear-gradient(135deg,#1a3a8a,#3060c0)")}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
