/**
 * @file StatItem.tsx
 * @description 统计项子组件 - 展示单个数据指标
 */

import React from 'react';
import type { StatItem as StatItemType } from '@/types';
import styles from './Stats.module.css';

/**
 * 统计项 Props 类型
 */
interface StatItemProps {
  /** 统计数据项 */
  stat: StatItemType;
}

/**
 * 统计项组件
 *
 * 渲染单个数据指标，包含：
 * - 大数字（橙色高亮）
 * - 指标标签
 */
const StatItem: React.FC<StatItemProps> = ({ stat }) => {
  return (
    <div className={styles.statItem}>
      {/* 统计数值 */}
      <h3 className={styles.statValue}>{stat.value}</h3>
      {/* 统计标签 */}
      <p className={styles.statLabel}>{stat.label}</p>
    </div>
  );
};

export default StatItem;
