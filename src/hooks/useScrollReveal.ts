/**
 * @module useScrollReveal
 * @description 诶小记(Ajee) AI记账APP落地页 - 滚动淡入动画自定义 Hook
 * @description 使用 IntersectionObserver API 实现元素进入视口时的淡入动画效果。
 *              当目标元素进入视口时，自动添加 'visible' 类名触发 CSS 过渡动画。
 *
 * @example
 * ```tsx
 * import { useScrollReveal } from '../hooks/useScrollReveal';
 *
 * function FeatureCard() {
 *   const ref = useScrollReveal();
 *
 *   return (
 *     <div ref={ref} className="fade-in">
 *       <h3>功能标题</h3>
 *       <p>功能描述</p>
 *     </div>
 *   );
 * }
 * ```
 */

import { useRef, useEffect } from 'react';

/**
 * useScrollReveal - 滚动淡入动画 Hook
 * @description 创建一个 ref 并绑定 IntersectionObserver，当元素进入视口时添加 'visible' 类。
 *              元素需要同时拥有 'fade-in' CSS 类才能看到动画效果。
 *
 * @param {string} [className='visible'] - 元素进入视口时添加的 CSS 类名，默认为 'visible'
 * @param {number} [threshold=0.1] - IntersectionObserver 的触发阈值，取值 0~1，
 *   表示元素可见比例达到多少时触发。0.1 表示元素 10% 可见时触发
 * @param {string} [rootMargin='0px 0px -50px 0px'] - 观察区域的外边距，
 *   负值表示提前触发。'0px 0px -50px 0px' 表示距离视口底部 50px 时触发
 *
 * @returns {React.RefObject<T | null>} 返回一个 ref 对象，需要绑定到目标 DOM 元素上
 *
 * @example
 * ```tsx
 * // 基础用法 - 使用默认配置
 * const ref = useScrollReveal();
 * return <div ref={ref} className="fade-in">内容</div>;
 * ```
 *
 * @example
 * ```tsx
 * // 自定义配置 - 元素 30% 可见时触发，添加自定义类名
 * const ref = useScrollReveal('my-visible', 0.3, '0px');
 * return <div ref={ref} className="fade-in">内容</div>;
 * ```
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  className: string = 'visible',
  threshold: number = 0.1,
  rootMargin: string = '0px 0px -50px 0px'
): React.RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    /**
     * IntersectionObserver 回调函数
     * @description 当被观察元素的可见性发生变化时触发
     * @param entries - 观察到的元素列表
     */
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // 元素进入视口，添加 visible 类触发淡入动画
            entry.target.classList.add(className);
            // 动画触发后停止观察，避免重复触发
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    // 开始观察目标元素
    observer.observe(element);

    // 清理函数：组件卸载时停止观察
    return () => {
      observer.unobserve(element);
    };
  }, [className, threshold, rootMargin]);

  return ref;
}

export default useScrollReveal;
