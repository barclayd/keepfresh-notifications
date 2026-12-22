import { describe, expect, test } from 'bun:test';
import { getDisplayName } from '@/utils/product';

describe('getDisplayName', () => {
  test.each([
    ['Tesco Miniature Potatoes 750G', 'Tesco', 'Miniature Potatoes'],
    ['Tesco Baking Sweet Potatoes 2 Pack', 'Tesco', 'Baking Sweet Potatoes'],
    ['63. Tesco Brown Onions 1.25Kg', 'Tesco', 'Brown Onions'],
    ['Yeo Valley Natural Yogurt 4 x 110g', 'Yeo Valley', 'Natural Yogurt'],
    ['Cheddar | Multi', '', 'Cheddar'],
    ['Beef Lasagne (Serves 6) 1.5kg', '', 'Beef Lasagne'],
    ["Organic Oats (Flahavan's) 1kg", "Flahavan's", 'Organic Oats'],
    ['Nescafé Gold Blend 200g', 'Nescafe', 'Gold Blend'],
    [
      'Ben &amp; Jerry&#39;s &quot;Phish Food&quot;',
      '',
      `Ben & Jerry's "Phish Food"`,
    ],
  ])('%s (%s) => %s', (name, brand, expected) => {
    expect(getDisplayName(name, brand)).toBe(expected);
  });

  test('keeps words that only start like the brand', () => {
    expect(getDisplayName('Coopers Pale Ale', 'Coop')).toBe('Coopers Pale Ale');
  });

  test.each(['7 Seed Loaf', 'Tropicana 100% Orange'])(
    'keeps the number in %s',
    (name) => {
      expect(getDisplayName(name, '')).toBe(name);
    },
  );

  test.each(['Tesco', '500g', 'Tesco 500g', '12.'])(
    'never shortens %s to nothing',
    (name) => {
      expect(getDisplayName(name, 'Tesco')).not.toBe('');
    },
  );
});
