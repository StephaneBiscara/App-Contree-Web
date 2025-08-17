export type TeamKey = "A" | "B";
export type Mode = "faits" | "annonces" | "faits+annonces";

export interface RoundInput {
  preneur: TeamKey;
  suit: "S" | "H" | "D" | "C";
  contrat: 80 | 90 | 100 | 110 | 120 | 130 | 140 | 150 | 160 | "capot";
  contre: "normal" | "contre" | "surcontre";
  beloteBy?: TeamKey;
  winner: TeamKey;
  pointsFaits?: number;
  mode: Mode;
}

export interface RoundOutcome {
  delta: { A: number; B: number };
  summary: string;
}

const round10 = (n: number) => Math.round(n / 10) * 10;

export function computeRound(input: RoundInput): RoundOutcome {
  const mult = input.contre === "surcontre" ? 4 : input.contre === "contre" ? 2 : 1;
  const total = input.contrat === "capot" ? 252 : 162;
  const pr = input.preneur;
  const df: TeamKey = pr === "A" ? "B" : "A";
  const success = input.winner === pr;
  const belote = input.beloteBy ? 20 : 0;

  let a = 0, b = 0;

  if (input.contrat === "capot") {
    if (success) { if (pr === "A") a += 252; else b += 252; }
    else { if (df === "A") a += 252; else b += 252; }
    if (input.beloteBy === "A") a += 20;
    if (input.beloteBy === "B") b += 20;
  } else {
    const contractValue = Number(input.contrat) * mult;

    if (input.mode !== "annonces") {
      const faits = typeof input.pointsFaits === "number" ? Math.max(0, Math.min(162, input.pointsFaits)) : 0;
      const other = 162 - faits;
      if (input.winner === "A") { a += faits; b += other; } else { b += faits; a += other; }
    }

    if (input.mode === "annonces") {
      if (success) { if (pr === "A") a += contractValue; else b += contractValue; }
      else { if (df === "A") a += contractValue; else b += contractValue; }
    } else if (input.mode === "faits+annonces") {
      if (success) { if (pr === "A") a += contractValue; else b += contractValue; }
      else { if (df === "A") a += contractValue; else b += contractValue; }
    }
    if (input.beloteBy === "A") a += 20;
    if (input.beloteBy === "B") b += 20;
  }

  const A = round10(a), B = round10(b);
  const summary = `${input.winner === "A" ? "Équipe A" : "Équipe B"} ${success ? "réussit" : "fait chuter"} ${input.contrat === "capot" ? "Capot" : input.contrat} ${input.suit} ${input.contre !== "normal" ? `(${input.contre})` : ""} — A ${A} / B ${B}`.trim();
  return { delta: { A, B }, summary };
}
