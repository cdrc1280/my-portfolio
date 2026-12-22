<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'dark') === 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        {{-- Browser UI colour; use-appearance.tsx keeps it in sync with the theme toggle. --}}
        <meta name="theme-color" content="{{ ($appearance ?? 'dark') === 'dark' ? '#101213' : '#f4f4f1' }}">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "dark" }}';

                // Light (paper) is the default; "system" follows the OS.
                if (appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.classList.add('dark');
                    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#101213');
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(0.966 0.003 100);
            }

            html.dark {
                background-color: oklch(0.18 0.004 250);
            }
        </style>

        {{-- Icons are cached for 30 days, so each URL carries a hash of the file: a new icon is fetched at once. --}}
        @php($iconUrl = fn (string $file): string => '/'.$file.'?v='.substr((string) md5_file(public_path($file)), 0, 8))
        <link rel="icon" href="{{ $iconUrl('favicon.ico') }}" sizes="any">
        <link rel="icon" href="{{ $iconUrl('favicon.svg') }}" type="image/svg+xml">
        <link rel="apple-touch-icon" href="{{ $iconUrl('apple-touch-icon.png') }}">

        {{-- Fonts load from Bunny's CDN, not /build: on Vercel every file request can start its own container.
             The heading mono is preloaded and `optional`: if it misses the first paint that view keeps the
             fallback instead of swapping (a swap re-wraps headlines and shifts the page). --}}
        <link rel="preconnect" href="https://fonts.bunny.net" crossorigin>
        <link rel="preload" as="font" type="font/woff2" crossorigin href="https://fonts.bunny.net/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2">
        <link rel="preload" as="font" type="font/woff2" crossorigin href="https://fonts.bunny.net/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff2">
        <link rel="stylesheet" href="https://fonts.bunny.net/css?family=jetbrains-mono:400,500,600&display=optional">
        <link rel="stylesheet" href="https://fonts.bunny.net/css?family=hanken-grotesk:400,500,600&display=swap">

        @include('partials.analytics')

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        @include('partials.boot-skeleton')
        <x-inertia::app />
    </body>
</html>
