import { BookMarked } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center size-10 bg-primary text-primary-foreground rounded-lg", className)}>
      <BookMarked className="size-6" />
    </div>
  );
}
