import { ContentIcon } from '@/components/content/content-icon';
import { Reveal } from '@/components/content/reveal';
import { specBox } from '@/components/content/section';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/domains/services';

/** Services as bordered cards with an icon, title and description. */
export function ServiceGrid({
    services,
    headingLevel: Heading = 'h3',
}: {
    services: Service[];
    headingLevel?: 'h2' | 'h3';
}) {
    return (
        <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
                <li key={service.id} className="flex">
                    <Reveal delay={(index % 2) * 0.06} className="flex w-full">
                        <div className={cn(specBox, 'flex w-full gap-4')}>
                            <span className="flex size-9 shrink-0 items-center justify-center border border-border-strong">
                                <ContentIcon icon={service.icon} className="size-[18px] text-muted-foreground" />
                            </span>
                            <div className="space-y-1.5">
                                <Heading className="font-display text-lg leading-tight text-foreground">
                                    {service.title}
                                </Heading>
                                <p className="text-sm leading-relaxed">{service.description}</p>
                            </div>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ul>
    );
}
