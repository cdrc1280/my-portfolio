import { Link } from '@inertiajs/react';
import type { InertiaLinkProps } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Github, Lock } from 'lucide-react';
import { TechBadgeList } from '@/components/content/tech-badge';
import { Hint } from '@/components/feedback/hint';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
    title: string;
    /** One line; longer text is clamped to two lines. */
    summary: string;
    /** Case study page. */
    href: NonNullable<InertiaLinkProps['href']>;
    tags: string[];
    period?: string | null;
    liveUrl?: string | null;
    repoUrl?: string | null;
    /** Private client work: no repo link, shows a "demo on request" note instead. */
    confidential?: boolean;
    headingLevel?: 'h2' | 'h3';
    className?: string;
};

/** `https://mis.example.com/x` → `mis.example.com`; falls back to the raw string. */
function hostOf(url: string): string {
    try {
        return new URL(url).host;
    } catch {
        return url;
    }
}

/** Small external link; the invisible ::before grows its tap area to touch size without moving the layout. */
const externalLink =
    'relative z-10 inline-flex items-center gap-1 text-muted-foreground transition-colors duration-150 hover:text-foreground before:absolute before:inset-x-0 before:-inset-y-1.5';

/**
 * Project summary as a spec box: mono header strip (period, private client), title, one-line summary, tech badges and links (case study / live / repo).
 * The whole card opens the case study; the live and repo links sit above that hit area.
 */
export function ProjectCard({
    title,
    summary,
    href,
    tags,
    period,
    liveUrl,
    repoUrl,
    confidential = false,
    headingLevel: Heading = 'h3',
    className,
}: ProjectCardProps) {
    return (
        <article
            className={cn(
                'group relative flex h-full flex-col border border-border bg-card transition-colors duration-150 hover:border-primary has-[a:focus-visible]:border-primary',
                className,
            )}
        >
            {(period || confidential) && (
                <p className="flex items-center justify-between gap-3 border-b border-border px-5 py-2 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                    <span>{period}</span>
                    {confidential && (
                        <span className="inline-flex items-center gap-1">
                            <Lock className="size-3" aria-hidden />
                            private client
                        </span>
                    )}
                </p>
            )}
            <div className="space-y-2 px-5 pt-5">
                <Heading className="font-display text-xl leading-tight text-foreground decoration-primary decoration-1 underline-offset-4 group-hover:underline">
                    <Link href={href} className="outline-none after:absolute after:inset-0">
                        {title}
                    </Link>
                </Heading>
                <p className="line-clamp-2 leading-relaxed">{summary}</p>
            </div>

            <TechBadgeList items={tags} className="px-5 pt-4 pb-5" />

            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-5 py-3 text-sm">
                <span className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.08em] text-primary uppercase">
                    Case study
                    <ArrowRight
                        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden
                    />
                </span>
                {liveUrl && (
                    <Hint label={`Open ${hostOf(liveUrl)}`}>
                        <a href={liveUrl} target="_blank" rel="noreferrer" className={externalLink}>
                            <ExternalLink className="size-4" aria-hidden />
                            Live
                            <span className="sr-only">: {title} (opens in a new tab)</span>
                        </a>
                    </Hint>
                )}
                {!confidential && repoUrl && (
                    <Hint label={`Source on ${hostOf(repoUrl)}`}>
                        <a href={repoUrl} target="_blank" rel="noreferrer" className={externalLink}>
                            <Github className="size-4" aria-hidden />
                            Code
                            <span className="sr-only">: {title} repository (opens in a new tab)</span>
                        </a>
                    </Hint>
                )}
            </div>
        </article>
    );
}
