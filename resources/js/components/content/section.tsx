import { Link } from '@inertiajs/react';
import type { InertiaLinkProps } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/content/reveal';
import { SectionLabel } from '@/components/content/section-label';
import { cn } from '@/lib/utils';

export const containers = {
    /**
     * The one layout width: header, sections and footer all share this left edge. Keep text readable
     * inside it with `measure` (or max-w-2xl on a paragraph), not by narrowing the container.
     */
    page: 'mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8',
    /** Centered reading column, for long-form article pages (blog posts) only. */
    article: 'mx-auto w-full max-w-3xl px-4 sm:px-6',
} as const;

/** Comfortable line length (~70 characters) for running text and text-heavy lists. */
export const measure = 'max-w-3xl';

/**
 * An opaque sheet over the grid backdrop with a hairline edge, so text never sits on grid lines while `bg-card`
 * boxes inside it still stand out. Add padding where it is used (usually `panelPadding`).
 */
export const surface = 'border border-border bg-background';
export const panelPadding = 'p-6 sm:p-8 lg:p-10';
/** A single spec box inside a sheet (service, habit, step); the edge turns to the accent on hover. */
export const specBox = 'border border-border bg-card p-5 transition-colors duration-150 hover:border-primary sm:p-6';
/** Mono caps action link (`All projects →`); ::before pads the tap area to touch size. */
export const actionLink =
    'group relative inline-flex shrink-0 items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-primary uppercase transition-colors duration-150 hover:text-foreground before:absolute before:inset-x-0 before:-inset-y-1.5';

type SectionProps = {
    id: string;
    label: string;
    title: string;
    description?: ReactNode;
    action?: { label: string; href: NonNullable<InertiaLinkProps['href']> };
    width?: keyof typeof containers;
    className?: string;
    children: ReactNode;
};

/** A page section on its own sheet: a title bar (numbered label, optional link), the h2 and description, then content. */
export function Section({ id, label, title, description, action, width = 'page', className, children }: SectionProps) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className={cn('scroll-mt-16', className)}>
            <div className={cn(containers[width], 'py-3 sm:py-4')}>
                <div className={surface}>
                    <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border bg-card px-6 py-2.5 sm:px-8 lg:px-10">
                        <SectionLabel numbered>{label}</SectionLabel>
                        {action && (
                            <Link href={action.href} className={actionLink}>
                                {action.label}
                                <ArrowRight
                                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                                    aria-hidden
                                />
                            </Link>
                        )}
                    </div>
                    <div className={panelPadding}>
                        <Reveal className="mb-10 max-w-2xl space-y-3">
                            <h2
                                id={`${id}-heading`}
                                className="font-display text-3xl leading-[1.1] text-foreground sm:text-4xl"
                            >
                                {title}
                            </h2>
                            {description && <p className="text-[17px] leading-relaxed">{description}</p>}
                        </Reveal>
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}
