import { useState } from "react";
import { theme, modalOverlay, btnB } from "../../styles";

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

interface Props {
  onClose: () => void;
}

export function NationsModal({ onClose }: Props) {
  const [selectedNation, setSelectedNation] = useState<NationInfo | null>(null);
  const [selectedGuild, setSelectedGuild] = useState<GuildInfo | null>(null);

  const isVertonia = selectedNation?.name === "Vertonia";

  const cardBase: React.CSSProperties = {
    background: `linear-gradient(160deg, ${theme.bg}, ${theme.bgCard})`,
    border: `1px solid ${theme.border}`,
    borderRadius: "10px", padding: "1rem",
  };

  return (
    <div style={modalOverlay}>
      <div style={{
        maxWidth: "600px", margin: "2rem auto",
        background: `linear-gradient(160deg, #1a0c28, #0e0816)`,
        border: `1px solid ${theme.borderLight}`,
        borderRadius: "16px", padding: "1.2rem",
        boxShadow: `0 0 80px ${theme.purpleDim}12, 0 8px 32px rgba(0,0,0,0.4)`,
        animation: "slideUp 0.35s ease",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <h2 style={{ color: theme.gold, margin: 0, fontSize: "1.2rem", textShadow: `0 0 15px ${theme.gold}20` }}>
            {selectedGuild ? selectedGuild.name : selectedNation ? selectedNation.name : "🗺️ Mapa de Aethoria"}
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

        {/* Guild detail */}
        {selectedGuild ? (
          <div>
            <div style={{ ...cardBase, border: `1px solid ${theme.gold}50` }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.4rem" }}>{selectedGuild.emoji}</div>
              <div style={{ color: theme.gold, fontSize: "1.1rem", fontWeight: "bold", marginBottom: "0.3rem" }}>
                {selectedGuild.name}
              </div>
              <div style={{ color: theme.textDim, fontSize: "0.85rem", lineHeight: "1.7", marginBottom: "0.6rem" }}>
                {selectedGuild.desc}
              </div>
              <div style={{
                background: `${theme.green}08`, border: `1px solid ${theme.green}30`,
                borderRadius: "8px", padding: "0.5rem 0.7rem",
              }}>
                <span style={{ color: theme.green, fontSize: "0.72rem", fontWeight: "bold" }}>Rangos: </span>
                <span style={{ color: theme.green + "c0", fontSize: "0.82rem" }}>{selectedGuild.ranks}</span>
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "0.8rem" }}>
              <button onClick={() => setSelectedGuild(null)} style={{ ...btnB }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.color = theme.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.goldDim; }}
              >← Volver a {selectedNation?.name}</button>
            </div>
          </div>
        ) : selectedNation ? (
          /* Nation detail */
          <div>
            <div style={{ ...cardBase, border: `1px solid ${theme.gold}50` }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.4rem", textAlign: "center", animation: "float 4s ease-in-out infinite" }}>{selectedNation.emoji}</div>
              <div style={{ color: theme.gold, fontSize: "1.2rem", fontWeight: "bold", textAlign: "center", marginBottom: "0.6rem", textShadow: `0 0 15px ${theme.gold}15` }}>
                {selectedNation.name}
              </div>
              <div style={{ color: theme.textDim, fontSize: "0.85rem", lineHeight: "1.7", textAlign: "justify" }}>
                {selectedNation.desc}
              </div>
            </div>

            {isVertonia && selectedNation.guilds && (
              <div style={{ marginTop: "0.8rem" }}>
                <div style={{ color: theme.gold, fontSize: "0.85rem", fontWeight: "bold", marginBottom: "0.4rem", textAlign: "center" }}>
                  🏛️ Gremios
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  {selectedNation.guilds.map(g => (
                    <div key={g.name} onClick={() => setSelectedGuild(g)} style={{
                      background: `linear-gradient(135deg, ${theme.green}08, ${theme.bg})`,
                      border: `1px solid ${theme.green}30`,
                      borderRadius: "8px", padding: "0.6rem 0.8rem", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "0.5rem",
                      transition: "all 0.2s",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = theme.green + "80"; e.currentTarget.style.boxShadow = `0 0 16px ${theme.green}10`; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = theme.green + "30"; e.currentTarget.style.boxShadow = "none"; }}
                    >
                      <span style={{ fontSize: "1.2rem" }}>{g.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: theme.green, fontWeight: "bold", fontSize: "0.82rem" }}>{g.name}</div>
                        <div style={{ color: theme.textDim, fontSize: "0.68rem" }}>{g.ranks}</div>
                      </div>
                      <span style={{ color: theme.textDim, fontSize: "0.9rem" }}>→</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: "0.8rem" }}>
              <button onClick={() => setSelectedNation(null)} style={{ ...btnB }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.color = theme.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = theme.borderLight; e.currentTarget.style.color = theme.goldDim; }}
              >← Volver al mapa</button>
            </div>
          </div>
        ) : (
          /* Nation list */
          <>
            <p style={{ color: theme.textDim, fontSize: "0.78rem", marginBottom: "0.8rem", textAlign: "center" }}>
              Selecciona una nación para explorarla
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {NATIONS_DATA.map(n => (
                <div key={n.name} onClick={() => { setSelectedNation(n); setSelectedGuild(null); }} style={{
                  background: `linear-gradient(160deg, ${theme.bg}, ${theme.bgCard})`,
                  border: `1px solid ${theme.border}`, borderRadius: "10px",
                  padding: "0.7rem 0.9rem", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "0.6rem",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = theme.gold + "60"; e.currentTarget.style.background = `linear-gradient(160deg, ${theme.bgCard}, ${theme.bgCardHover})`; e.currentTarget.style.boxShadow = `0 0 20px ${theme.gold}08`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.background = `linear-gradient(160deg, ${theme.bg}, ${theme.bgCard})`; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <span style={{ fontSize: "1.5rem", width: "2rem", textAlign: "center" }}>{n.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: theme.gold, fontWeight: "bold", fontSize: "0.85rem" }}>{n.name}</div>
                    <div style={{ color: theme.textDim + "c0", fontSize: "0.68rem", lineHeight: "1.3", marginTop: "0.1rem" }}>
                      {n.desc.length > 80 ? n.desc.slice(0, 80) + "…" : n.desc}
                    </div>
                  </div>
                  <span style={{ color: theme.textDim, fontSize: "1.1rem" }}>→</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
