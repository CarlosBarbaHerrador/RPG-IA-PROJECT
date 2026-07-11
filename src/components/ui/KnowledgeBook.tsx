import { useState } from "react";
import { CLASSES } from "../../data/classes";
import { SPELLS, MAGIC_SCHOOLS } from "../../data/spells";
import { theme, modalOverlay } from "../../styles";

type Tab = "classes" | "spells";

const tabBtn = (active: boolean): React.CSSProperties => ({
  background: active ? `linear-gradient(180deg, ${theme.bgCardHover}, ${theme.bgCard})` : theme.bg,
  color: active ? theme.gold : theme.textDim,
  border: active ? `1px solid ${theme.gold}60` : `1px solid ${theme.border}`,
  padding: "0.5rem 1.4rem", fontSize: "0.82rem", cursor: "pointer",
  borderRadius: "8px 8px 0 0", fontFamily: theme.font,
  transition: "all 0.2s",
  boxShadow: active ? `0 -2px 12px ${theme.gold}08` : "none",
});

interface Props {
  onClose: () => void;
}

export function KnowledgeBook({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>("classes");
  const [expandedClass, setExpandedClass] = useState<string | null>(null);
  const [expandedSchool, setExpandedSchool] = useState<string | null>(null);

  const sectionBox: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.bg}, ${theme.bgCard})`,
    borderRadius: "6px", padding: "0.35rem 0.55rem",
    border: `1px solid ${theme.border}`,
  };

  return (
    <div style={modalOverlay}>
      <div style={{
        maxWidth: "750px", margin: "2rem auto",
        background: `linear-gradient(160deg, #1a0c28, #0e0816)`,
        border: `1px solid ${theme.borderLight}`,
        borderRadius: "16px", padding: "1.2rem",
        boxShadow: `0 0 80px ${theme.purpleDim}12, 0 8px 32px rgba(0,0,0,0.4)`,
        animation: "slideUp 0.35s ease",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0" }}>
          <h2 style={{ color: theme.gold, margin: 0, fontSize: "1.2rem", textShadow: `0 0 20px ${theme.gold}20` }}>
            📖 Biblioteca
          </h2>
          <button onClick={onClose} style={{
            background: theme.bgCardHover, color: theme.text, border: `1px solid ${theme.borderLight}`,
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer",
            transition: "all 0.2s", fontSize: "0.85rem",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = theme.red + "20"; e.currentTarget.style.color = theme.red; }}
            onMouseLeave={e => { e.currentTarget.style.background = theme.bgCardHover; e.currentTarget.style.color = theme.text; }}
          >✕</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "0.2rem", marginTop: "0.8rem" }}>
          <button onClick={() => { setTab("classes"); setExpandedClass(null); }} style={tabBtn(tab === "classes")}>
            🗂️ Clases
          </button>
          <button onClick={() => { setTab("spells"); setExpandedSchool(null); }} style={tabBtn(tab === "spells")}>
            ✨ Hechizos
          </button>
        </div>

        {/* Classes tab */}
        {tab === "classes" && (
          <div style={{ marginTop: "0.6rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
            {CLASSES.map(cls => {
              const isOpen = expandedClass === cls.name;
              return (
                <div key={cls.name} style={{
                  border: `1px solid ${isOpen ? theme.gold + "60" : theme.border}`,
                  borderRadius: "8px", overflow: "hidden",
                  transition: "all 0.2s",
                }}>
                  <div onClick={() => setExpandedClass(isOpen ? null : cls.name)} style={{
                    background: isOpen ? `linear-gradient(135deg, ${theme.bgCard}, ${theme.bg})` : theme.bg,
                    padding: "0.6rem 0.8rem", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "0.5rem",
                  }}>
                    <span style={{ fontSize: "1.2rem" }}>{cls.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: theme.gold, fontWeight: "bold", fontSize: "0.85rem" }}>{cls.name}</div>
                      <div style={{ color: theme.textDim, fontSize: "0.68rem" }}>{cls.desc}</div>
                    </div>
                    <span style={{ color: theme.textDim + "80", fontSize: "0.8rem" }}>{cls.abilities.length} hab.</span>
                    <span style={{ color: theme.textDim, transform: isOpen ? "rotate(90deg)" : "", transition: "0.2s" }}>▶</span>
                  </div>
                  {isOpen && (
                    <div style={{ padding: "0.4rem 0.8rem 0.8rem", background: theme.bg }}>
                      <div style={{ fontSize: "0.7rem", color: theme.green, marginBottom: "0.4rem" }}>
                        <strong>Stats base:</strong> {Object.entries(cls.baseStats).map(([k, v]) => `+${v} ${k}`).join(" · ")}
                        {" | "}<strong>Primario:</strong> {cls.primaryStats.join(", ")}
                        {" | "}<strong>Secundario:</strong> {cls.secondaryStats.join(", ")}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                        {cls.abilities.filter(a => a.type !== "especial").map(a => (
                          <div key={a.name} style={sectionBox}>
                            <span style={{
                              fontSize: "0.6rem",
                              background: a.type === "activa" ? `${theme.purpleDim}30` : `${theme.green}20`,
                              color: a.type === "activa" ? theme.purple : theme.green,
                              borderRadius: "3px", padding: "0.05rem 0.3rem", marginRight: "0.3rem",
                              fontWeight: "bold", letterSpacing: "0.3px",
                            }}>
                              {a.type.toUpperCase()}
                            </span>
                            <span style={{ color: theme.text, fontWeight: "bold", fontSize: "0.72rem" }}>{a.name}</span>
                            <span style={{ color: theme.textDim, fontSize: "0.62rem", marginLeft: "0.3rem" }}>(niv.{a.lvl})</span>
                            <div style={{ color: theme.textDim, fontSize: "0.68rem", marginTop: "0.05rem" }}>{a.desc}</div>
                          </div>
                        ))}
                      </div>
                      {cls.evolutions.length > 0 && (
                        <div style={{ marginTop: "0.4rem" }}>
                          <div style={{ color: theme.gold, fontSize: "0.7rem", fontWeight: "bold", marginBottom: "0.2rem" }}>Evoluciones:</div>
                          {cls.evolutions.map(e => (
                            <div key={e.name} style={{ color: theme.purple, fontSize: "0.68rem", padding: "0.1rem 0" }}>
                              <strong>{e.name}</strong>: {e.desc}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Spells tab */}
        {tab === "spells" && (
          <div style={{ marginTop: "0.6rem" }}>
            <div style={{ color: theme.textDim, fontSize: "0.72rem", marginBottom: "0.5rem" }}>
              {MAGIC_SCHOOLS.length} escuelas de magia · {Object.values(SPELLS).reduce((acc, lvls) => acc + Object.values(lvls).reduce((a, s) => a + s.length, 0), 0)} hechizos
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {MAGIC_SCHOOLS.map(school => {
                const isOpen = expandedSchool === school;
                const levels = SPELLS[school] || {};
                const total = Object.values(levels).reduce((a, s) => a + s.length, 0);
                return (
                  <div key={school} style={{
                    border: `1px solid ${isOpen ? theme.blue + "60" : theme.border}`,
                    borderRadius: "8px", overflow: "hidden",
                  }}>
                    <div onClick={() => setExpandedSchool(isOpen ? null : school)} style={{
                      background: isOpen ? `linear-gradient(135deg, ${theme.bgCard}, ${theme.bg})` : theme.bg,
                      padding: "0.5rem 0.8rem", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "0.5rem",
                    }}>
                      <span style={{ color: theme.blue, fontWeight: "bold", fontSize: "0.85rem", flex: 1 }}>{school}</span>
                      <span style={{ color: theme.textDim, fontSize: "0.7rem" }}>{total} hechizos</span>
                      <span style={{ color: theme.textDim, transform: isOpen ? "rotate(90deg)" : "", transition: "0.2s" }}>▶</span>
                    </div>
                    {isOpen && (
                      <div style={{ padding: "0.4rem 0.8rem 0.8rem", background: theme.bg }}>
                        {Object.entries(levels)
                          .sort(([a], [b]) => Number(a) - Number(b))
                          .map(([lvl, spells]) => (
                            <div key={lvl} style={{ marginBottom: "0.4rem" }}>
                              <div style={{ color: theme.blue, fontSize: "0.7rem", fontWeight: "bold", marginBottom: "0.15rem" }}>
                                {Number(lvl) === 0 ? "Trucos" : `Nivel ${lvl}`}
                              </div>
                              {spells.map((s, i) => {
                                const [name, ...rest] = s.split(" — ");
                                return (
                                  <div key={i} style={sectionBox}>
                                    <span style={{ color: theme.text, fontWeight: "bold", fontSize: "0.7rem" }}>{name}</span>
                                    {rest.length > 0 && (
                                      <span style={{ color: theme.textDim, fontSize: "0.66rem" }}> — {rest.join(" — ")}</span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
