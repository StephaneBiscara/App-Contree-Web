import React from 'react'
export const Label:React.FC<React.LabelHTMLAttributes<HTMLLabelElement>>=({children,className='',...rest})=><label className={`block text-sm text-slate-200 mb-1 ${className}`} {...rest}>{children}</label>
export const Select:React.FC<React.SelectHTMLAttributes<HTMLSelectElement>>=({children,className='',...rest})=><select className={`w-full bg-white/5 border border-white/10 rounded-xl p-2 focus-ring ${className}`} {...rest}>{children}</select>
export const Input:React.FC<React.InputHTMLAttributes<HTMLInputElement>>=({className='',...rest})=><input className={`w-full bg-white/5 border border-white/10 rounded-xl p-2 focus-ring ${className}`} {...rest} />
