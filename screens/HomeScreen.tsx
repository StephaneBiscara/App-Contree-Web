import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useScoreStore } from "../state/scoreStore";
import { Modal } from "../ui/Modal";

export function HomeScreen(){
  const nav = useNavigate();
  const game = useScoreStore(s=>s.game);
  const startGame = useScoreStore(s=>s.startGame);
  const [open,setOpen]=useState(false);
  const [A,setA]=useState("Équipe A");
  const [B,setB]=useState("Équipe B");
  const [mode,setMode]=useState<"faits"|"annonces"|"faits+annonces">("faits");
  const targetDefault = 1500;

  return (
    <div className="space-y-6">
      <header className="text-center">
        <h1 className="text-3xl font-bold">Contrée</h1>
        <p className="opacity-70">Carnet de score — PWA</p>
      </header>

      <div className="grid gap-3">
        {game && (
          <button aria-label="Reprendre la partie en cours"
                  className="glass p-4 text-left hover:ring-2 ring-[var(--accent)]"
                  onClick={()=>nav("/game")}>
            <div className="text-sm opacity-70">Partie en cours</div>
            <div className="text-2xl font-semibold">{game.config.teams.A} {game.score.A} — {game.score.B} {game.config.teams.B}</div>
          </button>
        )}

        <button className="glass p-4 hover:ring-2 ring-[var(--accent)]" onClick={()=>setOpen(true)}>
          + Nouvelle partie
        </button>

        <Link to="/history" className="glass p-4 hover:ring-2 ring-[var(--secondary)] block text-center">Historique</Link>
        <Link to="/settings" className="glass p-4 hover:ring-2 ring-[var(--secondary)] block text-center">Paramètres</Link>
      </div>

      <Modal open={open} onClose={()=>setOpen(false)} title="Configurer la partie">
        <form className="space-y-3" onSubmit={(e)=>{ e.preventDefault(); startGame({ teams:{A,B}, mode, target: targetDefault }); setOpen(false); nav("/game"); }}>
          <div>
            <label className="block text-sm mb-1">Nom équipe A</label>
            <input value={A} onChange={e=>setA(e.target.value)} className="w-full glass p-2" required aria-label="Nom équipe A"/>
          </div>
          <div>
            <label className="block text-sm mb-1">Nom équipe B</label>
            <input value={B} onChange={e=>setB(e.target.value)} className="w-full glass p-2" required aria-label="Nom équipe B"/>
          </div>
          <div>
            <label className="block text-sm mb-1">Mode de comptage</label>
            <div className="flex gap-2">
              {(["faits","annonces","faits+annonces"] as const).map(m=>(
                <button type="button" key={m} onClick={()=>setMode(m as any)}
                        aria-pressed={mode===m} className={`px-3 py-2 rounded-lg ${mode===m?"bg-[var(--accent)] text-white":"glass"}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm opacity-70">Score cible par défaut : <b>{targetDefault}</b> (modifiable dans Paramètres)</p>
          <div className="pt-2">
            <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white">Commencer la partie</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
