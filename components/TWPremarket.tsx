import React, { useState, useRef } from 'react';
import { ClipboardList, Wand2, Save, Send, Download, Upload as UploadIcon, FileJson, RefreshCw, Trash2 } from 'lucide-react';
import { ThemePalette, TWApplicationForm } from '../types';
import { autoFillTWApplication } from '../services/geminiService';

interface Props {
  palette: ThemePalette;
  lang: 'en' | 'zh-TW';
}

const emptyForm: TWApplicationForm = {
  applicantName: '',
  manufacturerName: '',
  manufacturerCountry: '',
  deviceNameEn: '',
  deviceNameZh: '',
  classification: 'Class II',
  intendedUse: ''
};

const MOCK_APPLICATION: TWApplicationForm = {
  applicantName: "Apex Medical Solutions Taiwan Branch",
  manufacturerName: "Apex MedCorp Innovations",
  manufacturerCountry: "United States",
  deviceNameEn: "Quantum Pulse Monitor X5",
  deviceNameZh: "量子脈搏監測儀 X5",
  classification: "Class II",
  intendedUse: "此設備用於連續監測成人患者的生命體徵，包括心率、血氧飽和度和血壓。僅限醫院環境下由專業醫療人員使用。"
};

const TWPremarket: React.FC<Props> = ({ palette, lang }) => {
  const [formData, setFormData] = useState<TWApplicationForm>(emptyForm);
  const [rawInput, setRawInput] = useState('');
  const [isMagicFilling, setIsMagicFilling] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleMagicFill = async () => {
    if (!rawInput) return;
    setIsMagicFilling(true);
    const filledData = await autoFillTWApplication(rawInput);
    if (filledData) {
      setFormData(prev => ({ ...prev, ...filledData }));
    }
    setIsMagicFilling(false);
  };

  const handleInputChange = (field: keyof TWApplicationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDownload = () => {
    const jsonString = JSON.stringify(formData, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tw-premarket-${formData.deviceNameEn.replace(/\s+/g, '-').toLowerCase() || 'draft'}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        setFormData(prev => ({ ...prev, ...json }));
      } catch (error) {
        alert("Failed to load JSON file. Please ensure it is a valid application file.");
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const loadDefault = () => {
    setFormData(MOCK_APPLICATION);
  };

  const clearForm = () => {
    if (confirm("Are you sure you want to clear all fields?")) {
      setFormData(emptyForm);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      
      {/* Sidebar: Controls & Progress */}
      <div className="lg:w-1/3 flex flex-col gap-4">
        
        {/* Data Management Card */}
        <div className="p-5 rounded-2xl border shadow-sm flex flex-col gap-3" 
             style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
            <h4 className="font-bold flex items-center gap-2 text-sm uppercase tracking-wider opacity-80" style={{ color: palette.text }}>
              <FileJson size={16} /> Data Management
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={loadDefault}
                className="p-2 rounded-lg text-xs font-bold border transition-colors hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center gap-1"
                style={{ borderColor: palette.secondary + '40', color: palette.text }}
                title="Load Mock Application"
              >
                <RefreshCw size={14} /> Load Default
              </button>
              <button 
                onClick={handleDownload}
                className="p-2 rounded-lg text-xs font-bold border transition-colors hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center gap-1"
                style={{ borderColor: palette.secondary + '40', color: palette.text }}
                title="Download JSON"
              >
                <Download size={14} /> Save JSON
              </button>
            </div>

            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept=".json"
            />
            <button 
              onClick={handleUploadClick}
              className="w-full p-3 rounded-lg text-xs font-bold border-2 border-dashed transition-colors hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center gap-2"
              style={{ borderColor: palette.primary + '40', color: palette.primary }}
            >
              <UploadIcon size={14} /> Upload Application JSON
            </button>
            
            <button 
              onClick={clearForm}
              className="mt-1 w-full p-2 rounded-lg text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-center gap-2 transition-colors"
            >
              <Trash2 size={14} /> Clear Form
            </button>
        </div>

        {/* Magic Fill Card */}
        <div className="p-6 rounded-2xl shadow-lg border relative overflow-hidden" 
             style={{ backgroundColor: palette.primary, color: '#fff' }}>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Wand2 size={120} />
          </div>
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
            <Wand2 size={20} /> Magic Fill
          </h3>
          <p className="text-sm opacity-90 mb-4">
            Paste raw product descriptions, IFUs, or emails here. AI will automatically structure the application form for you.
          </p>
          <textarea 
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="w-full h-32 rounded-xl bg-white/10 border border-white/20 p-3 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none text-white"
            placeholder="Paste text here..."
          />
          <button
            onClick={handleMagicFill}
            disabled={isMagicFilling || !rawInput}
            className="mt-4 w-full py-2 bg-white text-primary font-bold rounded-lg shadow hover:bg-opacity-90 transition-all flex justify-center items-center gap-2"
          >
            {isMagicFilling ? <span className="animate-spin">✨</span> : <Wand2 size={16} />}
            {isMagicFilling ? 'Magic is happening...' : 'Auto-Fill Form'}
          </button>
        </div>

        {/* Step Indicator */}
        <div className="p-6 rounded-2xl border shadow-sm" style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
           <h4 className="font-bold mb-4" style={{ color: palette.text }}>Application Progress</h4>
           <div className="space-y-4">
             {[1, 2, 3].map(step => (
               <div key={step} className="flex items-center gap-3">
                 <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300`}
                    style={{ 
                      backgroundColor: activeStep >= step ? palette.accent : palette.secondary + '20',
                      color: activeStep >= step ? '#fff' : palette.text
                    }}
                 >
                   {step}
                 </div>
                 <div className="flex-1 h-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div 
                      className="h-full rounded-full transition-all duration-500" 
                      style={{ width: activeStep >= step ? '100%' : '0%', backgroundColor: palette.accent }} 
                    />
                 </div>
               </div>
             ))}
             <div className="flex justify-between text-xs font-medium opacity-60 pt-1" style={{ color: palette.text }}>
                <span>General</span>
                <span>Product</span>
                <span>Submit</span>
             </div>
           </div>
        </div>
      </div>

      {/* Main Form Area */}
      <div className="flex-1 rounded-2xl p-8 shadow-sm border overflow-y-auto" 
           style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
        
        <div className="flex items-center justify-between mb-6 pb-4 border-b" style={{ borderColor: palette.secondary + '20' }}>
          <div className="flex items-center gap-3">
            <ClipboardList size={28} style={{ color: palette.secondary }} />
            <h2 className="text-2xl font-bold" style={{ color: palette.text }}>
               Taiwan FDA Premarket Application
            </h2>
          </div>
          <div className="text-xs font-mono opacity-50 hidden md:block" style={{ color: palette.text }}>
             TFDA-FORM-v2.4
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section 1 */}
          <div className="col-span-full mb-2">
            <h3 className="text-lg font-bold border-l-4 pl-3" style={{ color: palette.primary, borderColor: palette.accent }}>
              1. Applicant & Manufacturer
            </h3>
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Applicant Name (TW)</label>
             <input 
               type="text" 
               value={formData.applicantName}
               onChange={(e) => handleInputChange('applicantName', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               placeholder="e.g. Apex Medical Taiwan Branch"
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Manufacturer Name</label>
             <input 
               type="text" 
               value={formData.manufacturerName}
               onChange={(e) => handleInputChange('manufacturerName', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               placeholder="e.g. Apex MedCorp Inc."
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Country</label>
             <input 
               type="text" 
               value={formData.manufacturerCountry}
               onChange={(e) => handleInputChange('manufacturerCountry', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               placeholder="e.g. USA"
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>

           {/* Section 2 */}
           <div className="col-span-full mt-6 mb-2">
            <h3 className="text-lg font-bold border-l-4 pl-3" style={{ color: palette.primary, borderColor: palette.accent }}>
              2. Product Details
            </h3>
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Device Name (EN)</label>
             <input 
               type="text" 
               value={formData.deviceNameEn}
               onChange={(e) => handleInputChange('deviceNameEn', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               placeholder="e.g. Quantum Pulse Monitor"
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Device Name (ZH)</label>
             <input 
               type="text" 
               value={formData.deviceNameZh}
               onChange={(e) => handleInputChange('deviceNameZh', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               placeholder="e.g. 量子脈搏監測儀"
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>

          <div className="flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Risk Classification</label>
             <select 
               value={formData.classification}
               onChange={(e) => handleInputChange('classification', e.target.value as any)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 transition-shadow"
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             >
               <option>Class I</option>
               <option>Class II</option>
               <option>Class III</option>
             </select>
          </div>

          <div className="col-span-full flex flex-col gap-1">
             <label className="text-sm font-semibold" style={{ color: palette.text }}>Intended Use (Traditional Chinese)</label>
             <textarea 
               value={formData.intendedUse}
               onChange={(e) => handleInputChange('intendedUse', e.target.value)}
               className="p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 h-32 transition-shadow resize-y"
               placeholder="請輸入繁體中文適應症..."
               style={{ borderColor: palette.secondary + '40', color: palette.text, ['--tw-ring-color' as any]: palette.primary }}
             />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-4 border-t pt-6" style={{ borderColor: palette.secondary + '20' }}>
          <button 
             onClick={handleDownload}
             className="px-6 py-3 rounded-xl border font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
             style={{ borderColor: palette.text, color: palette.text }}
          >
            <Save size={18} /> Save Draft
          </button>
          <button 
             className="px-6 py-3 rounded-xl font-bold text-white shadow-lg flex items-center gap-2 hover:scale-105 transition-transform active:scale-95"
             style={{ backgroundColor: palette.primary }}
          >
            <Send size={18} /> Submit Application
          </button>
        </div>

      </div>
    </div>
  );
};

export default TWPremarket;