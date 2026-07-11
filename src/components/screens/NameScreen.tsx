import type { GameState } from "../../hooks/useGameState";
import { buildStats, calcMaxHp } from "../../mechanics/stats";
import { isMagicClass } from "../../mechanics/magic";
import { theme, pageStyle, btnP, btnB, inputStyle, btnPHover, btnPLeave } from "../../styles";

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
    <div className="page-enter" style={{ ...pageStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: theme.gold, marginBottom: "1.5rem", fontSize: "1.5rem", textShadow: `0 0 20px ${theme.gold}20` }}>
        📜 Nombra a tu Héroe
      </h2>

      <input
        value={game.charName}
        onChange={e => game.setCharName(e.target.value)}
        onKeyDown={e => e.key === "Enter" && game.charName.trim() && game.confirmChar()}
        placeholder="Nombre de tu personaje..."
        style={{ ...inputStyle, width: "300px", marginBottom: "1.5rem", textAlign: "center", fontSize: "1.05rem" }}
        onFocus={e => { e.currentTarget.style.borderColor = theme.gold + "80"; e.currentTarget.style.boxShadow = `0 0 24px ${theme.gold}15, inset 0 2px 6px rgba(0,0,0,0.4)`; }}
        onBlur={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.boxShadow = "inset 0 2px 6px rgba(0,0,0,0.4)"; }}
      />

      <div style={{
        background: `linear-gradient(160deg, ${theme.bgCard}, ${theme.bg})`,
        border: `1px solid ${theme.border}`,
        borderRadius: "12px", padding: "1rem", maxWidth: "420px", width: "100%",
        marginBottom: "1.5rem",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(240,192,96,0.05)",
      }}>
        <div style={{ color: theme.gold, marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.9rem" }}>
          {game.selRace} · {isOni ? "Ritualista" : isSlann ? `Mago (${game.selSlannMagic})` : game.selClass}
        </div>
        {game.isMagic && game.activeSchool && (
          <div style={{ color: theme.blue, fontSize: "0.75rem", marginBottom: "0.3rem" }}>
            🔮 Escuela: {game.activeSchool}
          </div>
        )}
        {game.selRitual && (
          <div style={{ color: theme.purple, fontSize: "0.75rem", marginBottom: "0.3rem" }}>
            Ritual: {game.selRitual.name}
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.4rem" }}>
          {Object.entries(prev).filter(([, v]) => v > 0).map(([k, v]) => (
            <span key={k} style={{
              background: `${theme.gold}08`, border: `1px solid ${theme.goldDim}30`,
              borderRadius: "4px", padding: "0.15rem 0.5rem", fontSize: "0.7rem", color: theme.goldDim,
            }}>
              {k} {v}
            </span>
          ))}
        </div>
        <div style={{ fontSize: "0.8rem", color: theme.textDim }}>
          ❤️ <span style={{ color: theme.red }}>HP: {calcMaxHp(prev.defensa || 0, 1)}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={goBack} style={btnB}
          onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.color = theme.gold; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.goldDim; }}
        >← Volver</button>
        <button
          disabled={!game.charName.trim()}
          onClick={() => {
            if (!game.charName.trim()) return;
            game.confirmChar();
          }}
          style={btnP(!!game.charName.trim())}
          onMouseEnter={btnPHover}
          onMouseLeave={btnPLeave}
        >
          ¡Comenzar Aventura!
        </button>
      </div>
    </div>
  );
}
