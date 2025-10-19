import type { Payslip } from '@/types/payslip';








export const mockPayslips: Payslip[] = [
  {
    id: 'payslip-001',
    fromDate: '2025-01-01T00:00:00.000Z',
    toDate: '2025-01-31T23:59:59.999Z',
    file: {
      uri: 'payslip_January_2025.pdf',
      type: 'pdf',
    },
  },
  {
    id: 'payslip-002',
    fromDate: '2025-02-01T00:00:00.000Z',
    toDate: '2025-02-28T23:59:59.999Z',
    file: {
      uri: 'payslip_February_2025.pdf',
      type: 'pdf',
    },
  },
  {
    id: 'payslip-003',
    fromDate: '2025-03-01T00:00:00.000Z',
    toDate: '2025-03-31T23:59:59.999Z',
    file: {
      uri: 'payslip_March_2025.pdf',
      type: 'pdf',
    },
  },
  {
    id: 'payslip-004',
    fromDate: '2025-04-01T00:00:00.000Z',
    toDate: '2025-04-30T23:59:59.999Z',
    file: {
      uri: 'payslip_April_2025.pdf',
      type: 'pdf',
    },
  },
  {
    id: 'payslip-005',
    fromDate: '2025-05-01T00:00:00.000Z',
    toDate: '2025-05-31T23:59:59.999Z',
    file: {
      uri: 'payslip_May_2025.pdf',
      type: 'pdf',
    },
  },
  {
    id: 'payslip-006',
    fromDate: '2025-06-01T00:00:00.000Z',
    toDate: '2025-06-30T23:59:59.999Z',
    file: {
      uri: 'payslip_June_2025.jpg',
      type: 'image',
    },
  },
  {
    id: 'payslip-007',
    fromDate: '2025-07-01T00:00:00.000Z',
    toDate: '2025-07-31T23:59:59.999Z',
    file: {
      uri: 'payslip_July_2025.jpg',
      type: 'image',
    },
  },
];
