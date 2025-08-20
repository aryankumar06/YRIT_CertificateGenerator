import React from 'react';
import { Certificate } from '../types/Certificate';
import { Award, Building, Hash, BookOpen, User, Calendar } from 'lucide-react';

interface CertificateFormProps {
  certificate: Certificate;
  setCertificate: (certificate: Certificate) => void;
}

const CertificateForm: React.FC<CertificateFormProps> = ({ certificate, setCertificate }) => {
  const handleInputChange = (field: keyof Certificate, value: string) => {
    setCertificate({ ...certificate, [field]: value });
  };

  const certificateTypes = [
    { value: 'completion', label: 'Completion Certificate', icon: Award },
    { value: 'internship', label: 'Internship Certificate', icon: BookOpen },
    { value: 'job', label: 'Job Completion Certificate', icon: Building }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <Award className="w-5 h-5 text-white" />
        </div>
        Certificate Details
      </h2>

      <div className="space-y-6">
        {/* Certificate Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Certificate Type
          </label>
          <div className="grid grid-cols-1 gap-3">
            {certificateTypes.map(({ value, label, icon: Icon }) => (
              <label
                key={value}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  certificate.certificateType === value
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="certificateType"
                  value={value}
                  checked={certificate.certificateType === value}
                  onChange={(e) => handleInputChange('certificateType', e.target.value as Certificate['certificateType'])}
                  className="sr-only"
                />
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Candidate Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Candidate Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={certificate.candidateName}
              onChange={(e) => handleInputChange('candidateName', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter full name"
            />
          </div>
        </div>

        {/* College Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            College/Institution Name
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={certificate.collegeName}
              onChange={(e) => handleInputChange('collegeName', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter college/institution name"
            />
          </div>
        </div>

        {/* Roll Number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            University Roll Number
          </label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={certificate.rollNumber}
              onChange={(e) => handleInputChange('rollNumber', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter roll number"
            />
          </div>
        </div>

        {/* Course Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Course Name
          </label>
          <div className="relative">
            <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={certificate.courseName}
              onChange={(e) => handleInputChange('courseName', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter course name"
            />
          </div>
        </div>

        {/* Company Details */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-slate-800 mb-4">Company Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={certificate.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter company name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Signer Name
                </label>
                <input
                  type="text"
                  value={certificate.signerName}
                  onChange={(e) => handleInputChange('signerName', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={certificate.signerTitle}
                  onChange={(e) => handleInputChange('signerTitle', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Position/Title"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Issue Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="date"
              value={new Date(certificate.date).toISOString().split('T')[0]}
              onChange={(e) => handleInputChange('date', new Date(e.target.value).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              }))}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateForm;