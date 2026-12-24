import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

export interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  variant?: 'up' | 'fade' | 'scale';
  className?: string;
}

export function Reveal({
  children,
  delayMs = 0,
  variant = 'up',
  className = '',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default Reveal;
