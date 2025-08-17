import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import localforage from "localforage";
import { computeRound, type RoundInput, type RoundOutcome } from "../domain/rules/contreeRules";

export type TeamKey = "A" | "B";
export type Mode = "faits" | "annonces" | "faits+annonces";

export interface RoundDraft {
  preneur: TeamKey;
  suit: "S"|"H"|"D"|"C";
  contrat: 80|90|100|110|120|130|140|150|160|"capot";
  contre: "normal"|"contre"|"surcontre";
  beloteBy?: TeamKey;
}

export interface RoundRecord extends RoundDraft {
  outcome: RoundOutcome;
  summary: string;
  ts: number;
}

interface GameConfig {
  teams: { A: string; B: string };
  target: number;
  mode: Mode;
}

interface ScoreState {
  game?: { config: GameConfig; score: {A:number;B:number}; rounds: RoundRecord[] };
  history: Array<{ endedAt:number; config: GameConfig; final:{A:number;B:number}; rounds: RoundRecord[] }>;
  ui: { currentDraft?: RoundDraft };
  startGame: (cfg: Partial<GameConfig>) => void;
  renameTeams: (A:string,B:string)=>void;
  setMode: (m:Mode)=>void;
  setTarget: (n:number)=>void;
  setDraft: (d: Partial<RoundDraft>)=>void;
  commitRoundResult: (params:{winner:TeamKey; pointsFaits?:number})=>void;
  undo: ()=>void;
  maybeEndGame: ()=>void;
  resetGame: ()=>void;
}

export const useScoreStore = create<ScoreState>()(
  persist(
    (set, get) => ({
      history: [],
      startGame: (cfg) => set({
        game: {
          config: {
            teams: { A: "Équipe A", B: "Équipe B", ...(cfg.teams ?? {}) },
            target: cfg.target ?? 1500,
            mode: cfg.mode ?? "faits",
          },
          score: { A: 0, B: 0 },
          rounds: []
        },
        ui: { currentDraft: undefined }
      }),
      renameTeams: (A, B) => set(state =>
        state.game ? ({ game: { ...state.game, config: { ...state.game.config, teams: { A, B } } } }) : state
      ),
      setMode: (m) => set(state =>
        state.game ? ({ game: { ...state.game, config: { ...state.game.config, mode: m } } }) : state
      ),
      setTarget: (n) => set(state =>
        state.game ? ({ game: { ...state.game, config: { ...state.game.config, target: n } } }) : state
      ),
      setDraft: (d) => set(state => ({ ui: { ...state.ui, currentDraft: { ...state.ui.currentDraft, ...d } as RoundDraft } })),
      commitRoundResult: ({ winner, pointsFaits }) => {
        const st = get();
        if (!st.game || !st.ui.currentDraft) return;
        const g = st.game;
        const input: RoundInput = { ...st.ui.currentDraft, winner, pointsFaits, mode: g.config.mode };
        const outcome = computeRound(input);
        const rec = { ...st.ui.currentDraft, outcome, summary: outcome.summary, ts: Date.now() };
        const score = { A: g.score.A + outcome.delta.A, B: g.score.B + outcome.delta.B };
        set({ game: { ...g, score, rounds: [...g.rounds, rec] }, ui: { currentDraft: undefined } });
        get().maybeEndGame();
      },
      undo: () => set(state => {
        if (!state.game || state.game.rounds.length === 0) return state;
        const rounds = state.game.rounds.slice(0, -1);
        const score = rounds.reduce((acc, r) => ({
          A: acc.A + r.outcome.delta.A,
          B: acc.B + r.outcome.delta.B
        }), { A: 0, B: 0 });
        return { game: { ...state.game, rounds, score } };
      }),
      maybeEndGame: () => {
        const st = get(); if (!st.game) return;
        const { A, B } = st.game.score; const tgt = st.game.config.target;
        if (A >= tgt || B >= tgt) {
          set(state => {
            if (!state.game) return state;
            const snapshot = { endedAt: Date.now(), config: state.game.config, final: state.game.score, rounds: state.game.rounds };
            return { history: [snapshot, ...state.history] };
          });
        }
      },
      resetGame: () => set(state => state.game ? ({ game: undefined }) : state),
    }),
    { name: "contree-db", storage: createJSONStorage(() => localforage) }
  )
);
