/**
 * @file Stats.tsx
 * @description 数据统计组件 - 展示产品关键数据指标
 */

import React from 'react';
import { STATS } from '@/data/content';
import StatItem from './StatItem';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Stats.module.css';

/**
 * 数据统计组件
 *
 * 渲染 4 个关键数据指标的网格布局。
 * 每个指标包含大数字和标签文字。
 */
const Stats: React.FC = () => {
  /** 滚动淡入动画 ref */
  const statsRef = useScrollReveal();

  return (
    <section className={styles.statsSection}>
      <div ref={statsRef} className={`${styles.statsGrid} fade-in`}>
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
};

export default Stats;
