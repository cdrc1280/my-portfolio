export type CleanupFn = () => void;

/** Radix leaves `pointer-events: none` on <body> when a menu closes by navigating away; this clears it. */
function cleanup(): void {
    document.body.style.removeProperty('pointer-events');
}

export function useMobileNavigation(): CleanupFn {
    return cleanup;
}
