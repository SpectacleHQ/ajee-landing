/**
 * @file Workflow.tsx
 * @description 工作流程组件 - 展示产品使用流程的 3 个步骤
 */

import React from 'react';
import { WORKFLOW_STEPS } from '@/data/content';
import Section from '@/components/ui/Section';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Workflow.module.css';

/**
 * 工作流程组件
 *
 * 使用 Section 组件包裹，渲染 3 个使用步骤。
 * 每个步骤包含编号圆圈、标题和描述，步骤之间有箭头连接。
 */
const Workflow: React.FC = () => {
  /** 滚动淡入动画 ref */
  const stepsRef = useScrollReveal();

  return (
    <Section
      id="workflow"
      tag="使用流程"
      title="三步完成记账"
      subtitle="像和朋友聊天一样简单"
      variant="warm"
    >
      <div ref={stepsRef} className={`${styles.stepsContainer} fade-in`}>
        {WORKFLOW_STEPS.map((step, index) => (
          <React.Fragment key={step.id}>
            {/* 单个步骤 */}
            <div className={styles.step}>
              {/* 步骤编号圆圈：渐变橙色背景 */}
              <div className={styles.stepNumber}>{step.id}</div>
              {/* 步骤标题 */}
              <h3 className={styles.stepTitle}>{step.title}</h3>
              {/* 步骤描述 */}
              <p className={styles.stepDescription}>{step.description}</p>
            </div>

            {/* 步骤间箭头（最后一个步骤后不显示） */}
            {index < WORKFLOW_STEPS.length - 1 && (
              <div className={styles.arrow}>→</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
};

export default Workflow;
