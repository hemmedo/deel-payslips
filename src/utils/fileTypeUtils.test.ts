import {
  getFileExtension,
  getFileIconName,
  getFileTypeLabel,
} from './fileTypeUtils';

describe('fileTypeUtils', () => {
  describe('getFileTypeLabel', () => {
    it('should return correct label for PDF', () => {
      expect(getFileTypeLabel('pdf')).toBe('PDF Document');
    });

    it('should return correct label for image', () => {
      expect(getFileTypeLabel('image')).toBe('Image');
    });
  });

  describe('getFileExtension', () => {
    it('should return correct extension for PDF', () => {
      expect(getFileExtension('pdf')).toBe('pdf');
    });

    it('should return correct extension for image', () => {
      expect(getFileExtension('image')).toBe('png');
    });
  });

  describe('getFileIconName', () => {
    it('should return correct icon name for PDF', () => {
      expect(getFileIconName('pdf')).toBe('document-text');
    });

    it('should return correct icon name for image', () => {
      expect(getFileIconName('image')).toBe('image');
    });
  });
});
