import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useScoreStore } from "../state/scoreStore";
import { Modal } from "../ui/Modal";
import { SuitIcon } from "../ui/SuitIcon";
import confetti from "canvas-confetti";

export function ActiveRoundScreen(){
  const nav = useNavigate();
  const game = useScoreStore(s=>s.game);
  const setDraft = useScoreStore(s=>s.setDraft);
  const commit = useScoreStore(s=>s.commitRoundResult);
  const resetGame = useScoreStore(s=>s.resetGame);
  const [showSetup,setShowSetup]=useState(false);
  const [showResult,setShowResult]=useState(false);
  const [winner,setWinner]=useState<"A"|"B">("A");
  const [faits,setFaits]=useState<number>(90);

  if(!game){ return <div className="text-center">Aucune partie — <button className="underline" onClick={()=>nav("/")}>Retour</button></div>; }
  const { teams, target, mode } = game.config;
  const draft = useScoreStore.getState().ui.currentDraft;

  const endIfWon = ()=>{
    const g = useScoreStore.getState().game;
    if(!g) return;
    const {A,B} = g.score;
    if(A>=target || B>=target){
      const winnerTeam = A>B ? teams.A : teams.B;
      confetti({ scalar: 0.8, spread: 90, particleCount: 180 });
      alert(`${winnerTeam} remporte la partie !`);
      resetGame();
      nav("/");
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <button onClick={()=>nav("/")} className="opacity-70 underline">Accueil</button>
        <div className="text-lg font-semibold">{teams.A} {game.score.A} — {game.score.B} {teams.B}</div>
        <div className="opacity-70 text-sm">Cible {target}</div>
      </header>

      <div className="glass p-4">
        {!draft ? (
          <div className="space-y-3">
            <div className="text-sm opacity-70">Aucune manche en cours</div>
            <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white" onClick={()=>setShowSetup(true)}>Lancer une manche</button>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-sm opacity-70">Manche en cours</div>
            <div className="flex items-center justify-center">
              <SuitIcon s={draft.suit} size={96} title="Couleur d'atout" />
            </div>
            <div className="text-sm">{draft.preneur==="A"?teams.A:teams.B} prend — {draft.contrat} {draft.contre!=="normal" ? `(${draft.contre})`:""} {draft.beloteBy?`— belote ${draft.beloteBy==="A"?teams.A:teams.B}`:""}</div>
            <div>
              <button onClick={()=>setShowResult(true)} className="px-4 py-2 rounded-lg bg-[var(--secondary)] text-slate-900">
                Valider la manche
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Setup manche */}
      <Modal open={showSetup} onClose={()=>setShowSetup(false)} title="Nouvelle manche">
        <RoundSetup onSubmit={()=>{ setShowSetup(false); }} />
      </Modal>

      {/* Résultat */}
      <Modal open={showResult} onClose={()=>setShowResult(false)} title="Résultat de la manche">
        <form onSubmit={(e)=>{ e.preventDefault(); commit({ winner, pointsFaits: mode==="annonces"? undefined : faits }); setShowResult(false); endIfWon(); }}>
          <fieldset className="space-y-3">
            <legend className="sr-only">Résultat</legend>
            <div>
              <label className="block mb-1 text-sm">Qui gagne ?</label>
              <div className="flex gap-2">
                {(["A","B"] as const).map(k=>(
                  <button key={k} type="button" onClick={()=>setWinner(k)} aria-pressed={winner===k}
                          className={`px-3 py-2 rounded-lg ${winner===k?"bg-[var(--accent)] text-white":"glass"}`}>
                    {k==="A"?teams.A:teams.B}
                  </button>
                ))}
              </div>
            </div>
            {mode!=="annonces" && (
              <div>
                <label className="block mb-1 text-sm">Points faits par l’équipe gagnante (0–162)</label>
                <input type="number" min={0} max={162} value={faits} onChange={e=>setFaits(parseInt(e.target.value||"0",10))}
                       className="w-full glass p-2" inputMode="numeric"/>
                <p className="text-xs opacity-70">Inclut le dix de der et belote éventuelle selon les règles.</p>
              </div>
            )}
            <div className="pt-2 flex gap-2 justify-end">
              <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--secondary)] text-slate-900">Enregistrer</button>
            </div>
          </fieldset>
        </form>
      </Modal>
    </div>
  );
}

function RoundSetup({onSubmit}:{onSubmit:()=>void}){
  const { game } = useScoreStore.getState();
  const setDraft = useScoreStore(s=>s.setDraft);
  const [preneur,setPreneur]=useState<"A"|"B">("A");
  const [suit,setSuit]=useState<"S"|"H"|"D"|"C">("H");
  const [contrat,setContrat]=useState<80|90|100|110|120|130|140|150|160|"capot">(100);
  const [contre,setContre]=useState<"normal"|"contre"|"surcontre">("normal");
  const [belote,setBelote]=useState<"none"|"A"|"B">("none");
  if(!game) return null;
  const {teams}=game.config;
  return (
    <form onSubmit={(e)=>{ e.preventDefault(); setDraft({ preneur, suit, contrat, contre, beloteBy: belote==="none"?undefined:belote }); onSubmit(); }}>
      <div className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Preneur</label>
          <div className="flex gap-2">
            {(["A","B"] as const).map(k=>(
              <button type="button" key={k} onClick={()=>setPreneur(k)} aria-pressed={preneur===k}
                      className={`px-3 py-2 rounded-lg ${preneur===k?"bg-[var(--accent)] text-white":"glass"}`}>
                {k==="A"?teams.A:teams.B}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Couleur annoncée</label>
          <div className="grid grid-cols-4 gap-2">
            {(["S","H","D","C"] as const).map(s=>(
              <button type="button" key={s} onClick={()=>setSuit(s)} aria-pressed={suit===s}
                      className={`glass py-2 ${suit===s?"ring-2 ring-[var(--secondary)]":""}`}>
                <SuitIcon s={s} size={32}/>
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Contrat</label>
          <div className="flex flex-wrap gap-2">
            {[80,90,100,110,120,130,140,150,160].map(n=>(
              <button key={n} type="button" onClick={()=>setContrat(n as any)} aria-pressed={contrat===n}
                      className={`px-3 py-2 rounded-lg ${contrat===n?"bg-[var(--accent)] text-white":"glass"}`}>{n}</button>
            ))}
            <button type="button" onClick={()=>setContrat("capot")} aria-pressed={contrat==="capot"} className={`px-3 py-2 rounded-lg ${contrat==="capot"?"bg-[var(--accent)] text-white":"glass"}`}>Capot</button>
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Contrée / Surcontrée</label>
          <div className="flex gap-2">
            {(["normal","contre","surcontre"] as const).map(v=>(
              <button key={v} type="button" onClick={()=>setContre(v)} aria-pressed={contre===v}
                      className={`px-3 py-2 rounded-lg ${contre===v?"bg-[var(--accent)] text-white":"glass"}`}>{v}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Belote</label>
          <div className="flex gap-2">
            {(["none","A","B"] as const).map(v=>(
              <button key={v} type="button" onClick={()=>setBelote(v)} aria-pressed={belote===v}
                      className={`px-3 py-2 rounded-lg ${belote===v?"bg-[var(--accent)] text-white":"glass"}`}>
                {v==="none"?"Aucune": v==="A"? `Par ${teams.A}` : `Par ${teams.B}`}
              </button>
            ))}
          </div>
        </div>
        <div className="pt-2 flex justify-end">
          <button className="px-4 py-2 rounded-lg bg-[var(--secondary)] text-slate-900">Démarrer</button>
        </div>
      </div>
    </form>
  );
}
