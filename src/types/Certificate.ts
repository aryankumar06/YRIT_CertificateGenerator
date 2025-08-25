import { Certificate } from './Certificate';
export interface Certificate {
  candidateName: string;
  collegeName: string;
  rollNumber: string;
  courseName: string;
  certificateType: 'completion' | 'internship' | 'job';
  companyName: string;
  companyCIN: string;      
  companyAddress: string;
  duration: string;
  cinNumber: string;
  signerName: string;
  CertificateId: String;
  signerTitle: string;
  date: string;
}

export type CertificateTheme = {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
};