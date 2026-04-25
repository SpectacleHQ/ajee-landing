/**
 * @module types
 * @description 诶小记(Ajee) AI记账APP落地页 - 全局 TypeScript 类型定义
 */

/**
 * 功能卡片数据结构
 * @description 用于展示产品核心功能的卡片组件
 */
export interface FeatureItem {
  /** 功能唯一标识符 */
  id: string;
  /** 功能图标（emoji 或图标类名） */
  icon: string;
  /** 图标背景色（CSS 颜色值） */
  iconBg: string;
  /** 功能标题 */
  title: string;
  /** 功能详细描述 */
  description: string;
}

/**
 * 工作流程步骤数据结构
 * @description 用于展示产品使用流程的步骤组件
 */
export interface WorkflowStep {
  /** 步骤序号（从 1 开始） */
  id: number;
  /** 步骤标题 */
  title: string;
  /** 步骤详细描述 */
  description: string;
}

/**
 * 数据统计指标数据结构
 * @description 用于展示产品关键数据指标的统计组件
 */
export interface StatItem {
  /** 统计数值（如 "100万+"） */
  value: string;
  /** 统计指标标签（如 "活跃用户"） */
  label: string;
}

/**
 * 用户评价数据结构
 * @description 用于展示真实用户评价的推荐组件
 */
export interface Testimonial {
  /** 用户姓名 */
  name: string;
  /** 用户角色/职业 */
  role: string;
  /** 用户头像 URL */
  avatar: string;
  /** 评分（1-5） */
  rating: number;
  /** 评价内容 */
  text: string;
}

/**
 * 导航链接数据结构
 * @description 用于顶部导航栏和页脚链接
 */
export interface NavLink {
  /** 链接显示文本 */
  label: string;
  /** 链接目标地址 */
  href: string;
  /** 是否为 CTA（行动号召）按钮样式，默认 false */
  isCta?: boolean;
}

/**
 * 按钮变体类型
 * @description 控制按钮的视觉风格
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

/**
 * 按钮尺寸类型
 * @description 控制按钮的大小
 */
export type ButtonSize = 'sm' | 'md' | 'lg';
