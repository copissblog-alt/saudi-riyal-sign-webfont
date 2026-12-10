<?php
declare(strict_types=1);

namespace Qeeid\Riyal;

/**
 * Saudi Riyal sign helpers. Number first, then a no-break space and the sign, so the
 * sign shows on the LEFT of the number in Arabic (RTL) pages, as the usage guide asks.
 */
final class Riyal
{
    public const SIGN = "\u{20C1}";
    private const NBSP = "\u{00A0}";

    /** Riyal::price(115) -> "115.00 ⃁" */
    public static function price(int|float|string $amount, string $digits = 'latn', int $decimals = 2, bool $fallback = false): string
    {
        $n = number_format((float) $amount, $decimals, '.', ',');
        if ($digits === 'arab') {
            $n = strtr($n, ['0' => '٠', '1' => '١', '2' => '٢', '3' => '٣', '4' => '٤',
                '5' => '٥', '6' => '٦', '7' => '٧', '8' => '٨', '9' => '٩', ',' => '٬', '.' => '٫']);
        }
        return $n . self::NBSP . ($fallback ? 'ر.س' : self::SIGN);
    }

    /** Where you do not control the font (SMS, email subject, plain-text): "115.00 ر.س" */
    public static function text(int|float|string $amount): string
    {
        return self::price($amount, 'latn', 2, true);
    }

    /** <span class="price" dir="ltr">⃁ 115.00</span> — stable inside RTL and LTR text. */
    public static function html(int|float|string $amount, string $digits = 'latn'): string
    {
        $parts = explode(self::NBSP, self::price($amount, $digits));
        return '<span class="price" dir="ltr">' . htmlspecialchars($parts[1] . self::NBSP . $parts[0]) . '</span>';
    }
}
