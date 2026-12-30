import { describe, expect, it, vi } from 'vitest';

vi.mock('../firebase', () => ({ db: {} }));

const { cartTotal } = await import('../cart');

describe('cartTotal', () => {
  it('additionne les prix', () => {
    expect(cartTotal([{ price: 40 }, { price: 25.5 }])).toBe(65.5);
  });

  it('ignore les prix absents ou invalides', () => {
    expect(cartTotal([{ price: 40 }, {}, { price: 'abc' }])).toBe(40);
    expect(cartTotal([])).toBe(0);
  });
});
