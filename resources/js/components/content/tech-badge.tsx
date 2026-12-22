import { cn } from '@/lib/utils';

/** A technology as a small spec tag: mono caps, square hairline box, muted text. */
export function TechBadge({ children, className }: { children: string; className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center border border-border-strong/60 px-1.5 py-0.5 font-mono text-[11px] tracking-wide whitespace-nowrap text-muted-foreground uppercase',
                className,
            )}
        >
            {children}
        </span>
    );
}

/** A wrapping list of TechBadges. */
export function TechBadgeList({
    items,
    label = 'Technologies',
    className,
}: {
    items: string[];
    label?: string;
    className?: string;
}) {
    if (items.length === 0) {
        return null;
    }

    return (
        <ul className={cn('flex flex-wrap gap-1.5', className)} aria-label={label}>
            {items.map((item) => (
                <li key={item}>
                    <TechBadge>{item}</TechBadge>
                </li>
            ))}
        </ul>
    );
}
