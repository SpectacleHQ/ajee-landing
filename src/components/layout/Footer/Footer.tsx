/**
 * @module Footer
 * @description 页脚组件
 *
 * 该组件提供网站底部的页脚区域，包含品牌标识、链接列表和版权信息。
 * 使用深色背景与页面其他部分形成视觉对比。
 *
 * @example
 * ```tsx
 * import { Footer } from '@/components/layout/Footer';
 *
 * function App() {
 *   return <Footer />;
 * }
 * ```
 */

import React from 'react';
import { FOOTER_CONTENT } from '@/data/content';
import styles from './Footer.module.css';

/**
 * 页脚组件
 *
 * 渲染网站底部区域，包含：
 * - 品牌区域（Logo + 品牌名）
 * - 链接列表（隐私政策、用户协议等）
 * - 底部版权信息
 */
const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      {/* 页脚主要内容区域：品牌区 + 链接列表 */}
      <div className={styles.content}>
        {/* 品牌区域：Logo 和品牌名 */}
        <div className={styles.brand}>
          <div className={styles.logo}>A</div>
          <span className={styles.brandText}>{FOOTER_CONTENT.brandName}</span>
        </div>

        {/* 链接列表区域 */}
        <ul className={styles.links}>
          {FOOTER_CONTENT.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* 底部版权信息区域 */}
      <div className={styles.bottom}>
        <p className={styles.copyright}>{FOOTER_CONTENT.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
