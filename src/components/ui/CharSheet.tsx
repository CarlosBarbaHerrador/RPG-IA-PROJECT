import type { GameState } from "../../hooks/useGameState";
import { theme, modalOverlay, modalContent } from "../../styles";

function AbilityBlock({ a }: { a: { lvl: number; name: string; type: string; desc: string } }) {
  const isActive = a.type === "activa";
  return (
    <div style={{
      marginBottom: "0.35rem", padding: "0.35rem 0.55rem",
      background: `linear-gradient(135deg, ${theme.bg}, ${theme.bgCard})`,
      borderRadius: "8px", border: `1px solid ${theme.border}`,
    }}>
      <span style={{
        fontSize: "0.65rem",
        background: isActive ? `${theme.purpleDim}30` : `${theme.green}20`,
        color: isActive ? theme.purple : theme.green,
        borderRadius: "4px", padding: "0.1rem 0.35rem", marginRight: "0.35rem",
        fontWeight: "bold", letterSpacing: "0.3px",
      }}>
        {a.type.toUpperCase()}
      </span>
      <span style={{ color: theme.text, fontWeight: "bold", fontSize: "0.78rem" }}>
        {a.name}
      </span>
      <span style={{ color: theme.textDim, fontSize: "0.62rem", marginLeft: "0.3rem" }}>(niv.{a.lvl})</span>
      <div style={{ color: theme.textDim, fontSize: "0.7rem", marginTop: "0.1rem" }}>{a.desc}</div>
    </div>
  );
}

