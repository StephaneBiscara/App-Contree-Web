import React from "react";

export function SuitIcon({s, size=56, title}:{s:"S"|"H"|"D"|"C"; size?:number; title?:string}){
  const map = { S:"♠", H:"♥", D:"♦", C:"♣" } as const;
  const color = s==="H"||s==="D" ? "text-rose-400" : "text-slate-200";
  return (
    <span aria-label={title ?? map[s]} role="img" className={`inline-flex items-center justify-center ${color}`} style={{fontSize:size}}>
      {map[s]}
    </span>
  );
}
