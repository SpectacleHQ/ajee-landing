/**
 * @file vite.config.ts
 * @description Vite 构建工具配置文件
 * @description 配置 React 插件和路径别名，支持 @/ 导入 src 目录下的模块
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  /** 路径别名配置：@ 指向 src 目录 */
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})
