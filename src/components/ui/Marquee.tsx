import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';
import { PauseButton } from '@/components/ui/PauseButton';

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  repeat?: number;
  allowScroll?: boolean;
  /** Describes the moving content, used for the pause button and scroll region. */
  label?: string;
  children: React.ReactNode;
}

const MarqueeCopyContext = createContext(false);

/** True inside the visual duplicates, which must stay out of the tab order. */
export const useIsMarqueeCopy = () => useContext(MarqueeCopyContext);

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  allowScroll = false,
  label = 'moving content',
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-2">
      <div
        {...props}
        {...(allowScroll ? { tabIndex: 0, role: 'region', 'aria-label': label } : {})}
        className={cn(
          'group flex w-full p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
          allowScroll ? 'overflow-x-auto overflow-y-hidden' : 'overflow-hidden',
          vertical ? 'flex-col' : 'flex-row',
          className
        )}
      >
        {Array(repeat)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              aria-hidden={i > 0 || undefined}
              style={paused ? { animationPlayState: 'paused' } : undefined}
              className={cn(
                'flex shrink-0 justify-around [gap:var(--gap)]',
                vertical ? 'animate-marquee-vertical flex-col' : 'animate-marquee flex-row',
                pauseOnHover && 'group-hover:[animation-play-state:paused]',
                'group-focus-within:[animation-play-state:paused]',
                reverse && '[animation-direction:reverse]'
              )}
            >
              <MarqueeCopyContext.Provider value={i > 0}>{children}</MarqueeCopyContext.Provider>
            </div>
          ))}
      </div>
      <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label={label} className="relative z-10" />
    </div>
  );
}
