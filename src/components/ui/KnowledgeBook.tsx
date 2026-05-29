import { useState } from "react";
import { CLASSES } from "../../data/classes";
import { SPELLS, MAGIC_SCHOOLS } from "../../data/spells";

type Tab = "classes" | "spells";

const tabBtn = (active: boolean) => ({
  background: active ? "#3a2a1a" : "#0e0a05",
  color: active ? "#f0c060" : "#9a8060",
  border: active ? "1px solid #f0c060" : "1px solid #3a2a1a",
  padding: "0.5rem 1.2rem", fontSize: "0.82rem", cursor: "pointer",
  borderRadius: "6px 6px 0 0", fontFamily: "Georgia,serif" as const
});

interface Props {
  onClose: () => void;
}

export function KnowledgeBook({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>("classes");
  const [expandedClass, setExpandedClass] = useState<string | null>(null);
  const [expandedSchool, setExpandedSchool] = useState<string | null>(null);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
      zIndex: 100, overflowY: "auto", padding: "0.8rem"
    }}>
      <div style={{
        maxWidth: "750px", margin: "0 auto", background: "#110d06",
        border: "2px solid #5a3a1a", borderRadius: "10px", padding: "1.2rem"
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0" }}>
          <h2 style={{ color: "#f0c060", margin: 0, fontSize: "1.1rem" }}>📖 Biblioteca</h2>
          <button onClick={onClose} style={{
            background: "#3a1a0a", color: "#e8d5a3", border: "none",
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer"
          }}>✕</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "0.2rem", marginTop: "0.6rem" }}>
          <button onClick={() => { setTab("classes"); setExpandedClass(null); }} style={tabBtn(tab === "classes")}>
            🗂️ Clases
          </button>
          <button onClick={() => { setTab("spells"); setExpandedSchool(null); }} style={tabBtn(tab === "spells")}>
            ✨ Hechizos
          </button>
        </div>

        {/* Classes tab */}
        {tab === "classes" && (
          <div style={{ marginTop: "0.6rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            {CLASSES.map(cls => {
              const isOpen = expandedClass === cls.name;
              return (
                <div key={cls.name} style={{
                  border: `1px solid ${isOpen ? "#f0c060" : "#3a2a1a"}`,
                  borderRadius: "6px", overflow: "hidden"
                }}>
                  <div onClick={() => setExpandedClass(isOpen ? null : cls.name)} style={{
                    background: isOpen ? "#1a1208" : "#0e0a05",
                    padding: "0.6rem 0.8rem", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "0.5rem"
                  }}>
                    <span style={{ fontSize: "1.2rem" }}>{cls.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#f0c060", fontWeight: "bold", fontSize: "0.85rem" }}>{cls.name}</div>
                      <div style={{ color: "#9a8060", fontSize: "0.68rem" }}>{cls.desc}</div>
                    </div>
                    <span style={{ color: "#6a5040", fontSize: "0.8rem" }}>{cls.abilities.length} hab.</span>
                    <span style={{ color: "#5a4a3a", transform: isOpen ? "rotate(90deg)" : "", transition: "0.2s" }}>▶</span>
                  </div>
                  {isOpen && (
                    <div style={{ padding: "0.4rem 0.8rem 0.8rem", background: "#080508" }}>
                      <div style={{ fontSize: "0.7rem", color: "#70a070", marginBottom: "0.4rem" }}>
                        Stats base: {Object.entries(cls.baseStats).map(([k, v]) => `+${v} ${k}`).join(" · ")}
                        {" | "}Primario: {cls.primaryStats.join(", ")} {" | "}Secundario: {cls.secondaryStats.join(", ")}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                        {cls.abilities.filter(a => a.type !== "especial").map(a => (
                          <div key={a.name} style={{
                            background: "#0e0810", borderRadius: "4px",
                            padding: "0.3rem 0.5rem", border: "1px solid #2a1a30"
                          }}>
                            <span style={{
                              fontSize: "0.6rem", background: a.type === "activa" ? "#2a1060" : "#103020",
                              color: a.type === "activa" ? "#c090ff" : "#60c090",
                              borderRadius: "3px", padding: "0.05rem 0.25rem", marginRight: "0.3rem"
                            }}>
                              {a.type}
                            </span>
                            <span style={{ color: "#b0a090", fontWeight: "bold", fontSize: "0.72rem" }}>{a.name}</span>
                            <span style={{ color: "#6a5070", fontSize: "0.65rem", marginLeft: "0.3rem" }}>(niv.{a.lvl})</span>
                            <div style={{ color: "#8a7a70", fontSize: "0.68rem", marginTop: "0.05rem" }}>{a.desc}</div>
                          </div>
                        ))}
                      </div>
                      {cls.evolutions.length > 0 && (
                        <div style={{ marginTop: "0.4rem" }}>
                          <div style={{ color: "#f0c060", fontSize: "0.7rem", fontWeight: "bold", marginBottom: "0.2rem" }}>Evoluciones:</div>
                          {cls.evolutions.map(e => (
                            <div key={e.name} style={{ color: "#b080d0", fontSize: "0.68rem", padding: "0.1rem 0" }}>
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
            <div style={{ color: "#9a8060", fontSize: "0.72rem", marginBottom: "0.5rem" }}>
              {MAGIC_SCHOOLS.length} escuelas de magia · {Object.values(SPELLS).reduce((acc, lvls) => acc + Object.values(lvls).reduce((a, s) => a + s.length, 0), 0)} hechizos
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {MAGIC_SCHOOLS.map(school => {
                const isOpen = expandedSchool === school;
                const levels = SPELLS[school] || {};
                const total = Object.values(levels).reduce((a, s) => a + s.length, 0);
                return (
                  <div key={school} style={{
                    border: `1px solid ${isOpen ? "#80c0ff" : "#1a3050"}`,
                    borderRadius: "6px", overflow: "hidden"
                  }}>
                    <div onClick={() => setExpandedSchool(isOpen ? null : school)} style={{
                      background: isOpen ? "#0a1520" : "#060e18",
                      padding: "0.5rem 0.8rem", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "0.5rem"
                    }}>
                      <span style={{ color: "#80c0ff", fontWeight: "bold", fontSize: "0.85rem", flex: 1 }}>{school}</span>
                      <span style={{ color: "#6080a0", fontSize: "0.7rem" }}>{total} hechizos</span>
                      <span style={{ color: "#406080", transform: isOpen ? "rotate(90deg)" : "", transition: "0.2s" }}>▶</span>
                    </div>
                    {isOpen && (
                      <div style={{ padding: "0.4rem 0.8rem 0.8rem", background: "#040810" }}>
                        {Object.entries(levels)
                          .sort(([a], [b]) => Number(a) - Number(b))
                          .map(([lvl, spells]) => (
                            <div key={lvl} style={{ marginBottom: "0.4rem" }}>
                              <div style={{ color: "#80c0ff", fontSize: "0.7rem", fontWeight: "bold", marginBottom: "0.15rem" }}>
                                {Number(lvl) === 0 ? "Trucos" : `Nivel ${lvl}`}
                              </div>
                              {spells.map((s, i) => {
                                const [name, ...rest] = s.split(" — ");
                                return (
                                  <div key={i} style={{
                                    background: "#081018", borderRadius: "4px",
                                    padding: "0.25rem 0.5rem", marginBottom: "0.15rem",
                                    border: "1px solid #102030"
                                  }}>
                                    <span style={{ color: "#a0c0e0", fontWeight: "bold", fontSize: "0.7rem" }}>{name}</span>
                                    {rest.length > 0 && (
                                      <span style={{ color: "#6080a0", fontSize: "0.66rem" }}> — {rest.join(" — ")}</span>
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