function getHpColor(hpPct: number): string {
  return hpPct > 60 ? theme.green : hpPct > 30 ? theme.gold : theme.red;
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

  const sectionBox = (borderColor: string): React.CSSProperties => ({
    background: `linear-gradient(135deg, ${theme.bg}, ${theme.bgCard})`,
    borderRadius: "10px", padding: "0.7rem 0.8rem",
    marginBottom: "0.5rem",
    border: `1px solid ${borderColor}`,
  });

  const sectionTitle = (color: string): React.CSSProperties => ({
    color, marginBottom: "0.4rem", fontWeight: "bold",
    fontSize: "0.72rem", letterSpacing: "0.8px",
    textTransform: "uppercase" as const,
  });

  return (
    <div style={modalOverlay}>
      <div style={modalContent}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: theme.gold, margin: 0, fontSize: "1.2rem", textShadow: `0 0 20px ${theme.gold}20` }}>
            📋 Hoja de Personaje
          </h2>
          <button onClick={onClose} style={{
            background: theme.bgCard, color: theme.text, border: `1px solid ${theme.borderLight}`,
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer",
            transition: "all 0.2s", fontSize: "0.85rem",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = theme.red + "20"; e.currentTarget.style.color = theme.red; }}
            onMouseLeave={e => { e.currentTarget.style.background = theme.bgCard; e.currentTarget.style.color = theme.text; }}
          >✕</button>
        </div>

        {/* Identity */}
        <div style={{ ...sectionBox(theme.border), padding: "0.9rem" }}>
          <div style={{ color: theme.gold, fontSize: "1.2rem", fontWeight: "bold", textShadow: `0 0 15px ${theme.gold}20` }}>{game.charName}</div>
          <div style={{ color: theme.textDim, fontSize: "0.85rem" }}>{game.selRace} · {game.isOni ? "Ritualista" : game.selClass}</div>
          {game.isMagic && game.activeSchool && (
            <div style={{ color: theme.blue, fontSize: "0.78rem", marginTop: "0.25rem" }}>🔮 Escuela: {game.activeSchool}</div>
          )}
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.4rem", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: theme.textDim, fontSize: "0.75rem" }}>
              Cls:<span style={{ color: theme.gold, fontWeight: "bold" }}> {game.charLevel}</span>
            </span>
            <span style={{ color: theme.textDim, fontSize: "0.75rem" }}>
              Raza:<span style={{ color: theme.purple, fontWeight: "bold" }}> {game.raceLevel}</span>
            </span>
            {game.guildMember ? (
              <span style={{
                fontWeight: "bold", color: game.rankColor,
                border: `1px solid ${game.rankColor}`, borderRadius: "4px",
                padding: "0.1rem 0.45rem", fontSize: "0.75rem",
              }}>
                {game.advRank}
              </span>
            ) : (
              <span style={{
                color: theme.textDim, fontSize: "0.72rem",
                border: `1px solid ${theme.borderLight}`, borderRadius: "4px",
                padding: "0.1rem 0.45rem",
              }}>
                Sin gremio
            </span>
            )}
          </div>
          <div style={{ marginTop: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ flex: 1, maxWidth: "140px", height: "8px", background: theme.border, borderRadius: "6px", overflow: "hidden" }}>
              <div style={{ width: `${hpPct}%`, height: "100%", background: `linear-gradient(90deg, ${hpC}, ${hpC}80)`, borderRadius: "6px" }} />
            </div>
            <span style={{ color: hpC, fontSize: "0.85rem", fontWeight: "bold" }}>{game.hp}/{game.maxHp} HP</span>
          </div>
        </div>

        {/* Main stats */}
        <div style={sectionBox(theme.goldDim + "40")}>
          <div style={sectionTitle(theme.gold)}>Estadísticas</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {(["fuerza","defensa","agilidad","velocidad","magia"] as const).map(k => {
              const v = game.charStats?.[k] ?? 0;
              if (v === 0 && !game.statDisplay.find(([sk]) => sk === k)) return null;
              return (
                <div key={k} style={{
                  background: `linear-gradient(135deg, ${theme.bgCard}, ${theme.bg})`,
                  border: `1px solid ${theme.goldDim}30`,
                  borderRadius: "6px", padding: "0.35rem 0.6rem",
                  textAlign: "center", minWidth: "60px",
                }}>
                  <div style={{ fontSize: "1rem", color: theme.gold, fontWeight: "bold" }}>{v}</div>
                  <div style={{ fontSize: "0.58rem", color: theme.textDim, letterSpacing: "0.5px", textTransform: "uppercase" }}>{k}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senses */}
        <div style={sectionBox(theme.blue + "30")}>
          <div style={sectionTitle(theme.blue)}>Sentidos</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {(["vista","oido","olfato","tacto","inteligencia"] as const).map(k => {
              const v = game.charStats?.[k] ?? 0;
              if (v === 0 && !game.statDisplay.find(([sk]) => sk === k)) return null;
              return (
                <div key={k} style={{
                  background: `linear-gradient(135deg, #0a1220, ${theme.bg})`,
                  border: `1px solid ${theme.blue}25`,
                  borderRadius: "6px", padding: "0.35rem 0.6rem",
                  textAlign: "center", minWidth: "60px",
                }}>
                  <div style={{ fontSize: "1rem", color: theme.blue, fontWeight: "bold" }}>{v}</div>
                  <div style={{ fontSize: "0.58rem", color: theme.blue + "70", letterSpacing: "0.5px", textTransform: "uppercase" }}>{k}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Racial combat stats */}
        {game.raceData?.racialCombat && (
          <div style={sectionBox(theme.green + "30")}>
            <div style={sectionTitle(theme.green)}>Stats Raciales</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
              {Object.entries(game.raceData.racialCombat).map(([k, v]) => (
                <span key={k} style={{
                  background: `${theme.green}08`, border: `1px solid ${theme.green}30`, borderRadius: "5px",
                  padding: "0.2rem 0.5rem", fontSize: "0.72rem", color: theme.green,
                }}>
                  {k.replace(/_/g, " ")}: <strong style={{ color: theme.greenBright }}>{String(v)}</strong>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Custom description */}
        {game.customDesc && (
          <div style={sectionBox(theme.purpleDim + "50")}>
            <div style={sectionTitle(theme.purple)}>Descripción</div>
            <div style={{ color: "#b0a0d0", fontSize: "0.75rem", lineHeight: "1.6", whiteSpace: "pre-wrap" }}>{game.customDesc}</div>
          </div>
        )}

        {/* Equipment */}
        {(game.customEquip.length > 0 || !game.customEquip.length) && (
          <div style={sectionBox(theme.border)}>
            <div style={sectionTitle(theme.gold)}>Equipo</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
              {(game.customEquip.length > 0 ? game.customEquip : eq).map((e, i) => (
                <span key={i} style={{
                  background: `${theme.gold}08`, border: `1px solid ${theme.goldDim}25`, borderRadius: "5px",
                  padding: "0.18rem 0.5rem", fontSize: "0.73rem", color: theme.goldDim,
                }}>
                  🎒 {e}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Custom abilities */}
        {game.customAbilities.length > 0 && (
          <div style={sectionBox(theme.purpleDim + "50")}>
            <div style={sectionTitle(theme.purple)}>Habilidades Personalizadas</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {game.customAbilities.map((a, i) => (
                <div key={i} style={{
                  ...sectionBox(theme.purpleDim + "40"),
                  padding: "0.3rem 0.55rem", marginBottom: 0,
                }}>
                  <strong style={{ color: theme.text }}>{a.name}</strong>: <span style={{ color: theme.purple }}>{a.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spells */}
        {game.isMagic && (
          <div style={sectionBox(theme.blue + "30")}>
            <div style={sectionTitle(theme.blue)}>
              Hechizos — {game.activeSchool || "Sin escuela"}
            </div>
            {game.knownSpells.length === 0 && (
              <div style={{ color: theme.textDim, fontSize: "0.75rem" }}>Aún no conoces hechizos. Busca grimorios o maestros.</div>
            )}
            {Object.entries(spellsByLevel).map(([lvlKey, spells]) => (
              <div key={lvlKey} style={{ marginBottom: "0.4rem" }}>
                <div style={{ color: theme.blue + "c0", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.2rem" }}>{lvlKey}</div>
                {spells.map((s, i) => (
                  <div key={i} style={{
                    background: `linear-gradient(135deg, #0a1520, ${theme.bg})`,
                    border: `1px solid ${theme.blue}20`, borderRadius: "6px",
                    padding: "0.25rem 0.55rem", marginBottom: "0.15rem",
                    fontSize: "0.73rem", color: theme.blue + "c0",
                  }}>
                    ✨ {s.name}
                    {s.desc && s.desc !== s.name && (
                      <span style={{ color: theme.blue + "70" }}> — {s.desc.split(" — ")[1] || ""}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Ritual */}
        {game.selRitual && game.ritualData && (
          <div style={sectionBox(theme.purpleDim + "50")}>
            <div style={sectionTitle(theme.purple)}>
              Ritual — {game.selRitual.name}
            </div>
            {game.ritualAbilities.filter(a => a.lvl <= game.charLevel).map(a => (
              <AbilityBlock key={a.name} a={a} />
            ))}
          </div>
        )}

        {/* Class abilities */}
        {!game.isOni && game.classData && (
          <div style={sectionBox(theme.border)}>
            <div style={sectionTitle(theme.gold)}>
              Habilidades — {game.selClass}
            </div>
            {game.classData.abilities.filter(a => a.lvl <= game.charLevel).map(a => (
              <AbilityBlock key={a.name} a={a} />
            ))}
          </div>
        )}

        {/* Race traits */}
        {game.raceData && (
          <div style={{ ...sectionBox(theme.purpleDim + "50"), marginBottom: 0 }}>
            <div style={sectionTitle(theme.purple)}>
              Rasgos Raciales — {game.selRace}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {game.raceData.abilities.map(a => (
                <div key={a.name} style={{
                  ...sectionBox(theme.purpleDim + "30"),
                  padding: "0.3rem 0.55rem", marginBottom: 0,
                  border: `1px solid ${theme.purpleDim}30`,
                }}>
                  <strong style={{ color: theme.text }}>{a.name}</strong>: <span style={{ color: theme.purple }}>{a.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
