const SERVES_OR_PACK_OF = /\s*\((?:serves|pack of)\s*[\d\-–]+\)$/i;
const SIZE =
  /[\s,]+(?:\d+\s*x\s*)?\d+(?:[.,]\d+)?\s*(?:kg|g|ml|cl|litres?|l|pints?|pack|pk)$/i;

const ENTITIES: Record<string, string> = {
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&lt;': '<',
  '&gt;': '>',
  '&nbsp;': ' ',
  '&amp;': '&',
};

const decodeEntities = (text: string): string =>
  text.replace(/&(?:quot|#39|apos|lt|gt|nbsp|amp);/g, (e) => ENTITIES[e] ?? e);

const collapse = (text: string): string => text.trim().replace(/\s+/g, ' ');

const dropBrand = (name: string, brand: string): string => {
  if (!brand) {
    return name;
  }

  const escaped = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const unbracketed = name.replace(new RegExp(`\\(${escaped}\\)`, 'gi'), '');

  const startsWithBrand =
    unbracketed
      .slice(0, brand.length)
      .localeCompare(brand, 'en', { sensitivity: 'base' }) === 0;

  // "Tesco Milk" becomes "Milk", but "Coopers Ale" from "Coop" stays whole
  return startsWithBrand && unbracketed[brand.length] === ' '
    ? unbracketed.slice(brand.length)
    : unbracketed;
};

/** The name without the brand or pack size. Same rules as `DisplayName` in keepfresh-ios. */
export const getDisplayName = (name: string, brand: string): string => {
  const original = collapse(decodeEntities(name));
  let result = original.replace(/^\d+\.\s+/, '').replace(/\s*\|.*$/, '');

  let previous: string;
  do {
    previous = result;
    result = result.replace(SERVES_OR_PACK_OF, '').replace(SIZE, '');
  } while (result !== previous);

  result = collapse(dropBrand(result, collapse(brand)));

  return /\p{L}/u.test(result) ? result : original;
};
