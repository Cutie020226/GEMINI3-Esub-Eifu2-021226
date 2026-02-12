import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, ArrowRight, Loader2, Settings2, RefreshCcw } from 'lucide-react';
import { ThemePalette, GenModel } from '../types';
import { extractDocumentData } from '../services/geminiService';

interface Props {
  palette: ThemePalette;
  lang: 'en' | 'zh-TW';
}

const DEFAULT_PROMPT = `Analyze this medical device document.
Extract the following:
1. Manufacturer Name
2. Device Name
3. Regulatory Classification
4. Intended Use
5. Any Contraindications

Format output as Markdown.`;

const DocProcessor: React.FC<Props> = ({ palette, lang }) => {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  
  // Advanced Settings
  const [showSettings, setShowSettings] = useState(false);
  const [model, setModel] = useState<GenModel>('gemini-2.5-flash-latest');
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleProcess = async () => {
    if (!file) return;
    setProcessing(true);
    setResult(null);

    const data = await extractDocumentData(file, prompt, model);
    
    setResult(data);
    setProcessing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Left Panel: Upload & Config */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Upload Zone */}
        <div 
          className="border-2 border-dashed rounded-2xl h-48 flex flex-col items-center justify-center gap-4 transition-colors hover:bg-opacity-5 relative overflow-hidden"
          style={{ borderColor: palette.secondary, backgroundColor: palette.surface }}
        >
          <input id="file-upload" type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} accept=".pdf,.png,.jpg,.jpeg,.txt,.md" />
          <div className="p-4 rounded-full bg-opacity-10 pointer-events-none" style={{ backgroundColor: palette.primary + '20' }}>
            <Upload size={32} style={{ color: palette.primary }} />
          </div>
          <div className="text-center pointer-events-none">
             <p className="font-bold" style={{ color: palette.primary }}>
               {file ? file.name : "Click or Drag to Upload"}
             </p>
             <p className="text-sm opacity-60" style={{ color: palette.text }}>PDF, Image, Text</p>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="flex-1 rounded-2xl p-5 border shadow-sm flex flex-col gap-4" 
             style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
            
            <div className="flex justify-between items-center pb-2 border-b" style={{ borderColor: palette.secondary + '20' }}>
              <div className="flex items-center gap-2 font-bold" style={{ color: palette.text }}>
                <Settings2 size={18} />
                <span>Extraction Settings</span>
              </div>
              <button onClick={() => setShowSettings(!showSettings)} className="text-xs hover:underline opacity-70" style={{ color: palette.primary }}>
                {showSettings ? 'Hide' : 'Expand'}
              </button>
            </div>

            <div className={`flex flex-col gap-4 transition-all duration-300 ${showSettings ? 'opacity-100' : 'opacity-80'}`}>
                {/* Model Selector */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold uppercase tracking-wider opacity-60" style={{ color: palette.text }}>AI Model</label>
                  <select 
                    value={model}
                    onChange={(e) => setModel(e.target.value as GenModel)}
                    className="p-2 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2"
                    style={{ 
                      backgroundColor: palette.background, 
                      color: palette.text,
                      borderColor: palette.secondary + '40',
                      ['--tw-ring-color' as any]: palette.primary 
                    }}
                  >
                    <option value="gemini-2.5-flash-latest">Gemini 2.5 Flash (Fast)</option>
                    <option value="gemini-3-flash-preview">Gemini 3.0 Flash (Balanced)</option>
                    <option value="gemini-3-pro-preview">Gemini 3.0 Pro (Reasoning)</option>
                  </select>
                </div>

                {/* Prompt Editor */}
                <div className="flex flex-col gap-1 flex-1">
                  <label className="text-xs font-semibold uppercase tracking-wider opacity-60" style={{ color: palette.text }}>Prompt</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="p-3 rounded-lg border text-sm focus:outline-none focus:ring-2 h-48 resize-none"
                    style={{ 
                      backgroundColor: palette.background, 
                      color: palette.text,
                      borderColor: palette.secondary + '40',
                      ['--tw-ring-color' as any]: palette.primary 
                    }}
                  />
                </div>
            </div>

            <button 
              onClick={handleProcess}
              disabled={processing || !file}
              className={`
                mt-auto py-3 px-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95
                ${!file ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
              `}
              style={{ backgroundColor: palette.accent }}
            >
              {processing ? <Loader2 className="animate-spin" size={18}/> : <ArrowRight size={18} />}
              {processing ? 'Analyzing Document...' : 'Start Extraction'}
            </button>
        </div>
      </div>

      {/* Right Panel: Results */}
      <div className="lg:col-span-8 rounded-2xl p-6 shadow-inner h-full overflow-y-auto border relative" 
           style={{ backgroundColor: palette.background, borderColor: palette.primary + '20' }}>
         
         {!result && !processing && (
           <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30 pointer-events-none p-8 text-center">
             <FileText size={64} strokeWidth={1} style={{ color: palette.secondary }} />
             <p className="mt-4 text-xl font-medium" style={{ color: palette.text }}>Waiting for document...</p>
             <p className="text-sm" style={{ color: palette.text }}>Upload a file and configure the prompt to extract structured data.</p>
           </div>
         )}
         
         {processing && (
           <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 dark:bg-black/50 backdrop-blur-sm z-10">
             <div className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mb-4" style={{ borderColor: palette.primary }}></div>
             <p className="font-bold animate-pulse" style={{ color: palette.text }}>Gemini is thinking...</p>
           </div>
         )}

         {result && (
           <div className="prose dark:prose-invert max-w-none animate-fade-in">
             <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
               <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                 <CheckCircle size={24} />
                 <span className="font-bold text-lg">Extraction Complete</span>
               </div>
               <button onClick={handleProcess} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors" title="Reprocess">
                 <RefreshCcw size={18} style={{ color: palette.text }} />
               </button>
             </div>
             
             {/* Markdown rendering simulation with pre-wrap */}
             <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed" style={{ color: palette.text }}>
               {result}
             </div>
           </div>
         )}
      </div>
    </div>
  );
};

export default DocProcessor;