import type { GameState } from "../../hooks/useGameState";
import { buildStats } from "../../mechanics/stats";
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

export function NameScreen({ game }: Props) {
  const prev = buildStats(game.selRace, game.selClass);
  const isOni = game.selRace === "Oni";
  const isSlann = game.selRace === "Slann";
  const needsMagicSchool = isMagicClass(game.selClass) && !isSlann;
  const needsSlannMagic = isSlann;

  const goBack = () => {
    if (isOni) game.setPhase("ritual");
    else if (needsMagicSchool) game.setPhase("magicschool");
    else if (needsSlannMagic) game.setPhase("slannmagic");
    else game.setPhase("class");
  };

  return (
    <div style={{ ...pageStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: "#f0c060", marginBottom: "1.2rem" }}>📜 Nombra a tu Héroe</h2>
      <input
        value={game.charName}
        onChange={e => game.setCharName(e.target.value)}
        onKeyDown={e => e.key === "Enter" && game.charName.trim() && game.confirmChar()}
        placeholder="Nombre de tu personaje..."
        style={{
          background: "#1a1208", border: "2px solid #5a3a1a", color: "#e8d5a3",
          padding: "0.75rem 1.1rem", fontSize: "1rem", borderRadius: "8px",
          width: "260px", fontFamily: "Georgia,serif", marginBottom: "1.2rem",
          textAlign: "center"
        }}
      />
      <div style={{
        background: "#110d06", border: "1px solid #3a2a1a", borderRadius: "8px",
        padding: "0.9rem", maxWidth: "400px", width: "100%", marginBottom: "1.2rem"
      }}>
        <div style={{ color: "#f0c060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.9rem" }}>
          {game.selRace} · {isOni ? "Ritualista" : isSlann ? `Mago (${game.selSlannMagic})` : game.selClass}
        </div>
        {game.isMagic && game.activeSchool && (
          <div style={{ color: "#80c0ff", fontSize: "0.75rem", marginBottom: "0.3rem" }}>
            🔮 Escuela: {game.activeSchool}
          </div>
        )}
        {game.selRitual && (
          <div style={{ color: "#c090ff", fontSize: "0.75rem", marginBottom: "0.3rem" }}>
            Ritual: {game.selRitual.name}
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginBottom: "0.4rem" }}>
          {Object.entries(prev).filter(([, v]) => v > 0).map(([k, v]) => (
            <span key={k} style={{
              background: "#2a1a08", border: "1px solid #5a3a1a",
              borderRadius: "4px", padding: "0.15rem 0.45rem", fontSize: "0.7rem", color: "#c0a060"
            }}>
              {k} {v}
            </span>
          ))}
        </div>
        <div style={{ fontSize: "0.78rem", color: "#9a8060" }}>
          ❤️ HP: {20 + (prev.constitucion || 0) * 2}
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={goBack} style={btnB}>← Volver</button>
        <button
          disabled={!game.charName.trim()}
          onClick={() => {
            if (!game.charName.trim()) return;
            game.confirmChar();
          }}
          style={btnP(!!game.charName.trim())}
        >
          ¡Comenzar Aventura!
        </button>
      </div>
    </div>
  );
}
