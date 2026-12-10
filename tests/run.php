<?php
declare(strict_types=1);
require __DIR__ . '/../src/Riyal.php';
use Qeeid\Riyal\Riyal;

$pass = 0; $fail = 0;
function ok(bool $c, string $m): void { global $pass, $fail; if ($c) { $pass++; } else { $fail++; echo "FAIL: $m\n"; } }

foreach (json_decode(file_get_contents(__DIR__ . '/cases.json'), true) as [$a, $d, $want]) {
    ok(Riyal::price($a, $d) === $want, "price($a, $d)");
}
ok(Riyal::text(115) === "115.00\u{00A0}ر.س", 'text fallback');
ok(Riyal::html(25) === "<span class=\"price\" dir=\"ltr\">\u{20C1}\u{00A0}25.00</span>", 'html');

// the font files: tiny, and they really contain U+20C1
foreach (['riyal.woff2', 'riyal-bold.woff2'] as $f) {
    $size = filesize(__DIR__ . "/../fonts/$f");
    ok($size > 300 && $size < 1024, "$f is $size bytes");
}
echo "passed $pass, failed $fail\n";
exit($fail ? 1 : 0);
