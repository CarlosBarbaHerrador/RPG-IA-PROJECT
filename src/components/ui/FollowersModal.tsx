import type { GameState } from "../../hooks/useGameState";
import { theme, modalOverlay, modalContent } from "../../styles";

function getHpColor(hp: number, maxHp: number): string {
  const pct = hp / maxHp * 100;
  return pct > 60 ? theme.green : pct > 30 ? theme.gold : theme.red;
}

interface Props {
  game: GameState;
  onClose: () => void;
}

export function FollowersModal({ game, onClose }: Props) {
  if (game.followers.length === 0) {
    return (
      <div style={modalOverlay}>
        <div style={{ ...modalContent, textAlign: "center", border: `1px solid ${theme.green}30` }}>
          <div style={{ color: theme.green, fontSize: "2rem", marginBottom: "0.5rem", animation: "float 3s ease-in-out infinite" }}>👥</div>
          <div style={{ color: theme.textDim, fontSize: "0.85rem", marginBottom: "0.7rem" }}>
            No tienes compañeros. Convence a NPCs para que se unan a ti.
          </div>
          <button onClick={onClose} style={{
            background: `${theme.green}15`, color: theme.green, border: `1px solid ${theme.green}30`,
            padding: "0.35rem 1rem", borderRadius: "8px", cursor: "pointer", fontFamily: theme.font,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = theme.green + "25"; }}
            onMouseLeave={e => { e.currentTarget.style.background = theme.green + "15"; }}
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={modalOverlay}>
      <div style={modalContent}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: theme.green, margin: 0, fontSize: "1.2rem", textShadow: `0 0 15px ${theme.green}15` }}>
            👥 Compañeros ({game.followers.length})
          </h2>
          <button onClick={onClose} style={{
            background: theme.bgCard, color: theme.green, border: `1px solid ${theme.green}30`,
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer",
            transition: "all 0.2s", fontSize: "0.85rem",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = theme.red + "20"; e.currentTarget.style.color = theme.red; }}
            onMouseLeave={e => { e.currentTarget.style.background = theme.bgCard; e.currentTarget.style.color = theme.green; }}
          >✕</button>
        </div>

        {game.followers.map((f, i) => (
          <div key={i} style={{
            background: `linear-gradient(160deg, ${theme.green}05, ${theme.bgCard})`,
            border: `1px solid ${theme.green}25`, borderRadius: "10px",
            padding: "0.6rem 0.8rem", marginBottom: "0.5rem",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
              <span style={{ color: "#80e0b0", fontWeight: "bold", fontSize: "0.95rem" }}>{f.name}</span>
              <span style={{
                background: `${theme.green}15`, color: theme.green, borderRadius: "5px",
                padding: "0.15rem 0.55rem", fontSize: "0.73rem",
              }}>
                {f.className} · Nv.{f.level}
              </span>
            </div>

            {f.race && (
              <div style={{ color: theme.green + "70", fontSize: "0.72rem", marginBottom: "0.2rem" }}>{f.race}</div>
            )}

            <div style={{ color: theme.textDim, fontSize: "0.78rem", lineHeight: "1.5" }}>{f.desc}</div>

            {f.hp != null && f.maxHp != null && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.35rem" }}>
                <div style={{ width: "100px", height: "6px", background: theme.bg, borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{
                    width: `${Math.max(0, f.hp / f.maxHp * 100)}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${getHpColor(f.hp, f.maxHp)}, ${getHpColor(f.hp, f.maxHp)}80)`,
                    transition: "width 0.3s",
                  }} />
                </div>
                <span style={{ fontSize: "0.7rem", color: getHpColor(f.hp, f.maxHp) }}>
                  ❤️ {f.hp}/{f.maxHp}
                </span>
              </div>
            )}

            {f.abilities && f.abilities.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginTop: "0.3rem" }}>
                {f.abilities.map((a, j) => (
                  <span key={j} style={{
                    background: `${theme.green}10`, color: theme.green, borderRadius: "4px",
                    padding: "0.1rem 0.4rem", fontSize: "0.65rem",
                  }}>
                    {a}
                  </span>
                ))}
              </div>
            )}

            {f.stats && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.2rem", marginTop: "0.3rem" }}>
                {f.stats.split("|").map((s, j) => {
                  const m = s.trim().match(/^(\w+)\s*:\s*(\d+)/);
                  if (!m) return null;
                  return (
                    <span key={j} style={{
                      background: `${theme.purpleDim}12`, color: theme.purple, borderRadius: "3px",
                      padding: "0.05rem 0.35rem", fontSize: "0.62rem",
                    }}>
                      {m[1]}: <strong>{m[2]}</strong>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
