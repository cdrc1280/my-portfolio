import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BentoTileProps = {
    title: string;
    icon?: LucideIcon;
    /** Right side of the header (a link or small control). */
    action?: ReactNode;
    className?: string;
    children: ReactNode;
};

/** A dashboard tile: hairline box with a mono caps title bar. Size it with grid span classes. */
export function BentoTile({ title, icon: Icon, action, className, children }: BentoTileProps) {
    return (
        <section
            aria-label={title}
            className={cn('flex min-w-0 flex-col border border-border bg-card text-card-foreground', className)}
        >
            <header className="flex min-h-10 items-center justify-between gap-3 border-b border-border px-5 py-2">
                <h2 className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] uppercase">
                    {Icon && <Icon className="size-4 text-muted-foreground" aria-hidden />}
                    {title}
                </h2>
                {action}
            </header>
            <div className="min-w-0 flex-1 p-5">{children}</div>
        </section>
    );
}
