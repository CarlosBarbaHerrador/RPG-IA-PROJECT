import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../Game'

const style = document.createElement('style');
style.textContent = `
  :root {
    --gold: #f0c060;
    --gold-dim: #b08a40;
    --purple: #c090ff;
    --purple-dim: #7050a0;
    --bg: #08040e;
    --bg-card: #0e0816;
    --border: #2a1a3a;
  }

  * { scrollbar-width: thin; scrollbar-color: #3a1a4a #08040e; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #08040e; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #4a2a5a, #3a1a4a); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, #5a3a6a, #4a2a5a); }

  ::selection { background: #7050a060; color: #fff; }

  body { margin: 0; background: #08040e; overflow-x: hidden; }

  @keyframes bgPulse {
    0% { opacity: 0.3; }
    50% { opacity: 0.7; }
    100% { opacity: 0.3; }
  }

  @keyframes glowPulse {
    0% { box-shadow: 0 0 8px rgba(240,192,96,0.2), 0 0 20px rgba(240,192,96,0.05); }
    50% { box-shadow: 0 0 16px rgba(240,192,96,0.4), 0 0 40px rgba(240,192,96,0.1); }
    100% { box-shadow: 0 0 8px rgba(240,192,96,0.2), 0 0 20px rgba(240,192,96,0.05); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.2; }
    50% { opacity: 0.8; }
  }

  @keyframes borderGlow {
    0%, 100% { border-color: rgba(240,192,96,0.15); }
    50% { border-color: rgba(240,192,96,0.4); }
  }

  @keyframes starDrift {
    from { transform: translateY(0) translateX(0); }
    to { transform: translateY(-100vh) translateX(20px); }
  }

  button:not(:disabled):hover {
    animation: glowPulse 2s ease-in-out infinite;
  }

  .page-enter {
    animation: fadeIn 0.4s ease, slideUp 0.4s ease;
  }
`;
document.head.appendChild(style);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
