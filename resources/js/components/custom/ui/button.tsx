import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/custom/ui/tooltip';
import { cn } from '@/lib/utils';

/**
 * Spec-sheet button: square, flat, mono caps label. The accent CTA turns to foreground on hover (a colour
 * swap, not a fade); outline buttons fill in.
 */
const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 font-mono text-[13px] font-medium tracking-[0.04em] whitespace-nowrap uppercase transition-[color,background-color,border-color] duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default:
                    'border border-primary bg-primary text-primary-foreground hover:border-foreground hover:bg-foreground hover:text-background',
                destructive:
                    'border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-background',
                outline:
                    'border border-border-strong bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background',
                secondary:
                    'border border-foreground bg-foreground text-background hover:border-primary hover:bg-primary hover:text-primary-foreground',
                ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground',
                link: 'h-auto! px-0! font-sans text-sm tracking-normal text-primary normal-case underline decoration-1 underline-offset-4 hover:decoration-2',
            },
            size: {
                default: 'h-10 px-5 has-[>svg]:px-4',
                sm: 'h-8 px-3 text-xs has-[>svg]:px-2.5',
                lg: 'h-12 px-7 text-sm has-[>svg]:px-5',
                icon: 'size-9',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

/** The accessible name of an icon button: its own aria-label, or its child's when `asChild`. */
function iconLabel(props: React.ComponentProps<'button'>, asChild: boolean): string | undefined {
    if (typeof props['aria-label'] === 'string') {
        return props['aria-label'];
    }

    if (asChild && React.isValidElement<{ 'aria-label'?: unknown }>(props.children)) {
        const label = props.children.props['aria-label'];

        return typeof label === 'string' ? label : undefined;
    }

    return undefined;
}

/**
 * Button. Icon-only buttons (`size="icon"`) show their aria-label as a tooltip so sighted
 * mouse and keyboard users get the same name screen readers do. Pass `tooltip` to override the
 * text, or `tooltip={false}` to opt out.
 */
function Button({
    className,
    variant,
    size,
    asChild = false,
    tooltip,
    ...props
}: React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
        tooltip?: string | false;
    }) {
    const Comp = asChild ? Slot : 'button';
    const button = <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
    const label =
        tooltip === false ? undefined : (tooltip ?? (size === 'icon' ? iconLabel(props, asChild) : undefined));

    if (!label) {
        return button;
    }

    return (
        <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export { Button, buttonVariants };
