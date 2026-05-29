import type { GameState } from "../../hooks/useGameState";
import { getAvailableClasses } from "../../mechanics/stats";
import { isMagicClass } from "../../mechanics/magic";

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

export function ClassSelect({ game }: Props) {
  const avail = getAvailableClasses(game.selRace);
  return (
    <div style={pageStyle}>
      <h2 style={{ textAlign: "center", color: "#f0c060", marginBottom: "0.2rem" }}>🗡️ Elige tu Clase</h2>
      <p style={{ textAlign: "center", color: "#b8a070", marginBottom: "1rem", fontSize: "0.82rem" }}>
        {avail.length} clases para {game.selRace}
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
        gap: "0.6rem", maxWidth: "950px", margin: "0 auto 1.2rem"
      }}>
        {avail.map(c => {
          const selected = game.selClass === c.name;
          return (
            <div key={c.name} onClick={() => {
              game.setSelClass(c.name);
              game.setSelMagicSchool(null);
            }} style={{
              border: `2px solid ${selected ? "#a060f0" : "#3a2a1a"}`,
              borderRadius: "8px", padding: "0.75rem", cursor: "pointer",
              background: selected ? "#150f05" : "#110d06", transition: "all 0.2s"
            }}>
              <div style={{ fontWeight: "bold", color: selected ? "#c090ff" : "#e8d5a3", marginBottom: "0.15rem", fontSize: "0.88rem" }}>
                {c.icon} {c.name}
              </div>
              <div style={{ fontSize: "0.7rem", color: "#9a8060", lineHeight: "1.3", marginBottom: "0.25rem" }}>{c.desc}</div>
              <div style={{ fontSize: "0.65rem", color: "#7090a0" }}>
                {Object.entries(c.baseStats).map(([k, v]) => `+${v} ${k}`).join(" · ")}
              </div>
              {isMagicClass(c.name) && (
                <div style={{ fontSize: "0.65rem", color: "#80c0ff", marginTop: "0.2rem" }}>🔮 Requiere escuela mágica</div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginBottom: "1.2rem", fontSize: "0.75rem", color: "#6a6050" }}>o</div>
      <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
        <button
          onClick={() => game.setPhase("custom")}
          style={{
            background: "linear-gradient(135deg,#3a1060,#6020a0)", color: "#d0b0ff",
            border: "2px solid #8040c0", padding: "0.7rem 2rem", fontSize: "0.95rem",
            borderRadius: "8px", cursor: "pointer", fontFamily: "Georgia,serif"
          }}
        >
          ✍️ Creación Libre — Describe tu personaje
        </button>
        <div style={{ fontSize: "0.68rem", color: "#8060a0", marginTop: "0.3rem" }}>
          Escribe tu clase, habilidades, equipo y apariencia
        </div>
      </div>
      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("race")} style={btnB}>← Volver</button>
        <button
          onClick={() => {
            if (!game.selClass) return;
            if (game.selRace === "Slann") { game.setPhase("slannmagic"); return; }
            game.setPhase(isMagicClass(game.selClass) ? "magicschool" : "name");
          }}
          style={btnP(!!game.selClass)}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
