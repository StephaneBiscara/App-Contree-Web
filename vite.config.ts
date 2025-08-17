import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath, URL } from 'node:url'
export default defineConfig({ resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }, plugins:[ react(), VitePWA({ registerType:'autoUpdate', workbox:{ navigateFallback:'index.html' }, manifest:{ name:'Contrée', short_name:'Contree', start_url:'/', display:'standalone', theme_color:'#0B1020', background_color:'#0B1020', icons:[{src:'/icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icons/icon-512.png',sizes:'512x512',type:'image/png'}] } }) ] })