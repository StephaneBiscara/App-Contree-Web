import React from 'react'
export const GlassCard:React.FC<React.PropsWithChildren<{className?:string;role?:string;ariaLabel?:string}>>=({children,className='',role,ariaLabel})=> (<div role={role} aria-label={ariaLabel} className={`glass p-4 md:p-6 ${className}`}>{children}</div>)
