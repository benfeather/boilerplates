import { cwd, env } from 'node:process'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type UserConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

type ViteConfigOptions = {
  plugins?: UserConfig['plugins']
}

const { PORT = '3000' } = env
const ROOT = cwd()

export function createViteConfig(options: ViteConfigOptions) {
  const { plugins = [] } = options

  const config = defineConfig({
    build: {
      outDir: `${ROOT}/dist`,
      reportCompressedSize: true,
    },
    plugins: [
      tsconfigPaths({
        projects: [`${ROOT}/tsconfig.json`],
      }),

      tailwind(),

      ...plugins,

      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
    ],
    server: {
      port: Number(PORT),
    },
  })

  return config
}
