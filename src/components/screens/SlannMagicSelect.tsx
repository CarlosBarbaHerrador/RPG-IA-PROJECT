import type { GameState } from "../../hooks/useGameState";
import { SLANN_MAGIC, SPELLS } from "../../data/spells";
import { theme, pageStyle, btnP, btnB, cardStyle, gridStyle, btnPHover, btnPLeave } from "../../styles";

interface Props {
  game: GameState;
}

export function SlannMagicSelect({ game }: Props) {
  return (
    <div className="page-enter" style={pageStyle}>
      <h2 style={{ textAlign: "center", color: theme.green, marginBottom: "0.15rem", fontSize: "1.3rem", textShadow: `0 0 20px ${theme.green}20` }}>
        🐸 Magia Slann
      </h2>
      <p style={{ textAlign: "center", color: theme.textDim, marginBottom: "1.2rem", fontSize: "0.82rem" }}>
        Los Slann canalizan la magia primordial de Aethoria. Elige tu especialización.
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: "0.7rem", maxWidth: "750px" }}>
        {SLANN_MAGIC.map(s => {
          const selected = game.selSlannMagic === s;
          return (
            <div key={s} onClick={() => game.setSelSlannMagic(s)}
              style={{ ...cardStyle(selected, theme.green), textAlign: "center", padding: "1rem 0.7rem" }}>
              <div style={{ fontWeight: "bold", color: selected ? theme.green : theme.textDim, fontSize: "0.9rem", letterSpacing: "0.3px" }}>{s}</div>
              <div style={{ fontSize: "0.66rem", color: theme.green + "60", marginTop: "0.25rem" }}>
                {(SPELLS[s]?.[0] || []).slice(0, 1).map(sp => sp.split(" — ")[0]).join("")}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("class")} style={btnB}
          onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.color = theme.gold; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.goldDim; }}
        >← Volver</button>
        <button
          onClick={() => game.setPhase("name")}
          style={btnP(!!game.selSlannMagic, "#1a5a1a", "#30a030")}
          onMouseEnter={btnPHover}
          onMouseLeave={btnPLeave}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
