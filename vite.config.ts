import { defineConfig  } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:'/ricardo-y-morteo-p/',
  plugins: [react()],
})
