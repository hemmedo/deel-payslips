import { formatDate, formatDateCompact, formatDateRange } from './dateFormatter';

describe('dateFormatter', () => {
  describe('formatDate', () => {
    it('should format a date string correctly', () => {
      const result = formatDate('2025-01-15T00:00:00.000Z');
      expect(result).toContain('January');
      expect(result).toContain('15');
      expect(result).toContain('2025');
    });

    it('should handle invalid date strings gracefully', () => {
      const result = formatDate('invalid-date');
      expect(result).toBe('invalid-date');
    });
  });

  describe('formatDateCompact', () => {
    it('should format a date in compact format', () => {
      const result = formatDateCompact('2025-01-15T00:00:00.000Z');
      expect(result).toContain('Jan');
      expect(result).toContain('15');
      expect(result).toContain('2025');
    });
  });

  describe('formatDateRange', () => {
    it('should format same month and year correctly', () => {
      const result = formatDateRange(
        '2025-01-01T00:00:00.000Z',
        '2025-01-31T23:59:59.999Z',
      );
      expect(result).toContain('Jan');
      expect(result).toContain('1');
      expect(result).toContain('31');
      expect(result).toContain('2025');
    });

    it('should format different months, same year correctly', () => {
      const result = formatDateRange(
        '2025-01-01T00:00:00.000Z',
        '2025-02-28T23:59:59.999Z',
      );
      expect(result).toContain('Jan');
      expect(result).toContain('Feb');
      expect(result).toContain('2025');
    });

    it('should format different years correctly', () => {
      const result = formatDateRange(
        '2024-12-01T00:00:00.000Z',
        '2025-01-31T23:59:59.999Z',
      );
      expect(result).toContain('Dec');
      expect(result).toContain('2024');
      expect(result).toContain('Jan');
      expect(result).toContain('2025');
    });

    it('should handle invalid dates gracefully', () => {
      const result = formatDateRange('invalid-from', 'invalid-to');
      expect(result).toBe('invalid-from – invalid-to');
    });
  });
});
