import { useEffect, useRef } from 'react';

/** The grid itself: 24px cells with a stronger line every fifth cell, drawn in `currentColor`. */
function GridLines({ id }: { id: string }) {
    return (
        <svg className="size-full">
            <defs>
                <pattern id={`${id}-cell`} width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity="0.45" />
                </pattern>
                <pattern id={`${id}-block`} width="120" height="120" patternUnits="userSpaceOnUse">
                    <rect width="120" height="120" fill={`url(#${id}-cell)`} />
                    <path d="M120 0H0V120" fill="none" stroke="currentColor" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id}-block)`} />
        </svg>
    );
}

/**
 * Follows the pointer with CSS variables on the accent layer (no React state, at most once per frame). Only on
 * devices with a fine hovering pointer and without reduced motion.
 */
function usePointerSpotlight() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const layer = ref.current;
        const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!layer || !canHover || reduceMotion) {
            return;
        }

        let frame = 0;
        let x = 0;
        let y = 0;

        const paint = () => {
            frame = 0;
            layer.style.setProperty('--spot-x', `${x}px`);
            layer.style.setProperty('--spot-y', `${y}px`);
            layer.style.opacity = '0.75';
        };
        const onMove = (event: PointerEvent) => {
            x = event.clientX;
            y = event.clientY;
            frame ||= requestAnimationFrame(paint);
        };
        const onLeave = () => {
            layer.style.opacity = '0';
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return ref;
}

/**
 * Decorative drafting grid behind the public and auth pages, in the border colour, fading out towards the bottom.
 * Near the pointer the grid lines light up in the accent and follow it (an accent copy of the grid, shown through
 * a soft circle around the cursor).
 */
export function GridBackdrop() {
    const spotlight = usePointerSpotlight();

    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] text-border">
                <GridLines id="grid" />
            </div>
            <div
                ref={spotlight}
                className="absolute inset-0 [mask-image:radial-gradient(circle_160px_at_var(--spot-x,-999px)_var(--spot-y,-999px),black,transparent)] text-primary opacity-0 transition-opacity duration-300"
            >
                <GridLines id="grid-spot" />
            </div>
        </div>
    );
}
