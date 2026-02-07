import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-primary', className)}>
      <BrainCircuit className="h-full w-auto" />
      <span className="font-headline text-2xl font-bold">PrepBIX</span>
    </div>
  );
}
