import React, { useEffect, useRef } from "react";

export function Modal({open, onClose, title, children}:{open:boolean; onClose:()=>void; title:string; children:React.ReactNode}){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    function onKey(e:KeyboardEvent){ if(e.key==="Escape") onClose(); }
    if(open){ document.addEventListener("keydown", onKey); ref.current?.focus(); }
    return ()=>document.removeEventListener("keydown", onKey);
  },[open,onClose]);
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50" aria-modal="true" role="dialog" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative mx-auto mt-16 max-w-lg p-4">
        <div className="glass p-4 outline-none" tabIndex={-1} ref={ref}>
          <h2 id="modal-title" className="text-xl font-semibold mb-2">{title}</h2>
          {children}
          <div className="mt-4 flex justify-end">
            <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600">Fermer</button>
          </div>
        </div>
      </div>
    </div>
  );
}
