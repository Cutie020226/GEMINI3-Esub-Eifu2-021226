import React, { useState } from 'react';
import { FileSearch, AlertCircle, CheckCircle, Scale, BrainCircuit } from 'lucide-react';
import { ThemePalette, GenModel } from '../types';
import { review510kSubmission } from '../services/geminiService';

interface Props {
  palette: ThemePalette;
  lang: 'en' | 'zh-TW';
}

const Review510k: React.FC<Props> = ({ palette, lang }) => {
  const [submissionData, setSubmissionData] = useState('');
  const [guidanceData, setGuidanceData] = useState('');
  const [report, setReport] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [model, setModel] = useState<GenModel>('gemini-3-pro-preview');

  const handleReview = async () => {
    if (!submissionData || !guidanceData) return;
    setIsReviewing(true);
    setReport(null);
    
    const result = await review510kSubmission(submissionData, guidanceData, model);
    setReport(result);
    setIsReviewing(false);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-1/2 min-h-[300px]">
        
        {/* Input 1: Submission */}
        <div className="flex flex-col gap-2 rounded-2xl p-4 border" style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
           <div className="flex items-center gap-2 font-bold mb-2" style={{ color: palette.text }}>
              <FileSearch size={20} style={{ color: palette.primary }} />
              <h3>Submission Content</h3>
           </div>
           <textarea 
             value={submissionData}
             onChange={(e) => setSubmissionData(e.target.value)}
             placeholder="Paste device description, predicate comparison, or executive summary here..."
             className="flex-1 p-3 rounded-xl border focus:outline-none focus:ring-2 resize-none text-sm"
             style={{ 
               backgroundColor: palette.background, 
               borderColor: palette.secondary + '30', 
               color: palette.text,
               ['--tw-ring-color' as any]: palette.primary 
             }}
           />
        </div>

        {/* Input 2: Guidance */}
        <div className="flex flex-col gap-2 rounded-2xl p-4 border" style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
           <div className="flex items-center gap-2 font-bold mb-2" style={{ color: palette.text }}>
              <Scale size={20} style={{ color: palette.accent }} />
              <h3>Guidance / Standard</h3>
           </div>
           <textarea 
             value={guidanceData}
             onChange={(e) => setGuidanceData(e.target.value)}
             placeholder="Paste FDA Guidance text or Compliance Checklist criteria here..."
             className="flex-1 p-3 rounded-xl border focus:outline-none focus:ring-2 resize-none text-sm"
             style={{ 
               backgroundColor: palette.background, 
               borderColor: palette.secondary + '30', 
               color: palette.text,
               ['--tw-ring-color' as any]: palette.accent 
             }}
           />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center items-center gap-4">
        <select 
          value={model}
          onChange={(e) => setModel(e.target.value as GenModel)}
          className="p-3 rounded-xl border font-medium shadow-sm"
          style={{ backgroundColor: palette.surface, color: palette.text, borderColor: palette.secondary + '40' }}
        >
          <option value="gemini-3-pro-preview">Gemini 3.0 Pro (Deep Reasoning)</option>
          <option value="gemini-2.5-flash-latest">Gemini 2.5 Flash (Fast)</option>
        </select>

        <button 
          onClick={handleReview}
          disabled={isReviewing || !submissionData || !guidanceData}
          className="px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          style={{ backgroundColor: palette.primary }}
        >
          {isReviewing ? <BrainCircuit className="animate-spin" /> : <AlertCircle />}
          {isReviewing ? 'AI Reviewing...' : 'Start Gap Analysis'}
        </button>
      </div>

      {/* Output Report */}
      <div className="flex-1 rounded-2xl p-6 border shadow-inner overflow-y-auto" 
           style={{ backgroundColor: palette.background, borderColor: palette.secondary + '20' }}>
         {!report && !isReviewing && (
           <div className="h-full flex flex-col items-center justify-center opacity-40">
             <CheckCircle size={48} className="mb-4" />
             <p>Ready to review. Paste content above and click Start.</p>
           </div>
         )}
         
         {isReviewing && (
           <div className="h-full flex flex-col items-center justify-center animate-pulse">
             <div className="text-xl font-bold" style={{ color: palette.primary }}>Analyzing Regulatory Gaps...</div>
           </div>
         )}

         {report && (
           <div className="prose dark:prose-invert max-w-none">
             <h2 className="text-xl font-bold mb-4 border-b pb-2">510(k) Review Findings</h2>
             <div className="whitespace-pre-wrap font-mono text-sm">
               {report}
             </div>
           </div>
         )}
      </div>
    </div>
  );
};

export default Review510k;