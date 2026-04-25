/**
 * @file main.tsx
 * @description 应用入口文件
 *
 * React 应用的入口点，使用 createRoot API 渲染根组件。
 * 导入全局样式文件（global.css 已包含 variables.css），启用 StrictMode 开发模式。
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';

/**
 * 应用入口
 *
 * 使用 React 18+ 的 createRoot API 渲染应用。
 * StrictMode 会在开发模式下启用额外的检查和警告。
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
