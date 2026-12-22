import { Head } from '@inertiajs/react';
import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';

/** Login and password pages: never indexed by search engines. */
export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <AuthLayoutTemplate title={title} description={description}>
            <Head>
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            </Head>
            {children}
        </AuthLayoutTemplate>
    );
}
