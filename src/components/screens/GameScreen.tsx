import { useState } from "react";
import type { GameState } from "../../hooks/useGameState";
import { CharSheet } from "../ui/CharSheet";
import { FollowersModal } from "../ui/FollowersModal";
import { NationsModal } from "../ui/NationsModal";
import { KnowledgeBook } from "../ui/KnowledgeBook";
import { getSceneStyle } from "../../mechanics/scenes";

function md(t: string): string {
  return t
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

interface Props {
  game: GameState;
}

export function GameScreen({ game }: Props) {
  const [showBook, setShowBook] = useState(false);
  const [showFollowers, setShowFollowers] = useState(false);
  return (
    <div style={{
      height: "100vh", background: (getSceneStyle(game.scene)).bg, color: (getSceneStyle(game.scene)).textColor || "#e8d5a3",
      fontFamily: "Georgia,serif", display: "flex", flexDirection: "column", transition: "background 1s ease"
    }}>
      {game.showSheet && <CharSheet game={game} onClose={() => game.setShowSheet(false)} />}
      {game.showMap && <NationsModal onClose={() => game.setShowMap(false)} />}
      {showBook && <KnowledgeBook onClose={() => setShowBook(false)} />}
      {showFollowers && <FollowersModal game={game} onClose={() => setShowFollowers(false)} />}

      {/* Header bar */}
      <div style={{
        background: "#110d06", borderBottom: "1px solid #3a2a1a",
        padding: "0.35rem 0.7rem", display: "flex",
        alignItems: "center", gap: "0.5rem", flexWrap: "wrap"
      }}>
        <button onClick={() => game.setShowSheet(true)} style={{
          background: "#2a1a0a", color: "#f0c060", border: "1px solid #5a3a1a",
          padding: "0.25rem 0.55rem", borderRadius: "5px", cursor: "pointer", fontSize: "0.74rem"
        }}>
          📋 Hoja
        </button>
        <button onClick={() => setShowFollowers(true)} style={{
          background: "#082018", color: "#60d0a0", border: "1px solid #2a4a3a",
          padding: "0.25rem 0.55rem", borderRadius: "5px", cursor: "pointer", fontSize: "0.74rem"
        }}>
          👥 Grupo {game.followers.length > 0 && `(${game.followers.length})`}
        </button>
        <button onClick={() => game.setShowMap(true)} style={{
          background: "#1a2a0a", color: "#80d060", border: "1px solid #3a5a1a",
          padding: "0.25rem 0.55rem", borderRadius: "5px", cursor: "pointer", fontSize: "0.74rem"
        }}>
          🗺️ Mapa
        </button>
        <button onClick={() => setShowBook(true)} style={{
          background: "#0a1a1a", color: "#60e0e0", border: "1px solid #1a4a4a",
          padding: "0.25rem 0.55rem", borderRadius: "5px", cursor: "pointer", fontSize: "0.74rem"
        }}>
          📖 Biblioteca
        </button>
        <button onClick={game.saveGame} style={{
          background: "#0a1a2a", color: "#60a0f0", border: "1px solid #1a3a5a",
          padding: "0.25rem 0.55rem", borderRadius: "5px", cursor: "pointer", fontSize: "0.74rem"
        }}>
          💾 Guardar
        </button>
        {game.saveMsg && <span style={{ fontSize: "0.7rem", color: "#80c080" }}>{game.saveMsg}</span>}
        <span style={{ color: "#f0c060", fontWeight: "bold", fontSize: "0.85rem" }}>{game.charName}</span>
        <span style={{ color: "#9a8060", fontSize: "0.72rem" }}>
          {game.selRace} · {game.isOni ? "Ritualista" : game.selClass}
        </span>
        {game.guildMember && (
          <span style={{
            fontWeight: "bold", color: game.rankColor,
            border: `1px solid ${game.rankColor}`, borderRadius: "4px",
            padding: "0.1rem 0.38rem", fontSize: "0.7rem"
          }}>
            Gremio {game.advRank}
          </span>
        )}
        <span style={{ fontSize: "0.67rem", color: "#7a6040" }}>
          Cls:{game.charLevel} Raza:{game.raceLevel}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginLeft: "auto" }}>
          <div style={{ width: "70px", height: "7px", background: "#2a1a0a", borderRadius: "5px", overflow: "hidden" }}>
            <div style={{ width: `${game.hpPct}%`, height: "100%", background: game.hpColor, transition: "width 0.3s" }} />
          </div>
          <span style={{ fontSize: "0.74rem", color: game.hpColor }}>{game.hp}/{game.maxHp}</span>
        </div>
        {game.lastRoll && (
          <div style={{
            background: "#1a0a18", border: "1px solid #6a3a8a",
            borderRadius: "5px", padding: "0.12rem 0.45rem",
            fontSize: "0.74rem", color: "#c090ff"
          }}>
            🎲 d{game.lastRoll.sides}:{game.lastRoll.result}
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div style={{
        background: "#0e0a05", borderBottom: "1px solid #2a1a0a",
        padding: "0.2rem 0.7rem", display: "flex", gap: "0.28rem",
        overflowX: "auto", flexShrink: 0
      }}>
        {game.statDisplay.map(([k, v]) => (
          <span key={k} style={{
            whiteSpace: "nowrap", fontSize: "0.6rem", color: "#a08050",
            background: "#1a1208", borderRadius: "3px", padding: "0.08rem 0.28rem"
          }}>
            {k}<span style={{ color: "#f0c060" }}> {v}</span>
          </span>
        ))}
      </div>

      {/* Chat messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "0.7rem",
        display: "flex", flexDirection: "column", gap: "0.6rem"
      }}>
        {game.messages.map((m, i) => (
          <div key={i} style={{ maxWidth: "780px", width: "100%", alignSelf: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "assistant" ? (
              <div style={{
                background: "#110d06", border: "1px solid #2a1a0a",
                borderRadius: "8px", padding: "0.65rem 0.9rem",
                lineHeight: "1.6", fontSize: "0.88rem"
              }}>
                <span style={{ fontSize: "0.62rem", color: "#7a6040", display: "block", marginBottom: "0.3rem" }}>
                  📖 Dungeon Master
                </span>
                <div dangerouslySetInnerHTML={{ __html: md(m.content) }} />
              </div>
            ) : (
              <div style={{
                background: "#0e0818", border: "1px solid #3a2050",
                borderRadius: "8px", padding: "0.5rem 0.85rem",
                fontSize: "0.85rem", color: "#c0a0e0"
              }}>
                <span style={{ fontSize: "0.62rem", color: "#7a5090", display: "block", marginBottom: "0.18rem" }}>
                  ⚔️ {game.charName}
                </span>
                {m.content}
              </div>
            )}
          </div>
        ))}
        {game.loading && (
          <div style={{
            background: "#110d06", border: "1px solid #2a1a0a",
            borderRadius: "8px", padding: "0.65rem 0.9rem",
            maxWidth: "780px", color: "#7a6040", fontSize: "0.83rem"
          }}>
            📖 Narrando...
          </div>
        )}
        <div ref={game.bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{
        background: "#110d06", borderTop: "1px solid #3a2a1a",
        padding: "0.55rem 0.7rem", display: "flex", gap: "0.45rem"
      }}>
        <input
          ref={game.inputRef}
          value={game.input}
          onChange={e => game.setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && game.sendAction()}
          placeholder="¿Qué haces?"
          disabled={game.loading}
          style={{
            flex: 1, background: "#0e0a05", border: "1px solid #3a2a1a",
            color: "#e8d5a3", padding: "0.55rem 0.85rem", borderRadius: "8px",
            fontFamily: "Georgia,serif", fontSize: "0.88rem", outline: "none"
          }}
        />
        <button
          onClick={game.sendAction}
          disabled={game.loading || !game.input.trim()}
          style={{
            background: game.loading || !game.input.trim()
              ? "#2a1a0a"
              : "linear-gradient(135deg,#8b4513,#c8860a)",
            color: game.loading || !game.input.trim() ? "#5a4020" : "#fff",
            border: "none", padding: "0.55rem 0.9rem", borderRadius: "8px",
            cursor: game.loading || !game.input.trim() ? "not-allowed" : "pointer",
            fontSize: "0.95rem"
          }}
        >
          ⚔️
        </button>
      </div>
    </div>
  );
}
