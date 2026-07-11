import { useState } from "react";
import type { GameState } from "../../hooks/useGameState";
import { CharSheet } from "../ui/CharSheet";
import { FollowersModal } from "../ui/FollowersModal";
import { NationsModal } from "../ui/NationsModal";
import { KnowledgeBook } from "../ui/KnowledgeBook";
import { getSceneStyle } from "../../mechanics/scenes";
import { theme, inputFocus, inputBlur } from "../../styles";

const hdrBtn = (color: string, borderCol?: string): React.CSSProperties => ({
  background: `${color}08`,
  color,
  border: `1px solid ${borderCol || color}30`,
  padding: "0.3rem 0.65rem",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "0.74rem",
  transition: "all 0.2s",
  fontFamily: theme.font,
});

const assistBubble: React.CSSProperties = {
  background: `linear-gradient(160deg, ${theme.bgCard}, ${theme.bg})`,
  border: `1px solid ${theme.border}`,
  borderRadius: "12px",
  padding: "0.8rem 1rem",
  lineHeight: "1.7",
  fontSize: "0.88rem",
  boxShadow: "0 2px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(240,192,96,0.04)",
};

const userBubble: React.CSSProperties = {
  background: `linear-gradient(160deg, ${theme.purpleDim}12, ${theme.bgCardHover})`,
  border: `1px solid ${theme.purpleDim}30`,
  borderRadius: "12px",
  padding: "0.55rem 0.9rem",
  fontSize: "0.85rem",
  color: theme.text,
  boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
};

function md(t: string): string {
  return t
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:' + theme.gold + '">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em style="color:' + theme.purple + '">$1</em>')
    .replace(/\n/g, '<br/>');
}

interface Props {
  game: GameState;
}

