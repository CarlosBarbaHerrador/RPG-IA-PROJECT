import { useState } from "react";

interface GuildInfo {
  emoji: string;
  name: string;
  desc: string;
  ranks: string;
}

interface NationInfo {
  emoji: string;
  name: string;
  desc: string;
  guilds?: GuildInfo[];
}

const NATIONS_DATA: NationInfo[] = [
  {
    emoji: "🏙️", name: "Vertonia",
    desc: "Escasea la madera pero sobran los minerales. Es una ciudad enorme con múltiples distritos: el bullicioso Mercado Mayorista, el peligroso Barrio Minero (asentado sobre las cuevas de óxido), el solemne Distrito de los Gremios, la imponente Ciudadela Real y los tranquilos barrios residenciales. Hay tabernas, forjas, bibliotecas, templos y mercados negros. Admite todas las razas. Su rey es Javier I.",
    guilds: [
      { emoji: "⚔️", name: "Gremio de Aventureros", desc: "El gremio más prestigioso. Sus miembros cazan monstruos, exploran mazmorras y aceptan misiones de todo tipo. Cuanto más peligrosa la misión, mayor el rango.", ranks: "F → E → D → C → B → A → S → SS → SSS" },
      { emoji: "💰", name: "Gremio de Comerciantes", desc: "Controlan las rutas comerciales, las inversiones y los precios del mercado. No luchan con espadas sino con monedas y contactos. Son expertos en sobornos y negociaciones.", ranks: "Bronce → Plata → Oro → Platino → Mithril" },
      { emoji: "⛏️", name: "Gremio de Mineros", desc: "Dueños de las minas y las forjas. Extraen minerales, gemas y metales preciosos. Sus mejores forjadores crean armas y armaduras legendarias.", ranks: "Pico → Excavador → Ingeniero → Maestro → Señor de la Mina" },
    ]
  },
  {
    emoji: "👹", name: "País de los Onis",
    desc: "Los Onis son humanoides con cuernos: 1 cuerno = plebe, 2 = noble, 3 = realeza. Usan rituales y zanpakutō en lugar de magia convencional. Su rey es Aure (3 cuernos), el más poderoso de todos."
  },
  {
    emoji: "⚒️", name: "Masenvour",
    desc: "La fortaleza montañosa de los enanos. Maestros de las runas y la forja. Su líder es Nour. Tiene tres países vasallos: Barak-Varr, Kaer-Alethi y Kaer-Morhen. Rechazan la magia pero veneran las runas."
  },
  {
    emoji: "🦎", name: "The Final Defenders",
    desc: "Los hombres lagarto tienen cuatro castas: los Saurios (guerreros escamosos), los Slann (sapos sabios que canalizan magia primordial), los Eslizones (lagartos ágiles que usan distancia y veneno) y los Kroxigores (cocodrilos titánicos de fuerza bruta). Su caudillo es Kracklos."
  },
  {
    emoji: "🌲", name: "Athel-Lorem",
    desc: "El bosque sagrado de los elfos. Un reino de árboles milenarios y arquitectura natural. Están liderados por su dios encarnado Puselion, dios de los dragones, los fénix, el fuego azul y la guerra."
  },
  {
    emoji: "🔮", name: "Los Mender",
    desc: "Una organización misteriosa que protege el equilibrio del mundo. Tienen agentes en todas las naciones. Su líder es Luis, considerado el mejor oráculo de Aethoria. Nadie sabe exactamente dónde está su base."
  },
  {
    emoji: "⚔️", name: "Imperio de Aldor",
    desc: "El imperio humano más poderoso y peligroso. Extremadamente racista: no admiten razas no humanas en su territorio. Su ejército es temido en todo el continente. Fronteras cerradas, política agresiva."
  },
];

const btnBack = {
  background: "#2a1a0a", color: "#b8a070", border: "1px solid #5a3a1a",
  padding: "0.5rem 1.2rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem", fontFamily: "Georgia,serif" as const
};

interface Props {
  onClose: () => void;
}

