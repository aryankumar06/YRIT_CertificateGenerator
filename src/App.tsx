import React, { useState } from 'react';
import CertificateForm from './components/CertificateForm';
import CertificatePreview from './components/CertificatePreview';
import { Certificate } from './types/Certificate';

function App() {
  const [certificate, setCertificate] = useState<Certificate>({
    candidateName: '',
    collegeName: '',
    rollNumber: '',
    courseName: '',
    certificateType: 'completion',
    companyName: 'YR IT Solutions',
    companyAddress: 'Gurugram, Haryana, India',
    cinNumber: 'UDYAM-HR-11-0057162',   // default CIN
    signerName: 'Ms. Yashika Sharma',
    signerTitle: 'CEO & Founder',
    duration: '',
    date: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' ,
    })
  });
  
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Apna Khud Ka Certificate Generator
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            This Website makes Completion Certificate for YR IT Solutions.
            Iss se jada Decription nhi hai 
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="order-2 lg:order-1">
            <CertificateForm 
              certificate={certificate}
              setCertificate={setCertificate}
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <CertificatePreview certificate={certificate} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;