export function GameScreen({ game }: Props) {
  const [showBook, setShowBook] = useState(false);
  const [showFollowers, setShowFollowers] = useState(false);
  const s = getSceneStyle(game.scene);
  return (
    <div style={{
      height: "100vh", background: s.bg, color: s.textColor || theme.text,
      fontFamily: theme.font, display: "flex", flexDirection: "column",
      transition: "background 1.2s ease",
    }}>
      {game.showSheet && <CharSheet game={game} onClose={() => game.setShowSheet(false)} />}
      {game.showMap && <NationsModal onClose={() => game.setShowMap(false)} />}
      {showBook && <KnowledgeBook onClose={() => setShowBook(false)} />}
      {showFollowers && <FollowersModal game={game} onClose={() => setShowFollowers(false)} />}

      {/* Header bar */}
      <div style={{
        background: `linear-gradient(180deg, ${theme.bgCard}, ${theme.bg})`,
        borderBottom: `1px solid ${theme.border}`,
        padding: "0.35rem 0.8rem",
        display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap",
        boxShadow: "0 2px 16px rgba(0,0,0,0.4)",
      }}>
        <button onClick={() => game.setShowSheet(true)} style={hdrBtn(theme.gold)}
          onMouseEnter={e => { e.currentTarget.style.background = theme.gold + "15"; }}
          onMouseLeave={e => { e.currentTarget.style.background = theme.gold + "08"; }}
        >📋 Hoja</button>
        <button onClick={() => setShowFollowers(true)} style={hdrBtn(theme.green)}
          onMouseEnter={e => { e.currentTarget.style.background = theme.green + "15"; }}
          onMouseLeave={e => { e.currentTarget.style.background = theme.green + "08"; }}
        >
          👥 Grupo {game.followers.length > 0 && `(${game.followers.length})`}
        </button>
        <button onClick={() => game.setShowMap(true)} style={hdrBtn("#80d060")}
          onMouseEnter={e => { e.currentTarget.style.background = "#80d06015"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#80d06008"; }}
        >🗺️ Mapa</button>
        <button onClick={() => setShowBook(true)} style={hdrBtn("#60e0e0")}
          onMouseEnter={e => { e.currentTarget.style.background = "#60e0e015"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#60e0e008"; }}
        >📖 Biblioteca</button>
        <button onClick={game.saveGame} style={hdrBtn(theme.blue)}
          onMouseEnter={e => { e.currentTarget.style.background = theme.blue + "15"; }}
          onMouseLeave={e => { e.currentTarget.style.background = theme.blue + "08"; }}
        >💾 Guardar</button>

        {game.saveMsg && <span style={{ fontSize: "0.7rem", color: theme.green }}>{game.saveMsg}</span>}

        <span style={{ color: theme.gold, fontWeight: "bold", fontSize: "0.85rem", marginLeft: "0.3rem" }}>
          {game.charName}
        </span>
        <span style={{ color: theme.textDim, fontSize: "0.72rem" }}>
          {game.selRace} · {game.isOni ? "Ritualista" : game.selClass}
        </span>
        {game.guildMember && (
          <span style={{
            fontWeight: "bold", color: game.rankColor,
            border: `1px solid ${game.rankColor}`,
            borderRadius: "4px", padding: "0.1rem 0.38rem", fontSize: "0.7rem",
          }}>
            {game.advRank}
          </span>
        )}
        <span style={{ fontSize: "0.67rem", color: theme.textDim + "80" }}>
          Cls:{game.charLevel} Raza:{game.raceLevel}
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginLeft: "auto" }}>
          <div style={{ width: "70px", height: "7px", background: theme.border, borderRadius: "5px", overflow: "hidden" }}>
            <div style={{ width: `${game.hpPct}%`, height: "100%", background: game.hpColor, transition: "width 0.3s", borderRadius: "5px" }} />
          </div>
          <span style={{ fontSize: "0.74rem", color: game.hpColor }}>{game.hp}/{game.maxHp}</span>
        </div>
        {game.lastRoll && (
          <div style={{
            background: `${theme.purpleDim}12`, border: `1px solid ${theme.purpleDim}40`,
            borderRadius: "5px", padding: "0.12rem 0.45rem",
            fontSize: "0.74rem", color: theme.purple,
          }}>
            🎲 d{game.lastRoll.sides}:{game.lastRoll.result}
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div style={{
        background: "rgba(8,4,14,0.6)", borderBottom: `1px solid ${theme.border}`,
        padding: "0.15rem 0.7rem", display: "flex", gap: "0.28rem",
        overflowX: "auto", flexShrink: 0,
      }}>
        {game.statDisplay.map(([k, v]) => (
          <span key={k} style={{
            whiteSpace: "nowrap", fontSize: "0.6rem", color: theme.textDim,
            background: `${theme.gold}06`, borderRadius: "3px", padding: "0.08rem 0.3rem",
          }}>
            {k} <span style={{ color: theme.gold, fontWeight: "bold" }}>{v}</span>
          </span>
        ))}
      </div>

      {/* Chat messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "0.8rem",
        display: "flex", flexDirection: "column", gap: "0.6rem",
      }}>
        {game.messages.map((m, i) => (
          <div key={i} style={{ maxWidth: "800px", width: "100%", alignSelf: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "assistant" ? (
              <div style={assistBubble}>
                <span style={{ fontSize: "0.62rem", color: theme.goldDim, display: "block", marginBottom: "0.3rem", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  📖 Dungeon Master
                </span>
                <div dangerouslySetInnerHTML={{ __html: md(m.content) }} />
              </div>
            ) : (
              <div style={userBubble}>
                <span style={{ fontSize: "0.62rem", color: theme.purpleDim, display: "block", marginBottom: "0.18rem", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  ⚔️ {game.charName}
                </span>
                {m.content}
              </div>
            )}
          </div>
        ))}
        {game.loading && (
          <div style={assistBubble}>
            <span style={{ color: theme.goldDim }}>
              📖 Narrando
              <span style={{ animation: "bgPulse 1.5s ease-in-out infinite", marginLeft: "4px" }}>...</span>
            </span>
          </div>
        )}
        <div ref={game.bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{
        background: `linear-gradient(0deg, ${theme.bgCard}, ${theme.bg})`,
        borderTop: `1px solid ${theme.border}`,
        padding: "0.55rem 0.8rem", display: "flex", gap: "0.5rem",
      }}>
        <input
          ref={game.inputRef}
          value={game.input}
          onChange={e => game.setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && game.sendAction()}
          placeholder="¿Qué haces?"
          disabled={game.loading}
          style={{
            flex: 1,
            background: `linear-gradient(135deg, ${theme.bgInput}, ${theme.bg})`,
            border: `1px solid ${theme.borderLight}`,
            color: theme.text, padding: "0.55rem 0.85rem", borderRadius: "10px",
            fontFamily: theme.font, fontSize: "0.88rem", outline: "none",
            transition: "all 0.25s",
            boxShadow: "inset 0 2px 6px rgba(0,0,0,0.4)",
          }}
          onFocus={inputFocus}
          onBlur={inputBlur}
        />
        <button
          onClick={game.sendAction}
          disabled={game.loading || !game.input.trim()}
          style={{
            background: game.loading || !game.input.trim()
              ? theme.bgCard
              : `linear-gradient(180deg,#c8860a,#6b3410)`,
            color: game.loading || !game.input.trim() ? theme.textDim : theme.textBright,
            border: game.loading || !game.input.trim()
              ? `1px solid ${theme.border}`
              : "1px solid rgba(240,192,96,0.3)",
            padding: "0.55rem 0.9rem", borderRadius: "10px",
            cursor: game.loading || !game.input.trim() ? "not-allowed" : "pointer",
            fontSize: "1rem",
            boxShadow: game.loading || !game.input.trim()
              ? "none"
              : "0 4px 16px rgba(200,134,10,0.3), inset 0 1px 0 rgba(255,255,200,0.15)",
            transition: "all 0.2s",
            textShadow: game.loading || !game.input.trim() ? "none" : "0 1px 2px rgba(0,0,0,0.5)",
          }}
          onMouseEnter={e => {
            if (!game.loading && game.input.trim()) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 24px rgba(200,134,10,0.5), inset 0 1px 0 rgba(255,255,200,0.3)";
            }
          }}
          onMouseLeave={e => {
            if (!game.loading && game.input.trim()) {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(200,134,10,0.3), inset 0 1px 0 rgba(255,255,200,0.15)";
            } else {
              e.currentTarget.style.boxShadow = "none";
            }
          }}
        >
          ⚔️
        </button>
      </div>
    </div>
  );
}
