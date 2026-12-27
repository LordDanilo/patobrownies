import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
}

export function SectionHeader({ eyebrow, title, description, id }: SectionHeaderProps) {
  return (
    <header className="section-header" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-header__desc">{description}</p>}
    </header>
  );
}
