import type { FileType } from '@/types/payslip';






export function getFileTypeLabel(type: FileType): string {
  switch (type) {
    case 'pdf':
      return 'PDF Document';
    case 'image':
      return 'Image';
    default:
      return 'Unknown';
  }
}






export function getFileExtension(type: FileType): string {
  switch (type) {
    case 'pdf':
      return 'pdf';
    case 'image':
      return 'png';
    default:
      return 'txt';
  }
}






export function getFileIconName(type: FileType): string {
  switch (type) {
    case 'pdf':
      return 'document-text';
    case 'image':
      return 'image';
    default:
      return 'document';
  }
}
