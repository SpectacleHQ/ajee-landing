/**
 * @module content
 * @description 诶小记(Ajee) AI记账APP落地页 - 页面文案数据
 * @description 所有页面可见的文案内容集中管理，便于维护和国际化
 */

import type {
  NavLink,
  FeatureItem,
  WorkflowStep,
  StatItem,
  Testimonial,
} from '../types';

/**
 * 导航栏链接数据
 * @description 顶部导航栏的菜单项，包含主菜单和 CTA 按钮
 */
export const NAV_LINKS: NavLink[] = [
  { label: '功能', href: '#features' },
  { label: '使用流程', href: '#workflow' },
  { label: '用户评价', href: '#testimonials' },
  { label: '立即体验', href: '#cta', isCta: true },
];

/**
 * Hero 区域文案数据
 * @description 页面首屏大标题区域的文案内容
 */
export const HERO_CONTENT = {
  /** 顶部徽章文字 */
  badge: '✨ AI 驱动的智能记账',
  /** 主标题 */
  title: '让记账变得',
  /** 标题中的高亮关键词 */
  highlightWord: '简单又有趣',
  /** 副标题描述 */
  subtitle: '诶小记用 AI 技术自动识别消费场景，一句话就能记账，再也不用手动分类。智能分析你的消费习惯，帮你轻松管理每一笔开支。',
  /** 主按钮文字 */
  primaryCta: '免费开始记账',
  /** 次按钮文字 */
  secondaryCta: '了解更多',
};

/**
 * 功能卡片数据
 * @description 产品核心功能展示区的 6 张功能卡片
 */
export const FEATURES: FeatureItem[] = [
  {
    id: 'ai-recognize',
    icon: '🤖',
    iconBg: '#FFF4EC',
    title: 'AI 智能识别',
    description: '拍照或语音输入，AI 自动识别金额、类别和商家，记账只需 3 秒。',
  },
  {
    id: 'auto-categorize',
    icon: '📊',
    iconBg: '#E8F5E9',
    title: '自动分类',
    description: '智能学习你的消费习惯，自动将每笔消费归入正确的类别。',
  },
  {
    id: 'voice-input',
    icon: '🎤',
    iconBg: '#E3F2FD',
    title: '语音记账',
    description: '说一句"午餐花了 35 块"，AI 立刻帮你记录，解放双手。',
  },
  {
    id: 'budget-alert',
    icon: '🔔',
    iconBg: '#FFF3E0',
    title: '预算提醒',
    description: '设定月度预算，超支前及时提醒，帮你养成良好的消费习惯。',
  },
  {
    id: 'report',
    icon: '📈',
    iconBg: '#F3E5F5',
    title: '智能报表',
    description: '自动生成月度、年度消费报告，直观了解钱花在了哪里。',
  },
  {
    id: 'security',
    icon: '🔒',
    iconBg: '#E0F7FA',
    title: '安全隐私',
    description: '银行级数据加密，你的财务数据只属于你自己，安全无忧。',
  },
];

/**
 * 使用流程步骤数据
 * @description 展示产品使用流程的 3 个步骤
 */
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    title: '下载注册',
    description: '在应用商店搜索"诶小记"，一键下载并快速注册，30 秒即可完成。',
  },
  {
    id: 2,
    title: '语音/拍照记账',
    description: '打开 APP，用语音说一句话或拍张小票，AI 自动帮你完成记账。',
  },
  {
    id: 3,
    title: '查看分析报告',
    description: '随时查看智能消费分析报告，了解消费趋势，优化理财计划。',
  },
];

/**
 * 数据统计指标
 * @description 展示产品关键数据的 4 个统计指标
 */
export const STATS: StatItem[] = [
  { value: '100万+', label: '活跃用户' },
  { value: '5000万+', label: '累计记账笔数' },
  { value: '3秒', label: '平均记账时间' },
  { value: '99.5%', label: '识别准确率' },
];

/**
 * 用户评价数据
 * @description 展示 3 条真实用户评价
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: '小明',
    role: '自由职业者',
    avatar: '',
    rating: 5,
    text: '用了诶小记之后，再也不用翻账单手动分类了！语音记账太方便了，做饭的时候说一句话就记好了。',
  },
  {
    name: '小红',
    role: '大学生',
    avatar: '',
    rating: 5,
    text: '作为学生党，预算管理很重要。诶小记的预算提醒功能帮我控制了每月的生活费，再也不会月光了！',
  },
  {
    name: '张经理',
    role: '产品经理',
    avatar: '',
    rating: 5,
    text: 'AI 识别真的很准确，连外卖平台的满减优惠都能自动计算。月度报表一目了然，推荐给所有想理财的朋友。',
  },
];

/**
 * CTA（行动号召）区域文案
 * @description 页面底部引导用户下载使用的文案
 */
export const CTA_CONTENT = {
  /** CTA 标题 */
  title: '开始你的智能记账之旅',
  /** CTA 副标题 */
  subtitle: '加入 100 万+ 用户，用 AI 让记账变得简单又高效',
  /** 主按钮文字 */
  primaryCta: '立即下载',
  /** 次按钮文字 */
  secondaryCta: '查看功能介绍',
};

/**
 * 页脚内容数据
 * @description 页面底部页脚的品牌信息和链接
 */
export const FOOTER_CONTENT = {
  /** 品牌名称 */
  brandName: '诶小记',
  /** 版权声明 */
  copyright: '© 2024 诶小记 Ajee. All rights reserved.',
  /** 页脚链接列表 */
  links: [
    { label: '隐私政策', href: '/privacy' },
    { label: '用户协议', href: '/terms' },
    { label: '联系我们', href: '/contact' },
    { label: '帮助中心', href: '/help' },
  ],
};
