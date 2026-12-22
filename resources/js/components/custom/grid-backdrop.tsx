/**
 * Decorative drafting grid behind the public and auth pages: faint 24px cells with a stronger line every
 * fifth cell, in the border colour, fading out towards the bottom. Static SVG, no JavaScript work.
 */
export function GridBackdrop() {
    return (
        <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] text-border"
        >
            <svg className="size-full">
                <defs>
                    <pattern id="grid-cell" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity="0.45" />
                    </pattern>
                    <pattern id="grid-block" width="120" height="120" patternUnits="userSpaceOnUse">
                        <rect width="120" height="120" fill="url(#grid-cell)" />
                        <path d="M120 0H0V120" fill="none" stroke="currentColor" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid-block)" />
            </svg>
        </div>
    );
}
