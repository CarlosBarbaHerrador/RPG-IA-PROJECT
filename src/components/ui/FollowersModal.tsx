import type { GameState } from "../../hooks/useGameState";

function getHpColor(hp: number, maxHp: number): string {
  const pct = hp / maxHp * 100;
  return pct > 60 ? "#40c060" : pct > 30 ? "#c0a020" : "#c04040";
}

interface Props {
  game: GameState;
  onClose: () => void;
}

export function FollowersModal({ game, onClose }: Props) {
  if (game.followers.length === 0) {
    return (
      <div style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
        zIndex: 100, overflowY: "auto", padding: "0.8rem"
      }}>
        <div style={{
          maxWidth: "500px", margin: "0 auto", background: "#110d06",
          border: "2px solid #2a4a3a", borderRadius: "10px", padding: "1.2rem", textAlign: "center"
        }}>
          <div style={{ color: "#60d0a0", fontSize: "1.5rem", marginBottom: "0.5rem" }}>👥</div>
          <div style={{ color: "#9a8060", fontSize: "0.85rem", marginBottom: "0.7rem" }}>
            No tienes compañeros. Convence a NPCs para que se unan a ti.
          </div>
          <button onClick={onClose} style={{
            background: "#1a3a2a", color: "#60d0a0", border: "none",
            padding: "0.3rem 0.8rem", borderRadius: "6px", cursor: "pointer"
          }}>Cerrar</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
      zIndex: 100, overflowY: "auto", padding: "0.8rem"
    }}>
      <div style={{
        maxWidth: "600px", margin: "0 auto", background: "#110d06",
        border: "2px solid #2a4a3a", borderRadius: "10px", padding: "1.2rem"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: "#60d0a0", margin: 0, fontSize: "1.1rem" }}>
            👥 Compañeros ({game.followers.length})
          </h2>
          <button onClick={onClose} style={{
            background: "#1a3a2a", color: "#60d0a0", border: "none",
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer"
          }}>✕</button>
        </div>

        {game.followers.map((f, i) => (
          <div key={i} style={{
            background: "#082018", border: "1px solid #2a4a3a", borderRadius: "8px",
            padding: "0.6rem 0.8rem", marginBottom: "0.5rem"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
              <span style={{ color: "#80e0b0", fontWeight: "bold", fontSize: "0.95rem" }}>{f.name}</span>
              <span style={{
                background: "#1a3a2a", color: "#60c090", borderRadius: "4px",
                padding: "0.15rem 0.5rem", fontSize: "0.73rem"
              }}>
                {f.className} · Nv.{f.level}
              </span>
            </div>

            {f.race && (
              <div style={{ color: "#609080", fontSize: "0.72rem", marginBottom: "0.2rem" }}>{f.race}</div>
            )}

            <div style={{ color: "#80a090", fontSize: "0.78rem", lineHeight: "1.5" }}>{f.desc}</div>

            {/* HP bar */}
            {f.hp != null && f.maxHp != null && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginTop: "0.35rem" }}>
                <div style={{ width: "80px", height: "6px", background: "#1a0a0a", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{
                    width: `${Math.max(0, f.hp / f.maxHp * 100)}%`,
                    height: "100%", background: getHpColor(f.hp, f.maxHp),
                    transition: "width 0.3s"
                  }} />
                </div>
                <span style={{ fontSize: "0.7rem", color: getHpColor(f.hp, f.maxHp) }}>
                  ❤️ {f.hp}/{f.maxHp}
                </span>
              </div>
            )}

            {/* Abilities */}
            {f.abilities && f.abilities.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginTop: "0.3rem" }}>
                {f.abilities.map((a, j) => (
                  <span key={j} style={{
                    background: "#103020", color: "#60c090", borderRadius: "4px",
                    padding: "0.1rem 0.35rem", fontSize: "0.65rem"
                  }}>
                    {a}
                  </span>
                ))}
              </div>
            )}

            {/* Stats */}
            {f.stats && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.15rem", marginTop: "0.3rem" }}>
                {f.stats.split("|").map((s, j) => {
                  const m = s.trim().match(/^(\w+)\s*:\s*(\d+)/);
                  if (!m) return null;
                  return (
                    <span key={j} style={{
                      background: "#1a1020", color: "#b080d0", borderRadius: "3px",
                      padding: "0.05rem 0.3rem", fontSize: "0.62rem"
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
