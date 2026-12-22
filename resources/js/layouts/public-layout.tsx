import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { AssistantWidget } from '@/components/custom/assistant/assistant-widget';
import { GridBackdrop } from '@/components/custom/grid-backdrop';
import { PageSkeleton } from '@/components/custom/page-skeleton';
import { SiteFooter } from '@/components/custom/site-footer';
import { SiteHeader } from '@/components/custom/site-header';
import { usePageTransition } from '@/hooks/use-page-transition';

/**
 * Public shell for the spec-sheet theme: masthead, content, footer, and the drafting-grid backdrop.
 * Follows the light (default) / dark toggle. Body copy is muted; headings opt into `text-foreground`.
 * `main` resets the counter that numbers the sections (`01`, `02` … in `Section`).
 */
export default function PublicLayout({ children }: { children: ReactNode }) {
    const { site } = usePage().props;
    const pendingPath = usePageTransition();

    return (
        <div className="relative isolate flex min-h-svh flex-col bg-background font-sans text-muted-foreground antialiased">
            <GridBackdrop />

            <a
                href="#main"
                className="sr-only bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80]"
            >
                Skip to content
            </a>

            <SiteHeader name={site.name} />

            <main id="main" className="flex-1 [counter-reset:section]">
                {pendingPath && <PageSkeleton path={pendingPath} />}
                {/* Kept mounted (just hidden) so a cancelled visit doesn't lose state such as form input. */}
                <div hidden={pendingPath !== null}>{children}</div>
            </main>

            <SiteFooter name={site.name} />

            {site.assistant_enabled && <AssistantWidget />}
        </div>
    );
}
