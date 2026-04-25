/**
 * @file TestimonialCard.tsx
 * @description 评价卡片子组件 - 展示单条用户评价
 */

import React from 'react';
import type { Testimonial } from '@/types';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './TestimonialCard.module.css';

/**
 * 评价卡片 Props 类型
 */
interface TestimonialCardProps {
  /** 用户评价数据 */
  testimonial: Testimonial;
}

/**
 * 评价卡片组件
 *
 * 渲染单条用户评价，包含：
 * - 星级评分（★ 符号）
 * - 评价文字内容
 * - 用户信息（头像 + 姓名 + 角色）
 */
const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  /** 滚动淡入动画 ref */
  const cardRef = useScrollReveal();

  /**
   * 生成星级评分的星星字符串
   * @returns 由 ★ 组成的评分字符串
   */
  const renderStars = (): string => {
    return '★'.repeat(testimonial.rating);
  };

  return (
    <div ref={cardRef} className={`${styles.card} fade-in`}>
      {/* 星级评分 */}
      <div className={styles.stars}>{renderStars()}</div>

      {/* 评价文字 */}
      <p className={styles.text}>"{testimonial.text}"</p>

      {/* 用户信息 */}
      <div className={styles.author}>
        {/* 用户头像：渐变背景圆形 */}
        <div className={styles.avatar}>
          {testimonial.avatar ? (
            <img src={testimonial.avatar} alt={testimonial.name} />
          ) : (
            <span>{testimonial.name[0]}</span>
          )}
        </div>
        {/* 用户姓名和角色 */}
        <div>
          <div className={styles.name}>{testimonial.name}</div>
          <div className={styles.role}>{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
