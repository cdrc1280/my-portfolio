import { Link, router, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import AppLogoIcon from '@/components/custom/app-logo-icon';
import { containers } from '@/components/custom/section';
import { SocialLinks } from '@/components/custom/social-links';
import { ThemeToggle } from '@/components/custom/theme-toggle';
import { Button } from '@/components/custom/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/custom/ui/sheet';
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
                    className="group flex items-center gap-2 font-mono text-sm leading-none font-medium tracking-tight text-foreground"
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
                    <MobileMenu />
                </div>
            </div>
        </header>
    );
}

function NavLinks({ vertical = false }: { vertical?: boolean }) {
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { site, content } = usePage().props;

    return (
        <ul className={cn('flex', vertical ? 'flex-col gap-1' : 'items-center gap-1')}>
            {publicNavigation({ blog: site.blog_enabled, ...content }).map((item) => {
                const active = isCurrentOrParentUrl(item.href);

                return (
                    <li key={toUrl(item.href)}>
                        <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'block px-3 py-2 transition-colors duration-150 hover:text-foreground',
                                vertical ? 'font-display text-2xl' : 'font-mono text-xs tracking-[0.08em] uppercase',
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

function MobileMenu() {
    const [open, setOpen] = useState(false);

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
            <SheetContent side="right" className="w-full max-w-xs">
                <SheetHeader>
                    <SheetTitle className="font-mono text-xs font-normal tracking-[0.08em] text-muted-foreground uppercase">
                        Menu
                    </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="px-2">
                    <NavLinks vertical />
                </nav>
                <div className="mt-auto space-y-4 p-4">
                    <Button asChild className="w-full">
                        <Link href={contact()}>Hire me</Link>
                    </Button>
                    <SocialLinks className="-ml-2" />
                </div>
            </SheetContent>
        </Sheet>
    );
}
