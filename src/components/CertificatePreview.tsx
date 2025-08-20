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
      await new Promise(resolve => setTimeout(resolve, 500));

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        letterRendering: true,
        foreignObjectRendering: true
      });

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
    switch (certificate.certificateType) {
      case 'completion':
        return `has successfully completed the course "${certificate.courseName}" from ${certificate.collegeName}${certificate.rollNumber ? ` with Roll Number ${certificate.rollNumber}` : ''}`;
      case 'internship':
        return `has successfully completed the internship program in "${certificate.courseName}" from ${certificate.collegeName}${certificate.rollNumber ? ` with Roll Number ${certificate.rollNumber}` : ''}`;
      case 'job':
        return `has demonstrated exceptional performance and successfully completed employment in the "${certificate.courseName}" role${certificate.collegeName ? ` at ${certificate.collegeName}` : ''}`;
      default:
        return 'for outstanding achievements and dedication';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200">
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

        <div className="bg-slate-50 rounded-lg p-4 overflow-hidden">
          <div className="transform scale-50 origin-top-left w-[200%] h-[141.4%]">
            <div
              ref={certificateRef}
              className="w-[1122px] h-[794px] bg-white relative overflow-hidden print-certificate"
              style={{
                aspectRatio: '1122/794',
                fontFamily: 'Arial, Helvetica, sans-serif',
                 margin: "0 auto"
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
                {/* Or use logo instead of text:
                <img 
                  src="/path-to-logo.png" 
                  alt="Watermark" 
                  className="w-[500px] opacity-5 select-none" 
                /> */}
              </div>

              {/* Certificate Content */}
              <div className="relative z-10 flex flex-col h-full items-center justify-between p-20">
                {/* Header */}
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
                    className="text-6xl font-bold text-slate-900 mb-2"
                    style={{ fontFamily: 'Times New Roman, serif', fontStyle: 'italic' }}
                  >
                    {certificate.candidateName || 'Candidate Name'}
                  </h2>
                  <div className="w-40 h-1 bg-gradient-to-r from-blue-700 via-yellow-500 to-blue-700 mx-auto rounded-full"></div>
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

                {/* Bottom Section */}
                <div className="flex justify-between w-full items-end pt-12">
                  {/* Date */}
                  <div className="text-left">
                    <div className="w-28 h-0.5 bg-slate-800 mb-2"></div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                      {certificate.date}
                    </p>
                  </div>

                  {/* Seal */}
                  <div className="text-center">
                    <div className="w-28 h-28 border-4 border-yellow-500 rounded-full flex items-center justify-center mb-2 bg-white shadow-md">
                      <p className="text-xs font-bold text-yellow-600 leading-tight">
                        {certificate.companyName.split(' ').map((word, i) => (
                          <div key={i}>{word}</div>
                        ))}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Official Seal
                    </p>
                  </div>

                  {/* Signature */}
                  <div className="text-right">
                    <div className="w-32 h-0.5 bg-slate-800 mb-2 ml-auto"></div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Authorized Signature
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                      {certificate.signerName}
                    </p>
                    <p className="text-sm text-slate-600">
                      {certificate.signerTitle}
                    </p>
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
