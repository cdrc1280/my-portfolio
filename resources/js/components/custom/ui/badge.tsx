import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

/** A spec tag: small mono caps in a square box. */
const badgeVariants = cva(
    'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border px-1.5 py-0.5 font-mono text-[11px] leading-4 font-medium tracking-wide whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3',
    {
        variants: {
            variant: {
                default:
                    'border-primary bg-primary text-primary-foreground [a&]:hover:border-foreground [a&]:hover:bg-foreground',
                secondary: 'border-border bg-secondary text-secondary-foreground [a&]:hover:border-border-strong',
                destructive: 'border-destructive text-destructive [a&]:hover:bg-destructive [a&]:hover:text-background',
                outline: 'border-border-strong text-foreground [a&]:hover:bg-foreground [a&]:hover:text-background',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    },
);

function Badge({
    className,
    variant,
    asChild = false,
    ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
    const Comp = asChild ? Slot : 'span';

    return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
