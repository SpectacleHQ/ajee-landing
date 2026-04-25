/**
 * @file Features.tsx
 * @description 功能展示组件 - 展示产品核心功能的 6 张卡片网格
 */

import React from 'react';
import { FEATURES } from '@/data/content';
import Section from '@/components/ui/Section';
import FeatureCard from './FeatureCard';
import styles from './Features.module.css';

/**
 * 功能展示组件
 *
 * 使用 Section 组件包裹，渲染 3 列网格的功能卡片。
 * 每张卡片展示一个核心功能：图标、标题和描述。
 */
const Features: React.FC = () => {
  return (
    <Section
      id="features"
      tag="核心功能"
      title="不只是记账，更是你的财务助手"
      subtitle="诶小记结合 AI 智能与传统记账，让每一笔收支都清清楚楚"
    >
      <div className={styles.grid}>
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </Section>
  );
};

export default Features;
