import React, { useRef } from 'react';
import { Certificate } from '../types/Certificate';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, Award } from 'lucide-react';

interface CertificatePreviewProps {
  certificate: Certificate;
}

const CertificatePreview: React.FC<CertificatePreviewProps> = ({ certificate }) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!certificateRef.current) return;

    try {
      await document.fonts.ready;
      await new Promise(resolve => setTimeout(resolve, 300));

      const source = certificateRef.current;
      const clone = source.cloneNode(true) as HTMLElement;
      clone.style.position = 'fixed';
      clone.style.left = '-10000px';
      clone.style.top = '0';
      clone.style.width = '1122px';
      clone.style.height = '794px';
      clone.style.transform = 'none';
      clone.style.zoom = '1';
      clone.classList.remove('print-certificate');
      document.body.appendChild(clone);

      const canvas = await html2canvas(clone, {
        scale: 4,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      document.body.removeChild(clone);

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

      const fileName = `${certificate.candidateName || 'Certificate'}_${certificate.certificateType}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const getCertificateTitle = () => {
    switch (certificate.certificateType) {
      case 'completion':
        return 'CERTIFICATE OF COMPLETION';
      case 'internship':
        return 'INTERNSHIP CERTIFICATE';
      case 'job':
        return 'CERTIFICATE OF ACHIEVEMENT';
      default:
        return 'CERTIFICATE';
    }
  };

  const getCertificateDescription = () => {
    const { courseName, collegeName, rollNumber, duration, startDate, endDate } = certificate;

    switch (certificate.certificateType) {
      case 'completion':
        return `has successfully completed the course "${courseName}" from ${collegeName}${rollNumber ? ` with Roll Number ${rollNumber}` : ''}. This program spanned ${duration || 'N/A'} (from ${startDate || 'Start Date'} to ${endDate || 'End Date'}). During the tenure, he/she has performed consistently well, demonstrating dedication, strong learning abilities, and professionalism throughout the program.`;
      case 'internship':
        return `has successfully completed an internship in "${courseName}" at ${collegeName}. The internship lasted ${duration || 'N/A'} (from ${startDate || 'Start Date'} to ${endDate || 'End Date'}). Throughout the internship, he/she showed commendable performance, strong analytical skills, and dedication towards assigned tasks.`;
      case 'job':
        return `has successfully served in the "${courseName}" role${collegeName ? ` at ${collegeName}` : ''}. The employment duration was ${duration || 'N/A'} (from ${startDate || 'Start Date'} to ${endDate || 'End Date'}). During this tenure, he/she demonstrated exceptional commitment, responsibility, and professionalism.`;
      default:
        return 'for outstanding achievements and dedication.';
    }
  };

  const certificateId =
    certificate.certificateId ||
    `CERT-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, '0')}`;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            Certificate Preview
          </h2>

          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Download className="w-3 h-3" />
            Download PDF
          </button>
        </div>

        {/* Certificate Canvas */}
        <div className="bg-slate-50 rounded-lg p-4 overflow-hidden">
          <div className="transform scale-50 origin-top-left w-[200%] h-[141.4%]">
            <div
              ref={certificateRef}
              className="w-[1122px] h-[794px] bg-white relative overflow-hidden print-certificate"
              style={{
                aspectRatio: '1122/794',
                fontFamily: 'Arial, Helvetica, sans-serif',
                margin: '0 auto'
              }}
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-lg border-8 border-transparent">
                <div
                  className="absolute inset-0 rounded-lg border-[6px] border-transparent"
                  style={{
                    borderImage: 'linear-gradient(90deg, #1e3a8a, #facc15, #1e40af) 1'
                  }}
                ></div>
              </div>

              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className="text-8xl font-bold text-blue-900 opacity-5 select-none uppercase tracking-widest"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {certificate.companyName || 'COMPANY'}
                </div>
              </div>

              {/* Certificate ID */}
              <div className="absolute top-6 right-8 text-sm font-semibold text-gray-700">
                Certificate ID: {certificateId}
              </div>

              {/* ---- BLUE LOGO TOP LEFT ---- */}
              <div className="absolute top-6 left-8">
                <img src="src\public\hzt logo.svg (1).svg" alt="Company Logo" className="w-48 h-30" />
              </div>

              {/* Certificate Content */}
              <div className="relative z-10 flex flex-col h-full items-center justify-between p-20">
                {/* Title */}
                <div className="text-center">
                  <h1
                    className="text-5xl font-bold text-blue-900 mb-4 tracking-widest"
                    style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.15em' }}
                  >
                    {getCertificateTitle()}
                  </h1>
                  <p className="text-slate-500 uppercase text-sm tracking-[0.35em]">
                    This certificate is proudly presented to
                  </p>
                </div>

                {/* Candidate Name */}
                <div className="text-center my-8">
                  <h2
                    className="text-5xl font-bold text-slate-900 mb-2"
                    style={{ fontFamily: 'Times New Roman, serif', fontStyle: 'italic' }}
                  >
                    {certificate.candidateName || 'Candidate Name'}
                  </h2>
                  <div className="w-50 min-h-0.5 bg-gradient-to-r from-blue-700 via-yellow-500 to-blue-700 mx-auto rounded-full mt-5"></div>
                </div>

                {/* Description */}
                <div className="max-w-3xl text-center mb-12">
                  <p
                    className="text-lg text-slate-700 leading-relaxed"
                    style={{ fontFamily: 'Arial, sans-serif', lineHeight: '1.7' }}
                  >
                    {getCertificateDescription()}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex justify-between w-full items-end pt-12">
                  {/* Date */}
                  <div className="text-left">
                    <div className="w-28 h-0.5 bg-slate-800 mb-2"></div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Issue Date</p>
                    <p className="text-base font-semibold text-slate-800">{certificate.date}</p>
                  </div>

                  {/* Seal and Address */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-28 h-28 border-4 border-yellow-500 rounded-full flex items-center justify-center mb-3 bg-white shadow-md">
                      <p className="text-xs font-bold text-yellow-600 leading-tight">
                        {(certificate.companyName || 'YR IT Solutions').split(' ').map((word, i) => (
                          <div key={i}>{word}</div>
                        ))}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Official Seal
                    </p>
                    <p className="text-sm font-medium">{certificate.companyName || 'YR IT Solutions'}</p>
                    <p className="text-xs text-gray-600">{certificate.companyAddress || 'Gurugram, Haryana, India'}</p>
                    <p className="text-xs text-gray-600">
                      CIN: {certificate.cinNumber || 'UDYAM-HR-11-0057162'}
                    </p>

                    {/* ---- BLACK & WHITE LOGO BELOW CIN ---- */}
                    <div className="mt-2">
                      <img src="src\public\1000268635.png" alt="BW Logo" className="w-16 h-auto mx-auto" />
                    </div>
                  </div>

                  {/* Signature */}
                  <div className="text-right">
                    
                    
                    <div className="mb-2">
                      <img
                        src="src\public\file_2025-09-01_16.01.18.png"
                        alt="Authorized Sign"
                        className="w-40 h-auto ml-auto"
                      />
                    </div>
                    <div className="w-32 h-0.5 bg-slate-800 mb-2 ml-auto"></div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Authorized Signature
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                      {certificate.signerName}
                    </p>
                    <p className="text-sm text-slate-600">{certificate.signerTitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  );
};

export default CertificatePreview;
