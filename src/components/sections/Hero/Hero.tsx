/**
 * @file Hero.tsx
 * @description Hero 首屏组件 - 页面最顶部的核心展示区域
 *
 * 包含品牌标语、副标题、CTA 按钮和聊天截图轮播。
 * 轮播展示 3 张 AI 对话记账的真实截图。
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { HERO_CONTENT } from '@/data/content';
import chatFood from '@/assets/images/chat-food.png';
import chatShopping from '@/assets/images/chat-shopping.png';
import chatIncome from '@/assets/images/chat-income.png';
import styles from './Hero.module.css';

/** 轮播图片数据 */
const SLIDES = [
  { src: chatFood, alt: '餐饮记账 - 牛肉面 ¥15' },
  { src: chatShopping, alt: '购物记账 - T恤 ¥89' },
  { src: chatIncome, alt: '收入记账 - 工资 ¥8,000' },
];

/** 轮播间隔时间（毫秒） */
const AUTO_PLAY_INTERVAL = 4000;

/**
 * Hero 首屏组件
 *
 * 渲染页面最顶部区域，包含：
 * - 顶部徽章标签
 * - 主标题（含渐变高亮关键词）
 * - 副标题描述
 * - 主/次 CTA 按钮
 * - 聊天截图轮播（3 张真实截图自动轮播）
 */
const Hero: React.FC = () => {
  /** 当前轮播索引 */
  const [current, setCurrent] = useState<number>(0);
  /** 滚动淡入动画 ref */
  const heroRef = useScrollReveal();

  /**
   * 切换到下一张幻灯片
   * 使用 useCallback 避免不必要的重渲染
   */
  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  /**
   * 自动轮播定时器
   * 组件挂载时启动，卸载时清理
   */
  useEffect(() => {
    const timer = setInterval(nextSlide, AUTO_PLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [nextSlide]);

  /**
   * 手动切换到指定幻灯片
   * @param index - 目标幻灯片索引
   */
  const goToSlide = (index: number): void => {
    setCurrent(index);
  };

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* 顶部徽章标签 */}
      <div className={styles.badge}>
        <span>✨</span> {HERO_CONTENT.badge}
      </div>

      {/* 主标题：普通文字 + 渐变高亮关键词 */}
      <h1 className={styles.title}>
        {HERO_CONTENT.title}
        <span className={styles.highlight}>{HERO_CONTENT.highlightWord}</span>
      </h1>

      {/* 副标题描述 */}
      <p className={styles.subtitle}>{HERO_CONTENT.subtitle}</p>

      {/* CTA 按钮组 */}
      <div className={styles.buttons}>
        <a href="#cta" className={styles.btnPrimary}>
          📱 {HERO_CONTENT.primaryCta}
        </a>
        <a href="#workflow" className={styles.btnSecondary}>
          {HERO_CONTENT.secondaryCta} →
        </a>
      </div>

      {/* 聊天截图轮播 */}
      <div className={styles.visual}>
        <div className={styles.phoneMockup}>
          {/* 手机顶部刘海 */}
          <div className={styles.phoneNotch} />

          {/* 截图轮播区域 */}
          <div className={styles.phoneScreen}>
            {SLIDES.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`${styles.slide} ${index === current ? styles.slideActive : ''}`}
              />
            ))}
          </div>
        </div>

        {/* 轮播指示器 */}
        <div className={styles.indicators}>
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`${styles.indicator} ${index === current ? styles.indicatorActive : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`查看${slide.alt}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
