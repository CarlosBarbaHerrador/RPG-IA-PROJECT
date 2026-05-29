import type { GameState } from "../../hooks/useGameState";

function AbilityBlock({ a }: { a: { lvl: number; name: string; type: string; desc: string } }) {
  return (
    <div style={{
      marginBottom: "0.35rem", padding: "0.3rem 0.5rem",
      background: "#1a1208", borderRadius: "5px", border: "1px solid #3a2a1a"
    }}>
      <span style={{
        fontSize: "0.66rem", background: a.type === "activa" ? "#2a1060" : "#103020",
        color: a.type === "activa" ? "#c090ff" : "#60c090",
        borderRadius: "3px", padding: "0.1rem 0.3rem", marginRight: "0.35rem"
      }}>
        {a.type}
      </span>
      <span style={{ color: "#e8d5a3", fontWeight: "bold", fontSize: "0.78rem" }}>
        {a.name}
      </span>
      <div style={{ color: "#9a8060", fontSize: "0.7rem", marginTop: "0.1rem" }}>{a.desc}</div>
    </div>
  );
}

function getHpColor(hpPct: number): string {
  return hpPct > 60 ? "#40c060" : hpPct > 30 ? "#c0a020" : "#c04040";
}

interface Props {
  game: GameState;
  onClose: () => void;
}

