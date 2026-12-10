// Saudi Riyal sign helpers. The sign goes to the LEFT of the number, with a space, in every
// language (SAMA usage guide). In a right-to-left page that means: number first, then the sign.

export const RIYAL = '⃁';
const NBSP = ' ';    // no line break between the number and the sign

/** price(115) -> "115.00 ⃁" ; price(1250.5, { digits: 'arab' }) -> "١٬٢٥٠٫٥٠ ⃁" */
export function price(amount, opts = {}) {
  const nu = opts.digits === 'arab' ? 'arab' : 'latn';
  const fd = opts.decimals ?? 2;
  const fmt = new Intl.NumberFormat(`ar-SA-u-nu-${nu}`, { minimumFractionDigits: fd, maximumFractionDigits: fd });
  return fmt.format(amount) + NBSP + (opts.fallback ? 'ر.س' : RIYAL);
}

/** HTML for a price that renders correctly inside RTL or LTR text. */
export function priceHtml(amount, opts = {}) {
  return `<span class="price" dir="ltr">${price(amount, opts).split(NBSP).reverse().join(NBSP)}</span>`;
}

/**
 * true when the browser can draw the sign with a loaded font (after css/riyal.css).
 * Use it to fall back to "ر.س" in very old browsers.
 */
export async function supported(doc = globalThis.document) {
  if (!doc?.fonts) return false;
  try {
    await doc.fonts.load('16px Riyal', RIYAL);
    return doc.fonts.check('16px Riyal', RIYAL);
  } catch {
    return false;
  }
}
