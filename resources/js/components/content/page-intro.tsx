import { Link } from '@inertiajs/react';
import type { InertiaLinkProps } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Reveal, RevealWords } from '@/components/content/reveal';
import { containers, measure } from '@/components/content/section';
import { SectionLabel } from '@/components/content/section-label';
import { cn } from '@/lib/utils';

type PageIntroProps = {
    label: string;
    /** Supports *accent* words (see RevealWords). */
    title: string;
    description?: ReactNode;
    back?: { label: string; href: NonNullable<InertiaLinkProps['href']> };
    width?: keyof typeof containers;
    children?: ReactNode;
};

/** The top of an inner page: optional back link, mono label, large mono h1 with the word-rise animation, lead text (shown at once). */
export function PageIntro({ label, title, description, back, width = 'page', children }: PageIntroProps) {
    return (
        <header className={cn(containers[width], 'pt-16 pb-12 sm:pt-24')}>
            {back && (
                <Link
                    href={back.href}
                    className="group mb-10 inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase transition-colors duration-150 hover:text-foreground"
                >
                    <ArrowLeft
                        className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                        aria-hidden
                    />
                    {back.label}
                </Link>
            )}
            <div className="space-y-6">
                <Reveal immediate y={6}>
                    <SectionLabel>{label}</SectionLabel>
                </Reveal>
                <RevealWords
                    text={title}
                    className="max-w-4xl font-display text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl"
                />
                {/* No fade-in: the lead text is often the page's largest text, and fading from transparent delays LCP. */}
                {description && <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">{description}</p>}
            </div>
            {children && (
                <Reveal immediate delay={0.25} className={cn('mt-8', measure)}>
                    {children}
                </Reveal>
            )}
        </header>
    );
}
