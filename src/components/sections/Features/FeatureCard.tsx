/**
 * @file FeatureCard.tsx
 * @description 功能卡片子组件 - 展示单个产品功能的卡片
 */

import React from 'react';
import type { FeatureItem } from '@/types';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './FeatureCard.module.css';

/**
 * 功能卡片 Props 类型
 */
interface FeatureCardProps {
  /** 功能数据项 */
  feature: FeatureItem;
}

/**
 * 功能卡片组件
 *
 * 渲染单个功能卡片，包含：
 * - 带背景色的图标
 * - 功能标题
 * - 功能描述
 *
 * 使用 useScrollReveal 实现滚动淡入动画。
 */
const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
  /** 滚动淡入动画 ref */
  const cardRef = useScrollReveal();

  return (
    <div ref={cardRef} className={`${styles.card} fade-in`}>
      {/* 功能图标：带自定义背景色的圆形容器 */}
      <div
        className={styles.icon}
        style={{ backgroundColor: feature.iconBg }}
      >
        {feature.icon}
      </div>

      {/* 功能标题 */}
      <h3 className={styles.title}>{feature.title}</h3>

      {/* 功能描述 */}
      <p className={styles.description}>{feature.description}</p>
    </div>
  );
};

export default FeatureCard;
