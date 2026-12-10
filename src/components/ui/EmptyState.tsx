import { cn } from '@/lib/utils';
import { Button } from './Button';
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      {icon && (
        <div className="mb-4 text-text-muted" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-serif font-semibold text-text mb-2">
        {title}
      </h3>
      <p className="text-text-secondary max-w-sm mb-6">
        {description}
      </p>
      {action && (
        <a href={action.href}>
          <Button variant="primary">{action.label}</Button>
        </a>
      )}
    </div>
  );
}
