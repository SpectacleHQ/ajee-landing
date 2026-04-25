/**
 * @file App.tsx
 * @description 应用根组件 - 组合所有页面区块
 *
 * 诶小记(Ajee) AI记账APP宣传落地页的根组件。
 * 按照页面从上到下的顺序组合所有区块组件。
 */

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Workflow from '@/components/sections/Workflow';
import Stats from '@/components/sections/Stats';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/layout/Footer';

/**
 * 应用根组件
 *
 * 页面结构（从上到下）：
 * 1. Navbar - 固定顶部导航栏
 * 2. Hero - 首屏展示区
 * 3. Features - 核心功能展示
 * 4. Workflow - 使用流程
 * 5. Stats - 数据统计
 * 6. Testimonials - 用户评价
 * 7. CTA - 行动号召
 * 8. Footer - 页脚
 */
const App: React.FC = () => {
  return (
    <>
      {/* 固定顶部导航栏 */}
      <Navbar />

      {/* 首屏展示区：品牌标语 + 手机模拟器 */}
      <Hero />

      {/* 核心功能展示：6 张功能卡片 */}
      <Features />

      {/* 使用流程：3 步完成记账 */}
      <Workflow />

      {/* 数据统计：关键指标展示 */}
      <Stats />

      {/* 用户评价：3 条真实反馈 */}
      <Testimonials />

      {/* 行动号召：引导下载 */}
      <CTA />

      {/* 页脚：品牌信息 + 链接 */}
      <Footer />
    </>
  );
};

export default App;
