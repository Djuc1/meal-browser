import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createAiRecipeHandler } from './server/aiRecipe.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const aiRecipeHandler = createAiRecipeHandler(env)

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'ai-recipe-api',
        configureServer(server) {
          server.middlewares.use('/api/ai-recipe', aiRecipeHandler)
        },
        configurePreviewServer(server) {
          server.middlewares.use('/api/ai-recipe', aiRecipeHandler)
        },
      },
    ],
    server: {
      port: 3000,
    },
  }
})
