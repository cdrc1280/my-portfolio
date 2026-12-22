import { cn } from '@/lib/utils';

/**
 * Mono caps label above a title: `// about`, or `[03] projects` when `numbered` (the number comes from the
 * `section` CSS counter that the public layout resets, so sections number themselves in page order).
 */
export function SectionLabel({
    children,
    numbered = false,
    className,
}: {
    children: string;
    numbered?: boolean;
    className?: string;
}) {
    return (
        <p className={cn('font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase', className)}>
            {numbered ? (
                <span aria-hidden className="text-primary">
                    [
                    <span className="[counter-increment:section] before:content-[counter(section,decimal-leading-zero)]" />
                    ]{'\u00a0\u00a0'}
                </span>
            ) : (
                <span aria-hidden className="text-primary">
                    {'//\u00a0'}
                </span>
            )}
            {children}
        </p>
    );
}
