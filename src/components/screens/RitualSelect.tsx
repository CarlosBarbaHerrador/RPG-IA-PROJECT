import type { GameState } from "../../hooks/useGameState";
import { ONI_RITUALS } from "../../data/rituals";
import { theme, pageStyle, btnP, btnB, cardStyle, gridStyle, btnPHover, btnPLeave } from "../../styles";

interface Props {
  game: GameState;
}

export function RitualSelect({ game }: Props) {
  return (
    <div className="page-enter" style={pageStyle}>
      <h2 style={{ textAlign: "center", color: theme.purple, marginBottom: "0.15rem", fontSize: "1.3rem", textShadow: `0 0 20px ${theme.purple}20` }}>
        👹 Elige tu Ritual
      </h2>
      <p style={{ textAlign: "center", color: theme.textDim, marginBottom: "1.2rem", fontSize: "0.82rem" }}>
        Los Oni canalizan su poder mediante rituales ancestrales en lugar de clases
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "0.7rem", maxWidth: "1000px" }}>
        {ONI_RITUALS.map(r => {
          const selected = game.selRitual?.name === r.name;
          return (
            <div key={r.name} onClick={() => game.setSelRitual({ name: r.name, clan: r.clan, desc: r.desc })}
              style={{ ...cardStyle(selected, theme.purple) }}>
              <div style={{ fontWeight: "bold", color: selected ? theme.purple : theme.text, marginBottom: "0.15rem", fontSize: "0.85rem", letterSpacing: "0.3px" }}>
                {r.name}
              </div>
              <div style={{ fontSize: "0.66rem", color: theme.purpleDim, marginBottom: "0.2rem" }}>
                Clan: {r.clan}
              </div>
              <div style={{ fontSize: "0.7rem", color: theme.textDim, lineHeight: "1.4" }}>{r.desc}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => game.setPhase("race")} style={btnB}
          onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.color = theme.gold; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.goldDim; }}
        >← Volver</button>
        <button
          onClick={() => game.setPhase("name")}
          style={btnP(!!game.selRitual, "#4a1080", "#9030c0")}
          onMouseEnter={btnPHover}
          onMouseLeave={btnPLeave}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
