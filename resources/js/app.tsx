import { createInertiaApp } from '@inertiajs/react';
import { StrictMode, startTransition } from 'react';
import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { ToastClassnames } from 'sonner';
import { AppErrorBoundary } from '@/components/custom/app-error-boundary';
import { HttpErrorFallback } from '@/components/custom/http-error-fallback';
import { Toaster } from '@/components/custom/ui/sonner';
import { TooltipProvider } from '@/components/custom/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AdminLayout from '@/layouts/admin-layout';
import AuthLayout from '@/layouts/auth-layout';
import PublicLayout from '@/layouts/public-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

/**
 * Toast look: a flat panel with a hairline edge, a coloured left rule and icon per type. Sonner's own styles use attribute
 * selectors, so these need `!` to win. The accent is a border, not a pseudo-element: Sonner uses the
 * toast's ::before and ::after for its own hover areas.
 */
const toastClassNames: ToastClassnames = {
    toast: 'items-start! gap-3! rounded-none! border-border-strong! border-l-4! bg-popover! py-3.5! pr-10! pl-4! shadow-none!',
    icon: 'mt-px! size-5! [&>svg]:size-5!',
    title: 'text-sm! leading-snug! font-medium!',
    description: 'text-xs! text-muted-foreground!',
    closeButton:
        'top-3! right-2! left-auto! translate-x-0! translate-y-0! rounded-none! border-0! bg-transparent! text-muted-foreground! hover:bg-muted! hover:text-foreground!',
    success: 'border-l-emerald-600! [&_[data-icon]]:text-emerald-600 dark:[&_[data-icon]]:text-emerald-400',
    error: 'border-l-destructive! [&_[data-icon]]:text-destructive',
    warning: 'border-l-amber-500! [&_[data-icon]]:text-amber-600 dark:[&_[data-icon]]:text-amber-400',
    info: 'border-l-primary! [&_[data-icon]]:text-primary',
};

/** Providers every page shares: tooltips, the error boundary and toasts. */
function withProviders(app: ReactNode) {
    return (
        <StrictMode>
            <TooltipProvider delayDuration={0}>
                {/* A page that throws while rendering shows a recovery screen, never a blank page. */}
                <AppErrorBoundary>{app}</AppErrorBoundary>
                {/* Also renders Laravel flash toasts (Inertia::flash('toast', ...)). */}
                <Toaster
                    closeButton
                    position="top-right"
                    // Clears the 56px sticky site header so a toast never covers its buttons.
                    offset={{ top: 72, right: 16 }}
                    mobileOffset={{ top: 64, right: 12, left: 12 }}
                    duration={5000}
                    toastOptions={{ classNames: toastClassNames }}
                />
                <HttpErrorFallback />
            </TooltipProvider>
        </StrictMode>
    );
}

void createInertiaApp({
    title: (title) => (title ? `${title} · ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name.startsWith('public/'):
                return PublicLayout;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AdminLayout, SettingsLayout];
            case name.startsWith('admin/'):
                return AdminLayout;
            default:
                return null;
        }
    },
    // On the server Inertia calls this with no element and renders what it returns. In the browser,
    // hydration runs inside a transition so React splits it into short tasks instead of one long block.
    setup({ el, App, props }) {
        const app = withProviders(<App {...props} />);

        if (!el) {
            return app;
        }

        if (el.hasAttribute('data-server-rendered')) {
            startTransition(() => {
                hydrateRoot(el, app);
            });
        } else {
            createRoot(el).render(app);
        }
    },
    // No progress bar: page changes show layout-specific skeletons (usePageTransition) and form
    // buttons show their own spinners.
    progress: false,
});

// This will set light / dark mode on load...
initializeTheme();
