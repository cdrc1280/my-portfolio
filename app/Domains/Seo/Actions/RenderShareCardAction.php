<?php

declare(strict_types=1);

namespace App\Domains\Seo\Actions;

use App\Domains\Seo\ValueObjects\ShareCard;
use GdImage;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

/**
 * Draws a 1200×630 Open Graph image in the site's spec-sheet theme (graphite, drafting grid, blueprint-cobalt
 * label and logo, JetBrains Mono throughout) and keeps it on the local disk, keyed by its content, so each
 * card is rendered once.
 */
final class RenderShareCardAction
{
    public const WIDTH = 1200;

    public const HEIGHT = 630;

    /** Bump to re-render every card after a design change. */
    private const VERSION = 4;

    private const PADDING = 80;

    /** The logo's strokes on its 32×32 grid: [y, from x, to x]. Keep in sync with app-logo-icon.tsx. */
    private const LOGO_STRATA = [[8, 12, 23], [12, 9, 15], [16, 12, 20], [20, 17, 23], [24, 9, 20]];

    /**
     * @return string Absolute path to the PNG.
     */
    public function execute(ShareCard $card): string
    {
        $disk = Storage::disk('local');
        $path = 'og/'.hash('sha256', self::VERSION.'|'.serialize($card)).'.png';

        if (! $disk->exists($path)) {
            $disk->put($path, $this->render($card));
        }

        return $disk->path($path);
    }

    private function render(ShareCard $card): string
    {
        $image = imagecreatetruecolor(self::WIDTH, self::HEIGHT);

        if ($image === false) {
            throw new RuntimeException('Could not create the share card image.');
        }

        imageantialias($image, true);

        $graphite = $this->color($image, 0x10, 0x12, 0x13);
        $gridMinor = $this->color($image, 0x18, 0x1A, 0x1C);
        $gridMajor = $this->color($image, 0x22, 0x24, 0x26);
        $rule = $this->color($image, 0x2C, 0x2E, 0x30);
        $text = $this->color($image, 0xE9, 0xE8, 0xE5);
        $muted = $this->color($image, 0xA6, 0xA4, 0xA0);
        $accent = $this->color($image, 0x57, 0x8F, 0xFB);

        imagefilledrectangle($image, 0, 0, self::WIDTH, self::HEIGHT, $graphite);

        // Drafting grid: 24px cells with a stronger line every fifth cell, like the site backdrop.
        for ($x = 0; $x < self::WIDTH; $x += 24) {
            imageline($image, $x, 0, $x, self::HEIGHT, $x % 120 === 0 ? $gridMajor : $gridMinor);
        }

        for ($y = 0; $y < self::HEIGHT; $y += 24) {
            imageline($image, 0, $y, self::WIDTH, $y, $y % 120 === 0 ? $gridMajor : $gridMinor);
        }

        $medium = resource_path('fonts/og/JetBrainsMono-Medium.ttf');
        $regular = resource_path('fonts/og/JetBrainsMono-Regular.ttf');
        $width = self::WIDTH - self::PADDING * 2;
        $y = self::PADDING + 20;

        imagettftext($image, 20, 0, self::PADDING, $y, $accent, $regular, '// '.mb_strtoupper($card->label));
        $y += 26;

        foreach ($this->wrap($card->title, $medium, 56, $width, 3) as $line) {
            $y += 74;
            imagettftext($image, 56, 0, self::PADDING, $y, $text, $medium, $line);
        }

        if ($card->subtitle !== null && $card->subtitle !== '') {
            $y += 26;

            foreach ($this->wrap($card->subtitle, $regular, 22, $width, 2) as $line) {
                $y += 36;
                imagettftext($image, 22, 0, self::PADDING, $y, $muted, $regular, $line);
            }
        }

        $footer = self::HEIGHT - self::PADDING;
        imagefilledrectangle($image, self::PADDING, $footer - 62, self::WIDTH - self::PADDING, $footer - 61, $rule);
        $this->logo($image, self::PADDING, $footer - 38, 44, $accent);
        imagettftext($image, 26, 0, self::PADDING + 58, $footer - 4, $text, $medium, $card->name);

        if ($card->domain !== null) {
            $box = imagettfbbox(18, 0, $regular, $card->domain);
            $textWidth = $box === false ? 0 : $box[2] - $box[0];
            imagettftext($image, 18, 0, self::WIDTH - self::PADDING - $textWidth, $footer - 6, $muted, $regular, $card->domain);
        }

        ob_start();
        imagepng($image, null, 6);
        $png = (string) ob_get_clean();
        imagedestroy($image);

        return $png;
    }

    /** The strata mark at (x, y) as the top-left of a size×size box: round-capped bars, like the SVG. */
    private function logo(GdImage $image, int $x, int $y, int $size, int $color): void
    {
        $unit = $size / 32;
        $half = (int) round(1.3 * $unit);

        foreach (self::LOGO_STRATA as [$row, $from, $to]) {
            $cy = (int) round($y + $row * $unit);
            $x1 = (int) round($x + $from * $unit);
            $x2 = (int) round($x + $to * $unit);
            imagefilledrectangle($image, $x1, $cy - $half, $x2, $cy + $half, $color);
            imagefilledellipse($image, $x1, $cy, $half * 2 + 1, $half * 2 + 1, $color);
            imagefilledellipse($image, $x2, $cy, $half * 2 + 1, $half * 2 + 1, $color);
        }
    }

    /**
     * Greedy word wrap by measured width; the last allowed line ends in an ellipsis if text remains.
     *
     * @return list<string>
     */
    private function wrap(string $text, string $font, int $size, int $maxWidth, int $maxLines): array
    {
        $words = preg_split('/\s+/u', trim($text)) ?: [];
        $lines = [];
        $current = '';

        foreach ($words as $word) {
            $candidate = $current === '' ? $word : "{$current} {$word}";

            if ($current !== '' && $this->measure($candidate, $font, $size) > $maxWidth) {
                $lines[] = $current;
                $current = $word;

                if (count($lines) === $maxLines) {
                    $last = (string) array_pop($lines);
                    $lines[] = $this->ellipsize($last, $font, $size, $maxWidth);

                    return $lines;
                }
            } else {
                $current = $candidate;
            }
        }

        if ($current !== '') {
            $lines[] = $current;
        }

        return $lines;
    }

    private function ellipsize(string $line, string $font, int $size, int $maxWidth): string
    {
        while ($line !== '' && $this->measure("{$line}…", $font, $size) > $maxWidth) {
            $line = (string) preg_replace('/\s*\S+$/u', '', $line);
        }

        return "{$line}…";
    }

    private function measure(string $text, string $font, int $size): int
    {
        $box = imagettfbbox($size, 0, $font, $text);

        return $box === false ? 0 : $box[2] - $box[0];
    }

    /**
     * @param  int<0, 255>  $red
     * @param  int<0, 255>  $green
     * @param  int<0, 255>  $blue
     */
    private function color(GdImage $image, int $red, int $green, int $blue): int
    {
        $color = imagecolorallocate($image, $red, $green, $blue);

        return $color === false ? 0 : $color;
    }
}
