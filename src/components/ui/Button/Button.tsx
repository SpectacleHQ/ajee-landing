/**
 * @file Button.tsx
 * @description 通用按钮组件，支持多种变体、尺寸，可渲染为按钮或链接。
 * @author Ajee Landing Team
 */

import React from 'react';
import styles from './Button.module.css';

/**
 * 按钮视觉变体类型
 * - primary: 暖橙背景白字（主操作）
 * - secondary: 白色背景深色字+边框（次要操作）
 * - ghost: 透明背景（轻量操作）
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

/**
 * 按钮尺寸类型
 * - sm: 小号
 * - md: 中号（默认）
 * - lg: 大号
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * 按钮组件 Props 类型
 */
export interface ButtonProps {
  /** 按钮视觉变体，默认 'primary' */
  variant?: ButtonVariant;
  /** 按钮尺寸，默认 'md' */
  size?: ButtonSize;
  /** 按钮内容 */
  children: React.ReactNode;
  /** 自定义 CSS 类名 */
  className?: string;
  /** 点击事件回调 */
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  /** 链接地址，有值时渲染为 <a> 标签 */
  href?: string;
  /** 是否禁用 */
  disabled?: boolean;
}

/**
 * 通用按钮组件
 *
 * 根据 `href` 是否存在决定渲染为 `<a>` 或 `<button>`。
 * 通过 `variant` 和 `size` 动态拼接样式类名。
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="lg" onClick={() => alert('clicked')}>
 *   立即开始
 * </Button>
 *
 * <Button href="/pricing" variant="secondary">
 *   查看价格
 * </Button>
 * ```
 */
const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  onClick,
  href,
  disabled = false,
}) => {
  /** 动态拼接 className */
  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /** 渲染为链接 */
  if (href) {
    return (
      <a
        href={href}
        className={classNames}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  /** 渲染为按钮 */
  return (
    <button
      type="button"
      className={classNames}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
