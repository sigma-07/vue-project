import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 仅保留核心 Vue 插件，删除所有 devtools 相关代码
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 可选：关闭报错覆盖层，提升体验
  server: {
    hmr: {
      overlay: false,
    },
  },
})
