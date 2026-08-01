import * as React from 'react';
import { cn } from '@/lib/utils';
export const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn('rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-glow backdrop-blur', className)} {...props} />;
