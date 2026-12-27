import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  size?: 'md' | 'lg';
  icon?: IconName;
  /** Abre en una pestaña nueva (para enlaces externos). */
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  external = false,
  className = '',
  onClick,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`btn btn--${variant} btn--${size} ${className}`.trim()}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
      {external && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
    </a>
  );
}
