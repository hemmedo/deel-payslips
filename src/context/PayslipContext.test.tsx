import { renderHook } from '@testing-library/react-native';
import React, { type ReactNode } from 'react';
import { MMKV } from 'react-native-mmkv';

import { PayslipProvider, usePayslips } from './PayslipContext';

describe('PayslipContext', () => {
  const storage = new MMKV();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <PayslipProvider storage={storage}>{children}</PayslipProvider>
  );

  it('should provide payslips array', () => {
    const { result } = renderHook(() => usePayslips(), { wrapper });

    expect(result.current.payslips).toBeDefined();
    expect(Array.isArray(result.current.payslips)).toBe(true);
    expect(result.current.payslips.length).toBeGreaterThan(0);
  });

  it('should provide getPayslipById function', () => {
    const { result } = renderHook(() => usePayslips(), { wrapper });

    expect(result.current.getPayslipById).toBeDefined();
    expect(typeof result.current.getPayslipById).toBe('function');
  });

  it('should return payslip when ID exists', () => {
    const { result } = renderHook(() => usePayslips(), { wrapper });

    const firstPayslip = result.current.payslips[0];
    const foundPayslip = result.current.getPayslipById(firstPayslip?.id);

    expect(foundPayslip).toBeDefined();
    expect(foundPayslip?.id).toBe(firstPayslip?.id);
  });

  it('should return undefined when ID does not exist', () => {
    const { result } = renderHook(() => usePayslips(), { wrapper });

    const foundPayslip = result.current.getPayslipById('non-existent-id');

    expect(foundPayslip).toBeUndefined();
  });

  it('should throw error when used outside provider', () => {
    
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    expect(() => {
      renderHook(() => usePayslips());
    }).toThrow('usePayslips must be used within a PayslipProvider');

    consoleSpy.mockRestore();
  });
});
