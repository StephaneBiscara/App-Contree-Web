import React from "react";
import { useScoreStore } from "../state/scoreStore";

export function GamesHistoryScreen(){
  const history = useScoreStore(s=>s.history);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Historique</h1>
      <div className="space-y-2">
        {history.length===0 && <div className="opacity-70">Aucune partie enregistrée.</div>}
        {history.map((h,i)=>(
          <div key={i} className="glass p-3">
            <div className="text-sm opacity-70">{new Date(h.endedAt).toLocaleString()}</div>
            <div className="font-medium">{h.config.teams.A} {h.final.A} — {h.final.B} {h.config.teams.B}</div>
            <div className="text-sm opacity-70">{h.rounds.length} manches</div>
          </div>
        ))}
      </div>
    </div>
  );
}
