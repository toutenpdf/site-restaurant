import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['aee60701-2a6d-4c1b-9711-e40c2b8a557f-00-12hme1qyp9ud.picard.replit.dev'],
  },
})
