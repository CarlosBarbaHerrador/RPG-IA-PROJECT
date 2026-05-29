import { useState } from "react";
import type { GameState } from "../../hooks/useGameState";
import type { Race } from "../../types";
import { RACES } from "../../data/races";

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

  const renderRaceCard = (r: Race, selected: boolean, onClick: () => void) => (
    <div key={r.name} onClick={onClick} style={{
      border: `2px solid ${selected ? "#f0c060" : "#3a2a1a"}`,
      borderRadius: "8px", padding: "0.75rem", cursor: "pointer",
      background: selected ? "#150f05" : "#110d06", transition: "all 0.2s"
    }}>
      <div style={{ fontWeight: "bold", color: selected ? "#f0c060" : "#e8d5a3", marginBottom: "0.2rem", fontSize: "0.9rem" }}>
        {r.icon} {r.name}
      </div>
      <div style={{ fontSize: "0.7rem", color: "#9a8060", lineHeight: "1.4", marginBottom: "0.25rem" }}>{r.desc}</div>
      {r.subRaces && (
        <div style={{ fontSize: "0.65rem", color: "#c090ff", marginTop: "0.2rem" }}>🔽 Elegir subraza</div>
      )}
      {!r.subRaces && r.baseStats && Object.keys(r.baseStats).length > 0 && (
        <div style={{ fontSize: "0.65rem", color: "#70a070" }}>
          {Object.entries(r.baseStats).map(([k, v]) => `+${v} ${k}`).join(" · ")}
        </div>
      )}
      {r.restrictedClasses.includes("ALL_USE_RITUALS") && (
        <div style={{ fontSize: "0.65rem", color: "#c090ff", marginTop: "0.2rem" }}>⚡ Usa rituales</div>
      )}
      {r.racialCombat && (
        <div style={{ fontSize: "0.65rem", color: "#80d060", marginTop: "0.2rem" }}>🦎 Stats raciales especiales</div>
      )}
    </div>
  );

  // Sub-race selection view
  if (expandedRace) {
    const parent = RACES.find(r => r.name === expandedRace);
    const subs = parent?.subRaces || [];
    return (
      <div style={pageStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
          <button onClick={handleBack} style={{
            background: "#2a1a0a", color: "#b8a070", border: "1px solid #5a3a1a",
            padding: "0.4rem 1rem", borderRadius: "6px", cursor: "pointer", fontFamily: "Georgia,serif" as const, fontSize: "0.8rem"
          }}>← Volver</button>
          <h2 style={{ color: "#f0c060", margin: 0, fontSize: "1rem" }}>
            {parent?.icon} {parent?.name} — Elige tu raza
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
          >
            Continuar →
          </button>
        </div>
      </div>
    );
  }

  // Main race list view
  return (
    <div style={pageStyle}>
      <h2 style={{ textAlign: "center", color: "#f0c060", marginBottom: "0.2rem" }}>⚔️ Elige tu Raza</h2>
      <p style={{ textAlign: "center", color: "#b8a070", marginBottom: "1rem", fontSize: "0.82rem" }}>
        {RACES.length} razas disponibles
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
        gap: "0.6rem", maxWidth: "950px", margin: "0 auto 1.2rem"
      }}>
        {RACES.map(r => renderRaceCard(r, game.selRace === r.name, () => handleSelect(r)))}
      </div>
      <div style={{ textAlign: "center" }}>
        <button
            onClick={() => {
              if (!game.selRace) return;
              game.setPhase(game.selRace === "Oni" ? "ritual" : "class");
            }}
          style={btnP(!!game.selRace)}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}
