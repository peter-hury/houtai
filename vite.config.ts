import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

//拼接路径
const resolve = (p: string) => path.resolve(process.cwd(), p)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    jsxImportSource: '@emotion/react',
  })],
  resolve: {
    alias: {
      '@modules': resolve('./modules'),
      '@src': resolve('./src'),
    }
  }
})
