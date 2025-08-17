import { computeScore, Input } from './contreeRules'
const base=(o:Partial<Input>={})=>({mode:'faits',preneur:'A',contrat:100,contre:'none',belote:'none',pointsFaitsAttaque:90,...o}) as Input
it('faits: partage plis + belote',()=>{const out=computeScore(base({pointsFaitsAttaque:96,belote:'B'}));expect(out.deltaA).toBe(100);expect(out.deltaB).toBe(90)})
it('annonces: succès simple 120',()=>{const out=computeScore(base({mode:'annonces',contrat:120,reussite:true,belote:'A'}));expect(out.deltaA).toBe(120);expect(out.deltaB).toBe(0)})
it('annonces: chute surcontrée x4',()=>{const out=computeScore(base({mode:'annonces',contrat:90,contre:'surcontre',reussite:false}));expect(out.deltaA).toBe(0);expect(out.deltaB).toBe(360)})
it('annonces: capot réussi => 252 arrondi',()=>{const out=computeScore(base({mode:'annonces',contrat:'capot',reussite:true}));expect(out.deltaA).toBe(250)})
it('faits+annonces: succès => contrat + points + belote',()=>{const out=computeScore(base({mode:'faits+annonces',contrat:110,pointsFaitsAttaque:98,belote:'A',reussite:true}));expect(out.deltaA).toBe(230);expect(out.deltaB).toBe(60)})
it('faits+annonces: échec => défense prend contrat + ses points',()=>{const out=computeScore(base({mode:'faits+annonces',contrat:100,preneur:'A',pointsFaitsAttaque:70,reussite:false}));expect(out.deltaA).toBe(0);expect(out.deltaB).toBe(190)})
