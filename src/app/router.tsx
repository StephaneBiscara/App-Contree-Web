import React from'react';import{createBrowserRouter,RouterProvider}from'react-router-dom';import{HomeScreen}from'@/screens/HomeScreen';import{GamesHistoryScreen}from'@/screens/GamesHistoryScreen'
const Root:React.FC<React.PropsWithChildren>=({children})=>(<div className='min-h-dvh max-w-3xl mx-auto p-4 md:p-8'><div className='fixed inset-0 -z-10 pointer-events-none' aria-hidden><div className='absolute inset-0 opacity-40' style={{background:'radial-gradient(1200px 600px at 80% -10%, rgba(139,92,246,.5), rgba(34,211,238,.15) 40%, transparent 70%)'}}/></div>{children}</div>)
const router=createBrowserRouter([{path:'/',element:<Root><HomeScreen/></Root>},{path:'/history',element:<Root><GamesHistoryScreen/></Root>}])
export const AppRouter=()=> <RouterProvider router={router} />
