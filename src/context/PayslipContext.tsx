import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { MMKV } from 'react-native-mmkv';

import { mockPayslips } from '@/data/mockPayslips';
import type { Payslip } from '@/types/payslip';

const DOWNLOADED_FILES_KEY = 'downloaded-files';

type PayslipContextValue = {
  payslips: Payslip[];
  getPayslipById: (id: string) => Payslip | undefined;
  setDownloadedFilePath: (payslipId: string, filePath: string) => void;
  getDownloadedFilePath: (payslipId: string) => string | null;
};

const PayslipContext = createContext<PayslipContextValue | undefined>(
  undefined,
);

type PayslipProviderProps = {
  children: ReactNode;
  storage: MMKV;
};

export function PayslipProvider({ children, storage }: PayslipProviderProps) {
  
  const [downloadedFiles, setDownloadedFiles] = useState<Record<string, string>>(() => {
    const stored = storage.getString(DOWNLOADED_FILES_KEY);
    return stored ? JSON.parse(stored) : {};
  });

  const getPayslipById = useCallback(
    (id: string): Payslip | undefined => mockPayslips.find(payslip => payslip.id === id),
    [],
  );

  const setDownloadedFilePath = useCallback(
    (payslipId: string, filePath: string) => {
      const current = storage.getString(DOWNLOADED_FILES_KEY);
      const files = current ? JSON.parse(current) : {};
      files[payslipId] = filePath;
      storage.set(DOWNLOADED_FILES_KEY, JSON.stringify(files));
      
      setDownloadedFiles(files);
    },
    [storage],
  );

  const getDownloadedFilePath = useCallback(
    (payslipId: string): string | null => {
      return downloadedFiles[payslipId] || null;
    },
    [downloadedFiles],
  );

  const value: PayslipContextValue = useMemo(
    () => ({
      getDownloadedFilePath,
      getPayslipById,
      payslips: mockPayslips,
      setDownloadedFilePath,
    }),
    [getDownloadedFilePath, getPayslipById, setDownloadedFilePath],
  );

  return (
    <PayslipContext.Provider value={value}>{children}</PayslipContext.Provider>
  );
}

export function usePayslips(): PayslipContextValue {
  const context = useContext(PayslipContext);
  if (context === undefined) {
    throw new Error('usePayslips must be used within a PayslipProvider');
  }
  return context;
}
