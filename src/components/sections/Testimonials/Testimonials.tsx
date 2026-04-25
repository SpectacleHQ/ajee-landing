/**
 * @file Testimonials.tsx
 * @description 用户评价组件 - 展示真实用户评价
 */

import React from 'react';
import { TESTIMONIALS } from '@/data/content';
import Section from '@/components/ui/Section';
import TestimonialCard from './TestimonialCard';
import styles from './Testimonials.module.css';

/**
 * 用户评价组件
 *
 * 使用 Section 组件包裹，渲染 3 列网格的用户评价卡片。
 */
const Testimonials: React.FC = () => {
  return (
    <Section
      id="testimonials"
      tag="用户评价"
      title="他们都在用诶小记"
      subtitle="来自真实用户的反馈"
    >
      <div className={styles.grid}>
        {TESTIMONIALS.map((testimonial) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
