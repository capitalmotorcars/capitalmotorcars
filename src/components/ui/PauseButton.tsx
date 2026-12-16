import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PauseButtonProps {
  paused: boolean;
  onToggle: () => void;
  /** What is moving, e.g. "brand logos". Completes "Pause …" / "Play …". */
  label: string;
  className?: string;
}

/** Lets visitors stop auto-moving content (WCAG 2.2.2 Pause, Stop, Hide). */
export function PauseButton({ paused, onToggle, label, className }: PauseButtonProps) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}
      className={cn(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-input bg-background text-foreground transition-colors hover:bg-muted motion-reduce:hidden',
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
    </button>
  );
}
