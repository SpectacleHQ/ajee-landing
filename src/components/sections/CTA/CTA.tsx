/**
 * @file CTA.tsx
 * @description 行动号召组件 - 引导用户下载使用
 */

import React from 'react';
import { CTA_CONTENT } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './CTA.module.css';

/**
 * 行动号召组件
 *
 * 渲染页面底部的 CTA 区域，包含：
 * - 标题
 * - 副标题
 * - App Store 和 Google Play 下载按钮
 */
const CTA: React.FC = () => {
  /** 滚动淡入动画 ref */
  const ctaRef = useScrollReveal();

  return (
    <section id="cta" className={styles.ctaSection}>
      <div ref={ctaRef} className={`${styles.ctaContent} fade-in`}>
        {/* CTA 标题 */}
        <h2 className={styles.title}>{CTA_CONTENT.title}</h2>

        {/* CTA 副标题 */}
        <p className={styles.subtitle}>{CTA_CONTENT.subtitle}</p>

        {/* 下载按钮组 */}
        <div className={styles.buttons}>
          <a href="#" className={styles.btnPrimary}>
            🍎 App Store 下载
          </a>
          <a href="#" className={styles.btnDark}>
            🤖 Google Play 下载
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
