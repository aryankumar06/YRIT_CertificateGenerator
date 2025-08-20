export interface Certificate {
  candidateName: string;
  collegeName: string;
  rollNumber: string;
  courseName: string;
  certificateType: 'completion' | 'internship' | 'job';
  companyName: string;
  signerName: string;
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