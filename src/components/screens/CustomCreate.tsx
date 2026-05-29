import type { GameState } from "../../hooks/useGameState";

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

export function CustomCreate({ game }: Props) {
  return (
    <div style={{ ...pageStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: "#f0c060", marginBottom: "0.3rem" }}>✍️ Creación Libre</h2>
      <p style={{ color: "#b8a070", marginBottom: "0.5rem", fontSize: "0.82rem", textAlign: "center", maxWidth: "480px" }}>
        Describe tu personaje: cómo es, qué sabe hacer, qué equipo tiene, su historia...
      </p>
      <div style={{ maxWidth: "500px", width: "100%", marginBottom: "1rem" }}>
        <input
          value={game.charName}
          onChange={e => game.setCharName(e.target.value)}
          placeholder="Nombre del personaje..."
          style={{
            background: "#1a1208", border: "2px solid #5a3a1a", color: "#e8d5a3",
            padding: "0.6rem 0.9rem", fontSize: "0.9rem", borderRadius: "8px",
            width: "100%", fontFamily: "Georgia,serif", marginBottom: "0.6rem",
            textAlign: "center", boxSizing: "border-box"
          }}
        />
        <textarea
          value={game.customDesc}
          onChange={e => game.setCustomDesc(e.target.value)}
          placeholder="Ej: Kaelen es un elfo alto delgado de piel pálida y cabello plateado. Es un mago especializado en fuego, lleva un grimorio antiguo y un báculo de roble. Es astuto, callado y prefiere resolver problemas con diálogo antes que con violencia. Viaja buscando un pergamino perdido de su maestro..."
          rows={8}
          style={{
            background: "#1a1208", border: "2px solid #5a3a1a", color: "#e8d5a3",
            padding: "0.6rem 0.9rem", fontSize: "0.82rem", borderRadius: "8px",
            width: "100%", fontFamily: "Georgia,serif", resize: "vertical",
            boxSizing: "border-box", lineHeight: "1.5"
          }}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => game.setPhase("class")} style={btnB}>← Volver</button>
        <button
          disabled={!game.customDesc.trim() || !game.charName.trim() || game.loading}
          onClick={() => game.confirmCustom()}
          style={btnP(!!game.customDesc.trim() && !!game.charName.trim() && !game.loading, "linear-gradient(135deg,#5a1080,#a030c0)")}
        >
          {game.loading ? "Generando..." : "✨ Crear Personaje"}
        </button>
      </div>
    </div>
  );
}
