import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
export const Badge = ({ className, children }: { className?: string; children: ReactNode }) => <span className={cn('rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200', className)}>{children}</span>;
