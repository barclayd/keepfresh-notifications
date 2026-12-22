import { describe, expect, test } from 'bun:test';
import {
  buildNotificationAlert,
  type InventoryItemForNotification,
} from '@/utils/notification';

const item = (
  name: string,
  brand: string,
  storageLocation = 'fridge',
): InventoryItemForNotification => ({
  id: 1,
  storageLocation,
  expiryType: 'use_by',
  status: 'unopened',
  product: { name, brand, amount: null, unit: null, category: { icon: null } },
  suggestions: [],
});

describe('buildNotificationAlert', () => {
  test('puts the food in the title and the time in the body', () => {
    expect(
      buildNotificationAlert(item('Tesco Whole Milk 2L', 'Tesco'), 2),
    ).toEqual({ title: 'Whole Milk', body: '2 days left · Fridge' });
  });

  test('leaves long names whole for the device to fit', () => {
    const name =
      'Finest Brussels Sprouts & Spring Greens with Pecorino & Black Pepper';

    expect(
      buildNotificationAlert(item(`Tesco ${name} 240g`, 'Tesco'), 2).title,
    ).toBe(name);
  });

  test.each([
    [0, 'pantry', 'Expires today · Pantry'],
    [1, 'fridge', 'Expires tomorrow · Fridge'],
    [2, 'freezer', '2 days left · Freezer'],
  ])('%i days in the %s => %s', (days, place, expected) => {
    expect(buildNotificationAlert(item('Bread', '', place), days).body).toBe(
      expected,
    );
  });
});