export function NationsModal({ onClose }: Props) {
  const [selectedNation, setSelectedNation] = useState<NationInfo | null>(null);
  const [selectedGuild, setSelectedGuild] = useState<GuildInfo | null>(null);

  const handleBack = () => {
    if (selectedGuild) { setSelectedGuild(null); return; }
    if (selectedNation) { setSelectedNation(null); return; }
    onClose();
  };

  const isVertonia = selectedNation?.name === "Vertonia";

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
      zIndex: 100, overflowY: "auto", padding: "0.8rem"
    }}>
      <div style={{
        maxWidth: "600px", margin: "0 auto", background: "#110d06",
        border: "2px solid #5a3a1a", borderRadius: "10px", padding: "1.2rem"
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: "#f0c060", margin: 0, fontSize: "1.1rem" }}>
            {selectedGuild ? selectedGuild.name : selectedNation ? selectedNation.name : "🗺️ Mapa de Aethoria"}
          </h2>
          <button onClick={onClose} style={{
            background: "#3a1a0a", color: "#e8d5a3", border: "none",
            padding: "0.3rem 0.7rem", borderRadius: "6px", cursor: "pointer"
          }}>✕</button>
        </div>

        {/* Guild detail view */}
        {selectedGuild ? (
          <div>
            <div style={{
              background: "linear-gradient(135deg, #0e0a05, #1a1208)",
              border: "1px solid #f0c060", borderRadius: "8px", padding: "1rem"
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.4rem" }}>{selectedGuild.emoji}</div>
              <div style={{ color: "#f0c060", fontSize: "1.1rem", fontWeight: "bold", marginBottom: "0.3rem" }}>
                {selectedGuild.name}
              </div>
              <div style={{ color: "#b8a070", fontSize: "0.85rem", lineHeight: "1.7", marginBottom: "0.6rem" }}>
                {selectedGuild.desc}
              </div>
              <div style={{
                background: "#0a0e08", border: "1px solid #3a5a1a",
                borderRadius: "6px", padding: "0.5rem 0.7rem"
              }}>
                <span style={{ color: "#80d060", fontSize: "0.72rem", fontWeight: "bold" }}>Rangos: </span>
                <span style={{ color: "#a0c080", fontSize: "0.82rem" }}>{selectedGuild.ranks}</span>
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "0.8rem" }}>
              <button onClick={() => setSelectedGuild(null)} style={btnBack}>← Volver a {selectedNation?.name}</button>
            </div>
          </div>
        ) : selectedNation ? (
          /* Nation detail view */
          <div>
            <div style={{
              background: "linear-gradient(135deg, #0e0a05, #1a1208)",
              border: "1px solid #f0c060", borderRadius: "8px", padding: "1rem"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.4rem", textAlign: "center" }}>{selectedNation.emoji}</div>
              <div style={{ color: "#f0c060", fontSize: "1.2rem", fontWeight: "bold", textAlign: "center", marginBottom: "0.6rem" }}>
                {selectedNation.name}
              </div>
              <div style={{ color: "#b8a070", fontSize: "0.85rem", lineHeight: "1.7", textAlign: "justify" }}>
                {selectedNation.desc}
              </div>
            </div>

            {/* Guilds inside Vertonia */}
            {isVertonia && selectedNation.guilds && (
              <div style={{ marginTop: "0.8rem" }}>
                <div style={{ color: "#f0c060", fontSize: "0.85rem", fontWeight: "bold", marginBottom: "0.4rem", textAlign: "center" }}>
                  🏛️ Gremios en Vertonia
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  {selectedNation.guilds.map(g => (
                    <div key={g.name} onClick={() => setSelectedGuild(g)} style={{
                      background: "#0a0e08", border: "1px solid #3a5a1a",
                      borderRadius: "6px", padding: "0.6rem 0.8rem", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "0.5rem",
                      transition: "all 0.2s"
                    }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = "#80d060")}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = "#3a5a1a")}
                    >
                      <span style={{ fontSize: "1.2rem" }}>{g.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: "#a0c080", fontWeight: "bold", fontSize: "0.82rem" }}>{g.name}</div>
                        <div style={{ color: "#6a8060", fontSize: "0.68rem" }}>{g.ranks}</div>
                      </div>
                      <span style={{ color: "#5a7050", fontSize: "0.9rem" }}>→</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: "0.8rem" }}>
              <button onClick={() => setSelectedNation(null)} style={btnBack}>← Volver al mapa</button>
            </div>
          </div>
        ) : (
          /* Nation list view */
          <>
            <p style={{ color: "#9a8060", fontSize: "0.78rem", marginBottom: "0.8rem", textAlign: "center" }}>
              Seleccioná una nación para explorarla
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {NATIONS_DATA.map(n => (
                <div key={n.name} onClick={() => { setSelectedNation(n); setSelectedGuild(null); }} style={{
                  background: "linear-gradient(135deg, #0e0a05, #120e08)",
                  border: "1px solid #3a2a1a", borderRadius: "8px",
                  padding: "0.7rem 0.9rem", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "0.6rem",
                  transition: "all 0.2s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#f0c060"; e.currentTarget.style.background = "linear-gradient(135deg, #1a1208, #1e160a)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#3a2a1a"; e.currentTarget.style.background = "linear-gradient(135deg, #0e0a05, #120e08)"; }}
                >
                  <span style={{ fontSize: "1.5rem", width: "2rem", textAlign: "center" }}>{n.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#f0c060", fontWeight: "bold", fontSize: "0.85rem" }}>{n.name}</div>
                    <div style={{ color: "#8a7060", fontSize: "0.68rem", lineHeight: "1.3", marginTop: "0.1rem" }}>
                      {n.desc.length > 80 ? n.desc.slice(0, 80) + "…" : n.desc}
                    </div>
                  </div>
                  <span style={{ color: "#5a4a3a", fontSize: "1.1rem" }}>→</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
