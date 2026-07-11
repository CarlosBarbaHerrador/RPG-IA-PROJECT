import type { GameState } from "../../hooks/useGameState";
import { theme, btnP, btnPHover, btnPLeave } from "../../styles";

const stars = Array.from({ length: 60 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: Math.random() * 2.5 + 1,
  delay: `${Math.random() * 5}s`,
  duration: `${3 + Math.random() * 4}s`,
}));

interface Props {
  game: GameState;
}

export function IntroScreen({ game }: Props) {
  return (
    <div className="page-enter" style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse at 50% 30%, #1a0a2e 0%, #0c0418 40%, ${theme.bg} 100%)`,
      color: theme.text,
      fontFamily: theme.font,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      {stars.map((s, i) => (
        <div key={i} style={{
          position: "fixed", left: s.left, top: s.top, width: s.size + "px", height: s.size + "px",
          background: i % 3 === 0 ? theme.gold : i % 3 === 1 ? theme.purple : "#fff",
          borderRadius: "50%", opacity: 0.3,
          animation: `twinkle ${s.duration} ${s.delay} ease-in-out infinite`,
          pointerEvents: "none", zIndex: 0,
        }} />
      ))}

      <div style={{
        position: "fixed", top: "10%", left: "5%", width: "200px", height: "200px",
        background: `radial-gradient(circle, ${theme.purpleDim}12 0%, transparent 70%)`,
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
        animation: "float 6s ease-in-out infinite",
      }} />
      <div style={{
        position: "fixed", bottom: "15%", right: "8%", width: "160px", height: "160px",
        background: `radial-gradient(circle, ${theme.gold}08 0%, transparent 70%)`,
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
        animation: "float 8s ease-in-out infinite 2s",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          width: "100px", height: "100px", borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.gold}25 0%, transparent 70%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "3.2rem", margin: "0 auto 1.5rem",
          animation: "float 3s ease-in-out infinite",
          filter: "drop-shadow(0 0 20px rgba(240,192,96,0.3))",
        }}>
          ⚔️
        </div>

        <h1 style={{
          fontSize: "2.8rem", color: theme.gold, marginBottom: "0.5rem",
          textShadow: `0 0 30px ${theme.gold}50, 0 0 60px ${theme.gold}15, 0 2px 4px rgba(0,0,0,0.5)`,
          letterSpacing: "2px", fontWeight: "bold",
        }}>
          Chronicles of Aethoria
        </h1>

        <p style={{
          fontSize: "1rem", color: theme.textDim, maxWidth: "420px",
          lineHeight: "1.8", marginBottom: "3rem",
          textShadow: "0 1px 3px rgba(0,0,0,0.5)",
        }}>
          Un mundo de Alta Fantasía te aguarda.
          <br />
          <span style={{ color: theme.purpleDim, fontSize: "0.85rem" }}>
            Forja tu leyenda con la ayuda de la IA
          </span>
        </p>

        <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", justifyContent: "center" }}>
          <button
            onClick={() => game.setPhase("race")}
            style={btnP(true)}
            onMouseEnter={btnPHover}
            onMouseLeave={btnPLeave}
          >
            ⚔️  Nueva Partida
          </button>
          {game.hasSave && (
            <button
              onClick={game.loadGame}
              style={btnP(true, "#0f3460", "#1a6ab0")}
              onMouseEnter={btnPHover}
              onMouseLeave={btnPLeave}
            >
              📂  Continuar
            </button>
          )}
        </div>

        {game.hasSave && (
          <div style={{
            marginTop: "1.5rem", display: "flex", gap: "0.8rem",
            alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              color: theme.green + "90", fontSize: "0.78rem",
              background: `${theme.green}08`, border: `1px solid ${theme.green}20`,
              padding: "0.3rem 0.8rem", borderRadius: "20px",
            }}>
              💾  Partida guardada disponible
            </span>
            <button onClick={game.deleteSave} style={{
              background: "none", border: `1px solid ${theme.red}40`, color: theme.red,
              padding: "0.3rem 0.8rem", borderRadius: "20px", cursor: "pointer",
              fontSize: "0.73rem", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = theme.red + "15"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
            >
              🗑  Borrar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
