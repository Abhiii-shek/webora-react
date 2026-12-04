import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// './' lets the build work on GitHub Pages under /webora-studios/
export default defineConfig({ base: './', plugins: [react()] })
