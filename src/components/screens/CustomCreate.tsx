import type { GameState } from "../../hooks/useGameState";
import { theme, pageStyle, btnP, btnB, inputStyle } from "../../styles";

interface Props {
  game: GameState;
}

export function CustomCreate({ game }: Props) {
  return (
    <div className="page-enter" style={{ ...pageStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: theme.gold, marginBottom: "0.3rem", fontSize: "1.4rem", textShadow: `0 0 20px ${theme.gold}20` }}>
        ✍️ Creación Libre
      </h2>
      <p style={{
        color: theme.textDim, marginBottom: "0.8rem", fontSize: "0.82rem",
        textAlign: "center", maxWidth: "480px", lineHeight: "1.6",
      }}>
        Describe tu personaje: cómo es, qué sabe hacer, qué equipo tiene, su historia...
      </p>

      <div style={{ maxWidth: "520px", width: "100%", marginBottom: "1.2rem" }}>
        <input
          value={game.charName}
          onChange={e => game.setCharName(e.target.value)}
          placeholder="Nombre del personaje..."
          style={{
            ...inputStyle, width: "100%", marginBottom: "0.7rem",
            textAlign: "center", boxSizing: "border-box",
            fontSize: "0.9rem", padding: "0.65rem 0.9rem",
          }}
        />
        <textarea
          value={game.customDesc}
          onChange={e => game.setCustomDesc(e.target.value)}
          placeholder="Ej: Kaelen es un elfo alto delgado de piel pálida y cabello plateado. Es un mago especializado en fuego, lleva un grimorio antiguo y un báculo de roble..."
          rows={8}
          style={{
            ...inputStyle, width: "100%", resize: "vertical", boxSizing: "border-box",
            lineHeight: "1.6", fontSize: "0.82rem", padding: "0.65rem 0.9rem",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => game.setPhase("class")} style={btnB}>← Volver</button>
        <button
          disabled={!game.customDesc.trim() || !game.charName.trim() || game.loading}
          onClick={() => game.confirmCustom()}
          style={btnP(!!game.customDesc.trim() && !!game.charName.trim() && !game.loading, "#4a1080", "#9030c0")}
        >
          {game.loading ? "Generando..." : "✨ Crear Personaje"}
        </button>
      </div>
    </div>
  );
}
