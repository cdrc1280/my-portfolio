import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn } from '@/lib/utils';
import type { NavGroup } from '@/types';

/** The admin sidebar's labelled sections. */
/** The admin sidebar's labelled sections. On phones the rows grow to touch size and the groups are numbered. */
export function NavMain({ groups }: { groups: NavGroup[] }) {
    const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
    const { isMobile } = useSidebar();

    return groups.map((group, index) => (
        <SidebarGroup
            key={group.label}
            className={cn('px-2 py-1', isMobile && 'border-b border-sidebar-border px-0 py-2 last:border-b-0')}
        >
            <SidebarGroupLabel className={cn(isMobile && 'px-4')}>
                {isMobile && (
                    <span className="mr-2 text-primary tabular-nums" aria-hidden>
                        {String(index + 1).padStart(2, '0')}
                    </span>
                )}
                {group.label}
            </SidebarGroupLabel>
            <SidebarMenu>
                {group.items.map((item) => {
                    const active = item.matchPrefix ? isCurrentOrParentUrl(item.href) : isCurrentUrl(item.href);

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                tooltip={{ children: item.title }}
                                className={cn(
                                    isMobile &&
                                        'h-11 rounded-none border-l-2 border-transparent px-4 text-[15px] data-[active=true]:border-primary data-[active=true]:shadow-none [&>svg]:size-[18px]',
                                )}
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && <item.icon />}
                                    <span>{item.title}</span>
                                    {isMobile && active && <ArrowRight className="ml-auto text-primary" aria-hidden />}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    ));
}
