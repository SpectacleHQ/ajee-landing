/**
 * @module Navbar
 * @description 固定顶部导航栏组件
 *
 * 该组件提供网站顶部的固定导航栏，包含品牌标识、导航链接和 CTA 按钮。
 * 当用户向下滚动页面时，导航栏会添加背景模糊效果，提升视觉层次感。
 *
 * @example
 * ```tsx
 * import { Navbar } from '@/components/layout/Navbar';
 *
 * function App() {
 *   return <Navbar />;
 * }
 * ```
 */

import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '@/data/content';
import styles from './Navbar.module.css';

/**
 * 导航栏组件
 *
 * 使用 React.FC 类型定义，包含以下功能：
 * - 固定在页面顶部
 * - 监听滚动事件，滚动超过阈值后添加背景模糊效果
 * - 渲染品牌 Logo（渐变橙色方块 + A 字母）、品牌名、导航链接列表和 CTA 按钮
 */
const Navbar: React.FC = () => {
  /** 滚动状态：是否已滚动超过阈值 */
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    /**
     * 滚动事件处理函数
     * 当页面滚动超过 50px 时，设置 scrolled 为 true
     */
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };

    /** 添加滚动事件监听器 */
    window.addEventListener('scroll', handleScroll);

    /** 清理函数：移除滚动事件监听器，防止内存泄漏 */
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      {/* 品牌区域：Logo + 品牌名 */}
      <a href="#" className={styles.brand}>
        {/* 渐变橙色圆角方块 Logo，内含字母 A */}
        <div className={styles.logo}>A</div>
        {/* 品牌名称文本 */}
        <span className={styles.brandText}>诶小记</span>
      </a>

      {/* 导航链接列表 */}
      <ul className={styles.links}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`${styles.link} ${link.isCta ? styles.cta : ''}`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