export function CharSheet({ game, onClose }: Props) {
  const eq = game.classData?.equipment || ["Ropa básica", "20 monedas de oro"];
  const hpPct = Math.max(0, (game.hp || 0) / (game.maxHp || 1) * 100);
  const hpC = getHpColor(hpPct);

  const spellsByLevel: Record<string, typeof game.knownSpells> = {};
  game.knownSpells.forEach(s => {
    const k = s.level === 0 ? "Trucos" : `Nivel ${s.level}`;
    if (!spellsByLevel[k]) spellsByLevel[k] = [];
    spellsByLevel[k].push(s);
  });

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
      zIndex: 100, overflowY: "auto", padding: "0.8rem"
    }}>
      <div style={{
        maxWidth: "700px", margin: "0 auto", background: "#110d06",
        border: "2px solid #5a3a1a", borderRadius: "10px", padding: "1.2rem"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: "#f0c060", margin: 0, fontSize: "1.1rem" }}>📋 Hoja de Personaje</h2>
          <button onClick={onClose} style={{
            background: "#3a1a0a", color: "#e8d5a3", border: "none",
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer"
          }}>✕</button>
        </div>

        {/* Identity */}
        <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.8rem", marginBottom: "0.6rem", border: "1px solid #3a2a1a" }}>
          <div style={{ color: "#f0c060", fontSize: "1.1rem", fontWeight: "bold" }}>{game.charName}</div>
          <div style={{ color: "#b8a070", fontSize: "0.85rem" }}>{game.selRace} · {game.isOni ? "Ritualista" : game.selClass}</div>
          {game.isMagic && game.activeSchool && (
            <div style={{ color: "#80c0ff", fontSize: "0.78rem", marginTop: "0.2rem" }}>🔮 Escuela: {game.activeSchool}</div>
          )}
          <div style={{ display: "flex", gap: "0.7rem", marginTop: "0.4rem", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: "#9a8060", fontSize: "0.75rem" }}>
              Cls:<span style={{ color: "#f0c060" }}> {game.charLevel}</span>
            </span>
            <span style={{ color: "#9a8060", fontSize: "0.75rem" }}>
              Raza:<span style={{ color: "#c090ff" }}> {game.raceLevel}</span>
            </span>
            {game.guildMember ? (
              <span style={{
                fontWeight: "bold", color: game.rankColor,
                border: `1px solid ${game.rankColor}`, borderRadius: "4px",
                padding: "0.1rem 0.4rem", fontSize: "0.78rem"
              }}>
                Gremio: {game.advRank}
              </span>
            ) : (
              <span style={{
                color: "#6a6050", fontSize: "0.72rem",
                border: "1px solid #4a3a2a", borderRadius: "4px",
                padding: "0.1rem 0.4rem"
              }}>
                Sin inscribir al Gremio
              </span>
            )}
          </div>
          <div style={{ marginTop: "0.4rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ width: "100px", height: "8px", background: "#2a1a0a", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{ width: `${hpPct}%`, height: "100%", background: hpC }} />
            </div>
            <span style={{ color: hpC, fontSize: "0.8rem" }}>{game.hp}/{game.maxHp} HP</span>
          </div>
        </div>

        {/* Stats */}
        {/* Main stats */}
        <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.4rem", border: "1px solid #3a2a1a" }}>
          <div style={{ color: "#f0c060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>ESTADÍSTICAS</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
            {(["fuerza","defensa","agilidad","velocidad","magia"] as const).map(k => {
              const v = game.charStats?.[k] ?? 0;
              if (v === 0 && !game.statDisplay.find(([sk]) => sk === k)) return null;
              return (
                <div key={k} style={{
                  background: "#1a1208", border: "1px solid #5a3a1a",
                  borderRadius: "4px", padding: "0.3rem 0.5rem", textAlign: "center", minWidth: "60px"
                }}>
                  <div style={{ fontSize: "0.95rem", color: "#f0c060", fontWeight: "bold" }}>{v}</div>
                  <div style={{ fontSize: "0.6rem", color: "#9a8060" }}>{k}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senses */}
        <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #2a3a4a" }}>
          <div style={{ color: "#80a0f0", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>SENTIDOS</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
            {(["vista","oido","olfato","tacto","inteligencia"] as const).map(k => {
              const v = game.charStats?.[k] ?? 0;
              if (v === 0 && !game.statDisplay.find(([sk]) => sk === k)) return null;
              return (
                <div key={k} style={{
                  background: "#0a1220", border: "1px solid #2a3a5a",
                  borderRadius: "4px", padding: "0.3rem 0.5rem", textAlign: "center", minWidth: "60px"
                }}>
                  <div style={{ fontSize: "0.95rem", color: "#80a0f0", fontWeight: "bold" }}>{v}</div>
                  <div style={{ fontSize: "0.6rem", color: "#6070a0" }}>{k}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Racial stats */}
        {game.raceData?.racialCombat && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #2a4a1a" }}>
            <div style={{ color: "#80d060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>STATS RACIALES</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
              {Object.entries(game.raceData.racialCombat).map(([k, v]) => (
                <span key={k} style={{
                  background: "#0a1a08", border: "1px solid #2a4a1a", borderRadius: "4px",
                  padding: "0.2rem 0.45rem", fontSize: "0.72rem", color: "#90d070"
                }}>
                  {k.replace(/_/g, " ")}: <strong>{String(v)}</strong>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Custom description */}
        {game.customDesc && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a1050" }}>
            <div style={{ color: "#c090ff", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>DESCRIPCIÓN</div>
            <div style={{ color: "#b0a0d0", fontSize: "0.75rem", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>{game.customDesc}</div>
          </div>
        )}

        {/* Custom equipment */}
        {game.customEquip.length > 0 && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a2a1a" }}>
            <div style={{ color: "#f0c060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>EQUIPO</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
              {game.customEquip.map((e, i) => (
                <span key={i} style={{
                  background: "#1a1208", border: "1px solid #3a2a1a", borderRadius: "4px",
                  padding: "0.18rem 0.45rem", fontSize: "0.73rem", color: "#c8a060"
                }}>
                  🎒 {e}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Custom abilities */}
        {game.customAbilities.length > 0 && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a1050" }}>
            <div style={{ color: "#c090ff", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>HABILIDADES PERSONALIZADAS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {game.customAbilities.map((a, i) => (
                <div key={i} style={{
                  background: "#1a0820", borderRadius: "5px", padding: "0.3rem 0.5rem",
                  border: "1px solid #3a1050", fontSize: "0.75rem", color: "#b080d0"
                }}>
                  <strong>{a.name}</strong>: {a.desc}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Equipment (default for non-custom chars) */}
        {!game.customEquip.length && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a2a1a" }}>
            <div style={{ color: "#f0c060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>EQUIPO</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
              {eq.map((e, i) => (
                <span key={i} style={{
                  background: "#1a1208", border: "1px solid #3a2a1a", borderRadius: "4px",
                  padding: "0.18rem 0.45rem", fontSize: "0.73rem", color: "#c8a060"
                }}>
                  🎒 {e}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Spells */}
        {game.isMagic && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #1a3050" }}>
            <div style={{ color: "#80c0ff", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>
              HECHIZOS — {game.activeSchool || "Sin escuela"}
            </div>
            {game.knownSpells.length === 0 && (
              <div style={{ color: "#6a7080", fontSize: "0.75rem" }}>Aún no conoces hechizos. Busca grimorios o maestros.</div>
            )}
            {Object.entries(spellsByLevel).map(([lvlKey, spells]) => (
              <div key={lvlKey} style={{ marginBottom: "0.4rem" }}>
                <div style={{ color: "#60a0e0", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.2rem" }}>{lvlKey}</div>
                {spells.map((s, i) => (
                  <div key={i} style={{
                    background: "#0a1520", border: "1px solid #1a3050", borderRadius: "4px",
                    padding: "0.25rem 0.5rem", marginBottom: "0.2rem", fontSize: "0.73rem", color: "#a0c0e0"
                  }}>
                    ✨ {s.name}
                    {s.desc && s.desc !== s.name && (
                      <span style={{ color: "#6080a0" }}> — {s.desc.split(" — ")[1] || ""}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Ritual */}
        {game.selRitual && game.ritualData && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a1050" }}>
            <div style={{ color: "#c090ff", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>
              RITUAL — {game.selRitual.name}
            </div>
            {game.ritualAbilities.filter(a => a.lvl <= game.charLevel).map(a => (
              <AbilityBlock key={a.name} a={a} />
            ))}
          </div>
        )}

        {/* Class abilities */}
        {!game.isOni && game.classData && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", marginBottom: "0.6rem", border: "1px solid #3a2a1a" }}>
            <div style={{ color: "#f0c060", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>
              HABILIDADES — {game.selClass}
            </div>
            {game.classData.abilities.filter(a => a.lvl <= game.charLevel).map(a => (
              <AbilityBlock key={a.name} a={a} />
            ))}
          </div>
        )}

        {/* Race buffs (static, no progression) */}
        {game.raceData && (
          <div style={{ background: "#0e0a05", borderRadius: "8px", padding: "0.7rem", border: "1px solid #3a2a1a" }}>
            <div style={{ color: "#c090ff", marginBottom: "0.4rem", fontWeight: "bold", fontSize: "0.78rem" }}>
              RASGOS RACIALES — {game.selRace}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {game.raceData.abilities.map(a => (
                <div key={a.name} style={{
                  background: "#1a0820", borderRadius: "5px", padding: "0.3rem 0.5rem",
                  border: "1px solid #3a1050", fontSize: "0.75rem", color: "#b080d0"
                }}>
                  <strong>{a.name}</strong>: {a.desc}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
