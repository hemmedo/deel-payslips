export type FileType = 'pdf' | 'image';

export type PayslipFile = {
  
  uri: string;
  type: FileType;
};

export type Payslip = {
  
  id: string;
  
  fromDate: string;
  
  toDate: string;
  
  file: PayslipFile;
};
