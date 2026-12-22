import { Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AvailabilityBadge } from '@/components/content/availability-badge';
import { containers } from '@/components/content/section';
import { SocialLinks } from '@/components/content/social-links';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { publicNavigation } from '@/layouts/public/navigation';
import { cn, toUrl } from '@/lib/utils';
import { home } from '@/routes';
import { show as contact } from '@/routes/contact';

/** Sticky opaque top bar with a hairline rule: mono name on the left, navigation, theme toggle and "Hire me" on the right. */
export function SiteHeader({ name }: { name: string }) {
    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background">
            <div className={cn(containers.page, 'flex h-14 items-center justify-between gap-4')}>
                <Link
                    href={home()}
                    className="group flex items-center gap-2 self-stretch font-mono text-sm leading-none font-medium tracking-tight text-foreground"
                >
                    <AppLogoIcon className="size-5 text-primary transition-transform duration-200 group-hover:-translate-y-px" />
                    {name}
                </Link>

                <nav aria-label="Main" className="hidden md:block">
                    <NavLinks />
                </nav>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <Button asChild size="sm" className="hidden sm:inline-flex">
                        <Link href={contact()}>Hire me</Link>
                    </Button>
                    <MobileMenu name={name} />
                </div>
            </div>
        </header>
    );
}

function NavLinks() {
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { site, content } = usePage().props;

    return (
        <ul className="flex items-center gap-1">
            {publicNavigation({ blog: site.blog_enabled, ...content }).map((item) => {
                const active = isCurrentOrParentUrl(item.href);

                return (
                    <li key={toUrl(item.href)}>
                        <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'block px-3 py-2 font-mono text-xs tracking-[0.08em] uppercase transition-colors duration-150 hover:text-foreground',
                                // Active page: wrapped in accent brackets, like a selected option on a spec sheet.
                                active
                                    ? "text-foreground before:text-primary before:content-['['] after:text-primary after:content-[']']"
                                    : 'text-muted-foreground',
                            )}
                        >
                            {item.title}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

/** Phone menu: a full-height spec sheet with numbered rows, the current page marked by an accent edge. */
function MobileMenu({ name }: { name: string }) {
    const [open, setOpen] = useState(false);
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { site, content } = usePage().props;
    const items = publicNavigation({ blog: site.blog_enabled, ...content });

    // The header stays mounted across Inertia visits, so close the menu as soon as a link in it
    // (or anywhere else) starts a visit.
    useEffect(() => router.on('start', () => setOpen(false)), []);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                    <Menu className="size-5" aria-hidden />
                </Button>
            </SheetTrigger>
            <SheetContent
                side="right"
                className="w-full gap-0 border-l border-border sm:max-w-sm [&>button:last-child]:hidden"
            >
                <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4">
                    <SheetTitle className="flex items-center gap-2 font-mono text-sm leading-none font-medium tracking-tight text-foreground">
                        <AppLogoIcon className="size-5 text-primary" />
                        {name}
                    </SheetTitle>
                    <SheetClose asChild>
                        <Button variant="outline" size="icon" aria-label="Close menu" tooltip={false}>
                            <X className="size-4" aria-hidden />
                        </Button>
                    </SheetClose>
                </div>
                <SheetDescription asChild>
                    <div className="border-b border-border bg-card px-4 py-2.5">
                        <AvailabilityBadge withNote={false} />
                    </div>
                </SheetDescription>

                <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
                    <ul>
                        {items.map((item, index) => {
                            const active = isCurrentOrParentUrl(item.href);

                            return (
                                <li key={toUrl(item.href)}>
                                    <Link
                                        href={item.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={cn(
                                            'group flex items-center gap-4 border-b border-l-2 border-b-border px-4 py-4 transition-colors duration-150 hover:bg-card',
                                            active ? 'border-l-primary bg-card' : 'border-l-transparent',
                                        )}
                                    >
                                        <span
                                            aria-hidden
                                            className={cn(
                                                'font-mono text-[11px] tabular-nums',
                                                active ? 'text-primary' : 'text-muted-foreground',
                                            )}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className="flex-1 font-display text-2xl leading-none text-foreground">
                                            {item.title}
                                        </span>
                                        <ArrowRight
                                            className={cn(
                                                'size-4 transition-transform duration-150 group-hover:translate-x-0.5',
                                                active ? 'text-primary' : 'text-muted-foreground',
                                            )}
                                            aria-hidden
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="shrink-0 space-y-3 border-t border-border bg-card p-4">
                    <Button asChild size="lg" className="w-full">
                        <Link href={contact()}>
                            Hire me <ArrowRight aria-hidden />
                        </Link>
                    </Button>
                    <SocialLinks className="-ml-2" />
                </div>
            </SheetContent>
        </Sheet>
    );
}
