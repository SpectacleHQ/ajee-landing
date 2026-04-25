/**
 * @file Section.tsx
 * @description 通用区块容器组件，包含标题区域和内容插槽，支持滚动淡入动画。
 * @author Ajee Landing Team
 */

import React from 'react';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import styles from './Section.module.css';

/**
 * 区块组件 Props 类型
 */
export interface SectionProps {
  /** 区块 ID，用于锚点跳转 */
  id?: string;
  /** 区块大标题 */
  title?: string;
  /** 区块副标题/描述文字 */
  subtitle?: string;
  /** 标签文字（标题上方的胶囊标签） */
  tag?: string;
  /** 区块内容 */
  children: React.ReactNode;
  /** 自定义 CSS 类名 */
  className?: string;
  /** 区块变体：default（默认白色）或 warm（暖色背景） */
  variant?: 'default' | 'warm';
}

/**
 * 通用区块容器组件
 *
 * 渲染一个 `<section>` 标签，包含：
 * - 可选的 section-header（tag + h2 标题 + p 副标题）
 * - children 内容区域
 *
 * 使用 `useScrollReveal` 实现滚动进入视口时的淡入动画。
 *
 * @example
 * ```tsx
 * <Section id="features" tag="核心功能" title="为什么选择我们" subtitle="一站式解决方案">
 *   <FeatureCards />
 * </Section>
 * ```
 */
const Section: React.FC<SectionProps> = ({
  id,
  title,
  subtitle,
  tag,
  children,
  className = '',
  variant = 'default',
}) => {
  /** 滚动淡入 ref */
  const sectionRef = useScrollReveal();

  /** 动态拼接 className */
  const classNames = [
    styles.section,
    variant === 'warm' ? styles.warm : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section id={id} ref={sectionRef} className={classNames}>
      {/* 区块头部：标签 + 标题 + 副标题 */}
      {(tag || title || subtitle) && (
        <div className={styles.header}>
          {tag && <span className={styles.tag}>{tag}</span>}
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}

      {/* 区块内容 */}
      {children}
    </section>
  );
};

export default Section;
