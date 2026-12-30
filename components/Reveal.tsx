import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}

/** Semantic layout wrapper; content stays server-rendered without animation JS. */
export function Reveal({ children, className, as = 'div' }: Props) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
