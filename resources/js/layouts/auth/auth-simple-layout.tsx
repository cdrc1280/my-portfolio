import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/content/reveal';
import { SectionLabel } from '@/components/content/section-label';
import { AnimatedLogo } from '@/components/layout/animated-logo';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { GridBackdrop } from '@/components/layout/grid-backdrop';
import { Skeleton } from '@/components/ui/skeleton';
import { usePageTransition } from '@/hooks/use-page-transition';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

/**
 * Sign-in and account-recovery pages, in the public site's theme: grid backdrop, a brand panel
 * with the mark drawing itself in (wide screens), and the form in a bordered card.
 */
export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    const { site } = usePage().props;
    const pendingPath = usePageTransition();

    return (
        <div className="relative isolate flex min-h-svh flex-col bg-background font-sans text-muted-foreground antialiased">
            <GridBackdrop />

            <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
                <Link
                    href={home()}
                    className="group flex items-center gap-2 font-mono text-sm leading-none font-medium tracking-tight text-foreground"
                >
                    <AppLogoIcon className="size-5 text-primary" />
                    {site.name}
                </Link>
                <Link
                    href={home()}
                    className="group relative inline-flex items-center gap-1.5 font-mono text-xs transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-1.5 hover:text-foreground"
                >
                    <ArrowLeft
                        className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                        aria-hidden
                    />
                    back to site
                </Link>
            </header>

            <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
                <section aria-hidden className="hidden lg:block">
                    <AnimatedLogo className="size-28" />
                    <Reveal delay={0.7} className="mt-10 max-w-md space-y-4">
                        <SectionLabel>admin</SectionLabel>
                        <p className="font-display text-4xl leading-[1.08] text-foreground">
                            Everything behind {site.name.split(' ')[0]}&apos;s portfolio.
                        </p>
                        <p className="leading-relaxed">
                            Case studies, leads, bookings and availability, all in one place.
                        </p>
                    </Reveal>
                </section>

                <Reveal className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
                    <div className="border border-border bg-card">
                        <p className="border-b border-border px-5 py-2 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase sm:px-8">
                            <span>
                                <span className="text-primary">{'//'}</span> admin
                            </span>
                        </p>
                        <div className="p-5 sm:p-8">
                            <div className="mb-8 space-y-3">
                                <div className="flex size-10 items-center justify-center border border-border-strong bg-background lg:hidden">
                                    <AppLogoIcon className="size-5 text-primary" />
                                </div>
                                <h1 className="font-display text-3xl leading-tight text-foreground">{title}</h1>
                                {description && <p className="text-sm leading-relaxed">{description}</p>}
                            </div>
                            {pendingPath ? <AuthFormSkeleton /> : null}
                            <div hidden={pendingPath !== null}>{children}</div>
                        </div>
                    </div>
                    <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-xs lg:justify-start">
                        <ShieldCheck className="size-3.5 text-primary" aria-hidden />
                        admin access only
                    </p>
                </Reveal>
            </main>
        </div>
    );
}

/** Placeholder fields while moving between auth pages (e.g. log in → forgot password). */
function AuthFormSkeleton() {
    return (
        <div role="status" aria-busy="true" className="space-y-5">
            <span className="sr-only">Loading…</span>
            {[0, 1].map((key) => (
                <div key={key} aria-hidden className="space-y-2">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-9 w-full" />
                </div>
            ))}
            <Skeleton aria-hidden className="h-9 w-full" />
        </div>
    );
}
