import React, { useState } from "react";
import { useScoreStore } from "../state/scoreStore";

export function SettingsScreen(){
  const game = useScoreStore(s=>s.game);
  const setTarget = useScoreStore(s=>s.setTarget);
  const setMode = useScoreStore(s=>s.setMode);
  const [localTarget,setLocalTarget]=useState(game?.config.target ?? 1500);
  const [localMode,setLocalMode]=useState<"faits"|"annonces"|"faits+annonces">(game?.config.mode ?? "faits");
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Paramètres</h1>
      <div className="glass p-4 space-y-3">
        <div>
          <label className="block text-sm mb-1">Score cible par défaut</label>
          <input type="number" min={200} step={10} value={localTarget} onChange={e=>setLocalTarget(parseInt(e.target.value||"1500",10))} className="glass p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm mb-1">Mode par défaut</label>
          <div className="flex gap-2">
            {(["faits","annonces","faits+annonces"] as const).map(m=>(
              <button key={m} type="button" onClick={()=>setLocalMode(m)} aria-pressed={localMode===m}
                      className={`px-3 py-2 rounded-lg ${localMode===m?"bg-[var(--accent)] text-white":"glass"}`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="pt-2">
          <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white" onClick={()=>{
            setTarget(localTarget);
            setMode(localMode as any);
            alert("Paramètres enregistrés");
          }}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}
