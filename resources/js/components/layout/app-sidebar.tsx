import { Link, router } from '@inertiajs/react';
import {
    BriefcaseBusiness,
    ExternalLink,
    FolderKanban,
    Handshake,
    Inbox,
    LayoutGrid,
    ListChecks,
    MessageSquareQuote,
    Newspaper,
    Settings2,
    SquareKanban,
    Tags,
    Wrench,
    X,
} from 'lucide-react';
import { useEffect } from 'react';
import AppLogo from '@/components/layout/app-logo';
import { NavFooter } from '@/components/layout/nav-footer';
import { NavMain } from '@/components/layout/nav-main';
import { Button } from '@/components/ui/button';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
    useSidebar,
} from '@/components/ui/sidebar';
import { cn, toUrl } from '@/lib/utils';
import { home } from '@/routes';
import { dashboard } from '@/routes/admin';
import { index as boardIndex } from '@/routes/admin/board';
import { index as experienceIndex } from '@/routes/admin/experience';
import { index as messagesIndex } from '@/routes/admin/messages';
import { index as postsIndex } from '@/routes/admin/posts';
import { edit as profileEdit } from '@/routes/admin/profile';
import { index as projectsIndex } from '@/routes/admin/projects';
import { index as servicesIndex } from '@/routes/admin/services';
import { index as tagsIndex } from '@/routes/admin/tags';
import { index as testimonialsIndex } from '@/routes/admin/testimonials';
import { index as usesIndex } from '@/routes/admin/uses';
import { index as approachesIndex } from '@/routes/admin/work-approaches';
import type { NavGroup, NavItem } from '@/types';

const navGroups: NavGroup[] = [
    {
        label: 'Workspace',
        items: [
            { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
            { title: 'Board', href: boardIndex(), icon: SquareKanban },
            { title: 'Inbox', href: messagesIndex(), icon: Inbox, matchPrefix: true },
        ],
    },
    {
        label: 'Portfolio',
        items: [
            { title: 'Projects', href: projectsIndex(), icon: FolderKanban, matchPrefix: true },
            { title: 'Experience', href: experienceIndex(), icon: BriefcaseBusiness, matchPrefix: true },
            { title: 'Testimonials', href: testimonialsIndex(), icon: MessageSquareQuote, matchPrefix: true },
            { title: 'Tags & skills', href: tagsIndex(), icon: Tags, matchPrefix: true },
        ],
    },
    {
        label: 'Pages',
        items: [
            { title: 'Services', href: servicesIndex(), icon: Handshake, matchPrefix: true },
            { title: 'How I work', href: approachesIndex(), icon: ListChecks, matchPrefix: true },
            { title: 'Blog', href: postsIndex(), icon: Newspaper, matchPrefix: true },
            { title: 'Uses', href: usesIndex(), icon: Wrench, matchPrefix: true },
        ],
    },
    {
        label: 'Site',
        items: [{ title: 'Settings', href: profileEdit(), icon: Settings2 }],
    },
];

const footerNavItems: NavItem[] = [{ title: 'View site', href: home(), icon: ExternalLink }];

export function AppSidebar() {
    const { isMobile, setOpenMobile } = useSidebar();

    // On phones the sidebar is an off-canvas sheet: close it as soon as a link starts a visit.
    useEffect(() => router.on('start', () => setOpenMobile(false)), [setOpenMobile]);

    // The inset variant has no edge of its own, and in dark mode its background matches the page.
    return (
        <Sidebar collapsible="icon" variant="inset" className="border-r border-sidebar-border">
            {/* Collapse toggle sits right of the name. When the sidebar is icon-only the logo is hidden, so the
                toggle keeps its place at the top of the icon column. */}
            <SidebarHeader
                className={cn(
                    'flex-row items-center gap-0 group-data-[collapsible=icon]:justify-center',
                    isMobile && 'h-14 shrink-0 gap-3 border-b border-sidebar-border py-0 pr-4 pl-2',
                )}
            >
                <SidebarMenu className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                {isMobile ? (
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Close menu"
                        tooltip={false}
                        onClick={() => setOpenMobile(false)}
                    >
                        <X className="size-4" aria-hidden />
                    </Button>
                ) : (
                    <SidebarTrigger className="shrink-0 text-muted-foreground hover:text-foreground" />
                )}
            </SidebarHeader>

            <SidebarContent>
                <NavMain groups={navGroups} />
            </SidebarContent>

            {isMobile ? (
                <SidebarFooter className="shrink-0 border-t border-sidebar-border bg-card p-4">
                    {footerNavItems.map((item) => (
                        <Button key={item.title} asChild variant="outline" className="w-full">
                            <a href={toUrl(item.href)} target="_blank" rel="noopener noreferrer">
                                {item.title} {item.icon && <item.icon aria-hidden />}
                            </a>
                        </Button>
                    ))}
                </SidebarFooter>
            ) : (
                <SidebarFooter>
                    <NavFooter items={footerNavItems} className="mt-auto" />
                </SidebarFooter>
            )}
        </Sidebar>
    );
}
