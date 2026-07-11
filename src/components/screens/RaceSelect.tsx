import { useState } from "react";
import type { GameState } from "../../hooks/useGameState";
import type { Race } from "../../types";
import { RACES } from "../../data/races";
import { theme, btnP, btnPHover, btnPLeave } from "../../styles";

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: `radial-gradient(ellipse at 50% 10%, #1a0a2e 0%, #0c0418 35%, ${theme.bg} 100%)`,
  color: theme.text, fontFamily: theme.font, padding: "1.2rem",
};

const STAT_LABELS: Record<string, string> = {
  fuerza: "FUE", defensa: "DEF", agilidad: "AGI", velocidad: "VEL", magia: "MAG",
  vista: "VIS", oido: "OID", olfato: "OLF", tacto: "TAC", inteligencia: "INT",
};
const PHYSICAL = ["fuerza", "defensa", "agilidad", "velocidad", "magia"] as const;
const SENSORY = ["vista", "oido", "olfato", "tacto", "inteligencia"] as const;

interface Props {
  game: GameState;
}

export function RaceSelect({ game }: Props) {
  const [expandedRace, setExpandedRace] = useState<string | null>(null);

  const handleSelect = (race: Race) => {
    if (race.subRaces) {
      setExpandedRace(race.name);
      game.setSelRace(null);
      game.setSelClass(null);
      game.setSelRitual(null);
      game.setSelMagicSchool(null);
      game.setSelSlannMagic(null);
    } else {
      game.setSelRace(race.name);
      game.setSelClass(null);
      game.setSelRitual(null);
      game.setSelMagicSchool(null);
      game.setSelSlannMagic(null);
      setExpandedRace(null);
    }
  };

  const handleSubSelect = (sub: Race) => {
    game.setSelRace(sub.name);
    game.setSelClass(null);
    game.setSelRitual(null);
    game.setSelMagicSchool(null);
    game.setSelSlannMagic(null);
  };

  const handleBack = () => {
    setExpandedRace(null);
    game.setSelRace(null);
  };

  const statBadge = (label: string, value: number) => {
    const col = value >= 200 ? theme.green : value >= 100 ? theme.gold : "#c08060";
    return (
      <span key={label} style={{
        fontSize: "0.58rem", color: col, background: `${col}10`,
        borderRadius: "3px", padding: "0.06rem 0.25rem",
        whiteSpace: "nowrap", fontFamily: theme.fontMono,
        border: `1px solid ${col}25`,
      }}>
        {label}{value}
      </span>
    );
  };

  const renderStatRow = (keys: readonly string[], stats: Record<string, number>) => (
    <div style={{ display: "flex", gap: "0.2rem", flexWrap: "wrap" }}>
      {keys.map(k => statBadge(STAT_LABELS[k], stats[k] || 0))}
    </div>
  );

  const renderRaceCard = (r: Race, selected: boolean, onClick: () => void) => (
    <div key={r.name} onClick={onClick} style={{
      border: `1px solid ${selected ? theme.gold + "80" : theme.border}`,
      borderRadius: "12px", padding: "0.85rem", cursor: "pointer",
      background: selected
        ? `linear-gradient(160deg, ${theme.gold}10, ${theme.bgCardHover} 80%)`
        : `linear-gradient(160deg, ${theme.bgCard}, ${theme.bg})`,
      boxShadow: selected
        ? `0 0 24px ${theme.gold}15, inset 0 1px 0 ${theme.gold}10`
        : `0 2px 12px rgba(0,0,0,0.25), inset 0 1px 0 ${theme.border}25`,
      transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
    }}
      onMouseEnter={e => {
        if (!selected) {
          e.currentTarget.style.borderColor = theme.goldDim + "60";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3), inset 0 0 20px rgba(240,192,96,0.04)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={e => {
        if (!selected) {
          e.currentTarget.style.borderColor = theme.border;
          e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(42,26,58,0.15)";
          e.currentTarget.style.transform = "translateY(0)";
        }
      }}
    >
      <div style={{ fontWeight: "bold", color: selected ? theme.gold : theme.text, marginBottom: "0.2rem", fontSize: "0.9rem", letterSpacing: "0.3px" }}>
        {r.icon} {r.name}
      </div>
      <div style={{ fontSize: "0.66rem", color: theme.textDim, lineHeight: "1.4", marginBottom: "0.4rem" }}>{r.desc}</div>
      {r.subRaces ? (
        <div style={{ fontSize: "0.65rem", color: theme.purple }}>🔽 {r.subRaces.length} subrazas</div>
      ) : r.baseStats && Object.keys(r.baseStats).length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
          {renderStatRow(PHYSICAL, r.baseStats)}
          {renderStatRow(SENSORY, r.baseStats)}
        </div>
      ) : null}
    </div>
  );

  if (expandedRace) {
    const parent = RACES.find(r => r.name === expandedRace);
    const subs = parent?.subRaces || [];
    return (
      <div style={pageStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
          <button onClick={handleBack} style={{
            background: `linear-gradient(180deg, ${theme.bgCardHover}, ${theme.bgCard})`,
            color: theme.textDim, border: `1px solid ${theme.borderLight}`,
            padding: "0.4rem 1.1rem", borderRadius: "8px", cursor: "pointer",
            fontFamily: theme.font, fontSize: "0.8rem", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "50"; e.currentTarget.style.color = theme.gold; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.textDim; }}
          >
            ← Volver
          </button>
          <h2 style={{ color: theme.gold, margin: 0, fontSize: "1.1rem", textShadow: `0 0 20px ${theme.gold}20` }}>
            {parent?.icon} {parent?.name}
          </h2>
        </div>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
          gap: "0.6rem", maxWidth: "950px", margin: "0 auto 1.2rem"
        }}>
          {subs.map(sub => renderRaceCard(sub, game.selRace === sub.name, () => handleSubSelect(sub)))}
        </div>
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => {
              if (!game.selRace) return;
              game.setPhase(game.selRace === "Oni" ? "ritual" : "class");
            }}
            style={btnP(!!game.selRace)}
            onMouseEnter={btnPHover}
            onMouseLeave={btnPLeave}
          >
            Continuar →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter" style={pageStyle}>
      <h2 style={{ textAlign: "center", color: theme.gold, marginBottom: "0.15rem", fontSize: "1.3rem", textShadow: `0 0 20px ${theme.gold}20` }}>
        ⚔️ Elige tu Raza
      </h2>
      <p style={{ textAlign: "center", color: theme.textDim, marginBottom: "1.2rem", fontSize: "0.82rem" }}>
        {RACES.length} razas disponibles — cada una con estadísticas únicas
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))",
        gap: "0.7rem", maxWidth: "1000px", margin: "0 auto 1.5rem"
      }}>
        {RACES.map((r, i) => renderRaceCard(r, game.selRace === r.name, () => handleSelect(r)))}
      </div>
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => {
            if (!game.selRace) return;
            game.setPhase(game.selRace === "Oni" ? "ritual" : "class");
          }}
          style={btnP(!!game.selRace)}
          onMouseEnter={btnPHover}
          onMouseLeave={btnPLeave}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
