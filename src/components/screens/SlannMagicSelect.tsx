import type { GameState } from "../../hooks/useGameState";
import { SLANN_MAGIC, SPELLS } from "../../data/spells";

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

export function SlannMagicSelect({ game }: Props) {
  return (
    <div style={pageStyle}>
      <h2 style={{ textAlign: "center", color: "#80d060", marginBottom: "0.2rem" }}>🐸 Especialización Mágica Slann</h2>
      <p style={{ textAlign: "center", color: "#9a70b0", marginBottom: "1rem", fontSize: "0.82rem" }}>
        Los Slann son los únicos Lizardmen con magia. Elige tu especialización.
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))",
        gap: "0.6rem", maxWidth: "700px", margin: "0 auto 1.2rem"
      }}>
        {SLANN_MAGIC.map(s => {
          const selected = game.selSlannMagic === s;
          return (
            <div key={s} onClick={() => game.setSelSlannMagic(s)} style={{
              border: `2px solid ${selected ? "#80d060" : "#2a4a1a"}`,
              borderRadius: "8px", padding: "0.7rem", cursor: "pointer",
              background: selected ? "#081808" : "#0a0e08", textAlign: "center", transition: "all 0.2s"
            }}>
              <div style={{ fontWeight: "bold", color: selected ? "#80d060" : "#a0c080", fontSize: "0.9rem" }}>{s}</div>
              <div style={{ fontSize: "0.68rem", color: "#607050", marginTop: "0.2rem" }}>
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
          style={btnP(!!game.selSlannMagic, "linear-gradient(135deg,#1a5a1a,#30a030)")}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
