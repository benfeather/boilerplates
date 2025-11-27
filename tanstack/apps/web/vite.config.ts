import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { createViteConfig } from '@workspace/config/vite/base'
import { nitro } from 'nitro/vite'

export default createViteConfig({
  plugins: [
    devtools(),
    nitro({
      config: {
        output: {
          dir: 'dist',
        },
      },
    }),
    tanstackStart(),
  ],
})
