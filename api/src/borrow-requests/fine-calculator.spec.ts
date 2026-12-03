
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T10:00:00.000Z');

  it('should return zero for an on-time return', () => {
    const returnDate = new Date('2026-12-01T10:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(0);
  });

  it('should return zero for an early return', () => {
    const returnDate = new Date('2026-11-30T10:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(0);
  });

  it('should calculate the fine for a late return', () => {
    const returnDate = new Date('2026-12-04T10:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(150);
  });

  it('should count a partial late day as one day', () => {
    const returnDate = new Date('2026-12-01T11:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(50);
  });
});
