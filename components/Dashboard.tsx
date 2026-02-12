import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { Activity, ShieldCheck, FileText, Zap, AlertTriangle } from 'lucide-react';
import { ThemePalette, RiskItem } from '../types';
import { analyzeRegulatoryRisk } from '../services/geminiService';

interface Props {
  palette: ThemePalette;
  lang: 'en' | 'zh-TW';
}

const mockData = [
  { name: 'Jan', docs: 40, compliance: 24, amt: 2400 },
  { name: 'Feb', docs: 30, compliance: 13, amt: 2210 },
  { name: 'Mar', docs: 20, compliance: 98, amt: 2290 },
  { name: 'Apr', docs: 27, compliance: 39, amt: 2000 },
  { name: 'May', docs: 18, compliance: 48, amt: 2181 },
];

const Dashboard: React.FC<Props> = ({ palette, lang }) => {
  const [risks, setRisks] = useState<RiskItem[]>([
    { category: 'Clinical', riskLevel: 'Low', score: 20 },
    { category: 'Biocompat.', riskLevel: 'Medium', score: 55 },
    { category: 'Labeling', riskLevel: 'Low', score: 10 },
    { category: 'Software', riskLevel: 'High', score: 85 },
    { category: 'Cybersec', riskLevel: 'High', score: 78 },
  ]);

  // Simulate AI Loading Risks on mount
  useEffect(() => {
    // In a real app, this would call analyzeRegulatoryRisk with recent doc context
    const timer = setTimeout(() => {
       // Just creating a dynamic effect
       setRisks(prev => prev.map(p => ({...p, score: Math.floor(Math.random() * 60) + 20 })));
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: FileText, label: 'Documents', value: '1,284', trend: '+12%' },
          { icon: ShieldCheck, label: 'Compliance Rate', value: '94.2%', trend: '+3%' },
          { icon: Zap, label: 'Agent Runs', value: '8,432', trend: '+28%' },
          { icon: AlertTriangle, label: 'Critical Alerts', value: '3', trend: '-50%' },
        ].map((kpi, idx) => (
          <div key={idx} className="p-6 rounded-2xl shadow-sm border transition-all hover:scale-105" 
               style={{ backgroundColor: palette.surface, borderColor: palette.primary + '30' }}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium opacity-70" style={{ color: palette.text }}>{kpi.label}</p>
                <h3 className="text-3xl font-bold mt-2" style={{ color: palette.primary }}>{kpi.value}</h3>
              </div>
              <div className="p-3 rounded-xl bg-opacity-10" style={{ backgroundColor: palette.secondary + '20', color: palette.secondary }}>
                <kpi.icon size={24} />
              </div>
            </div>
            <span className="text-xs font-semibold mt-4 block text-green-500">{kpi.trend} vs last month</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl shadow-sm border" style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: palette.text }}>
            <Activity size={20} /> Processing Volume
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" stroke={palette.text} />
                <YAxis stroke={palette.text} />
                <Tooltip 
                  contentStyle={{ backgroundColor: palette.surface, borderColor: palette.primary, color: palette.text }}
                />
                <Bar dataKey="docs" fill={palette.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="compliance" fill={palette.secondary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* WOW Feature: Regulatory Risk Heatmap (Radar) */}
        <div className="p-6 rounded-2xl shadow-sm border relative overflow-hidden" style={{ backgroundColor: palette.surface, borderColor: palette.primary + '20' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold" style={{ color: palette.text }}>Risk Radar</h3>
            <span className="px-2 py-1 text-xs rounded-full text-white animate-pulse" style={{ backgroundColor: palette.accent }}>AI LIVE</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={risks}>
                <PolarGrid opacity={0.3} />
                <PolarAngleAxis dataKey="category" tick={{ fill: palette.text, fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar
                  name="Risk Score"
                  dataKey="score"
                  stroke={palette.accent}
                  fill={palette.accent}
                  fillOpacity={0.5}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* WOW Wall - Gamified Status */}
      <div className="p-6 rounded-2xl shadow-lg border-l-4" 
           style={{ 
             backgroundColor: palette.surface, 
             borderColor: palette.primary,
             borderLeftColor: palette.primary
           }}>
        <h3 className="text-xl font-bold mb-4" style={{ color: palette.text }}>WOW Status Wall</h3>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3].map((i) => (
             <div key={i} className="min-w-[250px] p-4 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 flex flex-col gap-2 transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Just Now
                </div>
                <p className="font-semibold text-sm" style={{ color: palette.text }}>
                   Agent "Dr. Regulatory" extracted 45 entities from 510(k) Section 5.
                </p>
                <div className="mt-2 text-xs px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-100 w-fit">
                   Saved 1.5 hours
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;