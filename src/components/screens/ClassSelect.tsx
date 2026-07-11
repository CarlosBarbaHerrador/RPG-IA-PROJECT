import type { GameState } from "../../hooks/useGameState";
import { getAvailableClasses, CLASS_SCALE } from "../../mechanics/stats";
import { isMagicClass } from "../../mechanics/magic";
import { theme, pageStyle, btnP, btnB, cardStyle, cardHover, cardLeave, gridStyle, btnPHover, btnPLeave, btnBHover, btnBLeave } from "../../styles";

interface Props {
  game: GameState;
}

export function ClassSelect({ game }: Props) {
  const avail = getAvailableClasses(game.selRace);
  return (
    <div className="page-enter" style={pageStyle}>
      <h2 style={{ textAlign: "center", color: theme.purple, marginBottom: "0.15rem", fontSize: "1.3rem", textShadow: `0 0 20px ${theme.purple}20` }}>
        🗡️ Elige tu Clase
      </h2>
      <p style={{ textAlign: "center", color: theme.textDim, marginBottom: "1.2rem", fontSize: "0.82rem" }}>
        {avail.length} clases disponibles para {game.selRace}
      </p>
      <div style={gridStyle}>
        {avail.map(c => {
          const selected = game.selClass === c.name;
          return (
            <div key={c.name} onClick={() => {
              game.setSelClass(c.name);
              game.setSelMagicSchool(null);
            }} style={cardStyle(selected, theme.purple)}
              onMouseEnter={selected ? undefined : cardHover}
              onMouseLeave={selected ? undefined : cardLeave}
            >
              <div style={{ fontWeight: "bold", color: selected ? theme.purple : theme.text, marginBottom: "0.15rem", fontSize: "0.9rem", letterSpacing: "0.3px" }}>
                {c.icon} {c.name}
              </div>
              <div style={{ fontSize: "0.66rem", color: theme.textDim, lineHeight: "1.4", marginBottom: "0.3rem" }}>{c.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.2rem" }}>
                {Object.entries(c.baseStats).filter(([, v]) => v > 0).sort(([, a], [, b]) => b - a).slice(0, 5).map(([k, v]) => (
                  <span key={k} style={{
                    fontSize: "0.58rem", color: theme.blue, background: `${theme.blue}10`,
                    borderRadius: "3px", padding: "0.04rem 0.25rem", fontFamily: theme.fontMono,
                    border: `1px solid ${theme.blue}20`,
                  }}>
                    {k.slice(0, 3).toUpperCase()}+{v * CLASS_SCALE}
                  </span>
                ))}
              </div>
              {isMagicClass(c.name) && (
                <div style={{ fontSize: "0.65rem", color: theme.blue, marginTop: "0.25rem" }}>
                  🔮 Requiere escuela mágica
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", justifyContent: "center", marginBottom: "1.2rem" }}>
        <div style={{ flex: 1, maxWidth: "200px", height: "1px", background: `linear-gradient(90deg, transparent, ${theme.border})` }} />
        <span style={{ fontSize: "0.75rem", color: theme.textDim + "60", letterSpacing: "1px", textTransform: "uppercase" }}>o</span>
        <div style={{ flex: 1, maxWidth: "200px", height: "1px", background: `linear-gradient(90deg, ${theme.border}, transparent)` }} />
      </div>

      <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
        <button
          onClick={() => game.setPhase("custom")}
          style={{
            background: `linear-gradient(180deg, #4a1580, #2a0a50)`,
            color: theme.purpleBright, border: `1px solid ${theme.purpleDim}60`,
            padding: "0.7rem 2rem", fontSize: "0.95rem",
            borderRadius: "10px", cursor: "pointer", fontFamily: theme.font,
            boxShadow: `0 4px 20px ${theme.purpleDim}20, inset 0 1px 0 ${theme.purpleDim}30`,
            transition: "all 0.25s",
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 6px 28px ${theme.purpleDim}40`; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 20px ${theme.purpleDim}20`; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          ✍️ Creación Libre
        </button>
        <div style={{ fontSize: "0.68rem", color: theme.purpleDim, marginTop: "0.4rem" }}>
          Describe tu personaje — clase, equipo, apariencia
        </div>
      </div>

      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("race")} style={btnB}
          onMouseEnter={btnBHover}
          onMouseLeave={btnBLeave}
        >← Volver</button>
        <button
          onClick={() => {
            if (!game.selClass) return;
            if (game.selRace === "Slann") { game.setPhase("slannmagic"); return; }
            game.setPhase(isMagicClass(game.selClass) ? "magicschool" : "name");
          }}
          style={btnP(!!game.selClass)}
          onMouseEnter={btnPHover}
          onMouseLeave={btnPLeave}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
