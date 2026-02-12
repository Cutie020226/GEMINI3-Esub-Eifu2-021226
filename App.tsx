import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, ClipboardList, Bot, Search, Moon, Sun, Globe } from 'lucide-react';
import { PainterStyle, Tab, Language } from './types';
import { PAINTER_PALETTES, TRANSLATIONS } from './constants';
import ThemeJackpot from './components/ThemeJackpot';
import Dashboard from './components/Dashboard';
import DocProcessor from './components/DocProcessor';
import AgentRunner from './components/AgentRunner';
import TWPremarket from './components/TWPremarket';
import Review510k from './components/Review510k';

// Import CSS is handled by Tailwind CDN in index.html, no import needed here.

export default function App() {
  const [style, setStyle] = useState<PainterStyle>('Default');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const palette = PAINTER_PALETTES[style];
  const t = TRANSLATIONS[lang];

  // Apply CSS variables for dynamic painter themes
  useEffect(() => {
    const root = document.documentElement;
    const isDark = mode === 'dark';
    
    root.style.setProperty('--color-primary', palette.primary);
    root.style.setProperty('--color-secondary', palette.secondary);
    root.style.setProperty('--color-accent', palette.accent);
    root.style.setProperty('--color-background', isDark ? palette.darkBackground : palette.background);
    root.style.setProperty('--color-surface', isDark ? palette.darkSurface : palette.surface);
    root.style.setProperty('--color-text', isDark ? palette.darkText : palette.text);

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [style, mode, palette]);

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 w-full text-left
        ${activeTab === tab ? 'shadow-md font-bold' : 'opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5'}
      `}
      style={{ 
        backgroundColor: activeTab === tab ? palette.primary : 'transparent',
        color: activeTab === tab ? '#ffffff' : 'inherit'
      }}
    >
      <Icon size={20} />
      <span className="hidden md:block">{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen bg-background text-text transition-colors duration-500 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-20 md:w-64 flex flex-col p-4 gap-6 border-r border-gray-200 dark:border-gray-800 bg-surface shadow-xl z-20">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
           <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-lg" style={{ backgroundColor: palette.accent }}>
              <Bot className="text-white" />
           </div>
           <div className="hidden md:block">
             <h1 className="text-xl font-bold tracking-tight">{t.title}</h1>
             <p className="text-xs opacity-60 uppercase tracking-widest">{t.subtitle}</p>
           </div>
        </div>

        {/* Jackpot Theme Selector */}
        <div className="hidden md:block">
          <ThemeJackpot currentStyle={style} onStyleChange={setStyle} lang={lang} />
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2 mt-4">
          <NavItem tab="dashboard" icon={LayoutDashboard} label={t.nav.dashboard} />
          <NavItem tab="idp" icon={FileText} label={t.nav.idp} />
          <NavItem tab="application" icon={ClipboardList} label={t.nav.application} />
          <NavItem tab="agents" icon={Bot} label={t.nav.agents} />
          <NavItem tab="review" icon={Search} label={t.nav.review} />
        </nav>

        {/* Bottom Settings */}
        <div className="flex flex-col gap-2">
           <button 
             onClick={() => setLang(l => l === 'en' ? 'zh-TW' : 'en')}
             className="flex items-center gap-3 px-4 py-2 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5"
           >
             <Globe size={18} />
             <span className="hidden md:block">{lang === 'en' ? 'English' : '繁體中文'}</span>
           </button>

           <button 
             onClick={() => setMode(m => m === 'light' ? 'dark' : 'light')}
             className="flex items-center gap-3 px-4 py-2 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5"
           >
             {mode === 'light' ? <Moon size={18} /> : <Sun size={18} />}
             <span className="hidden md:block">{mode === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Top Header (Mobile Jackpot) */}
        <div className="md:hidden p-4 sticky top-0 bg-surface z-10 border-b flex justify-between items-center">
           <ThemeJackpot currentStyle={style} onStyleChange={setStyle} lang={lang} />
        </div>

        <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-full flex flex-col">
          <header className="mb-8">
             <h2 className="text-3xl font-bold animate-fade-in-up" style={{ color: palette.text }}>
                {activeTab === 'dashboard' && t.nav.dashboard}
                {activeTab === 'idp' && t.nav.idp}
                {activeTab === 'application' && t.nav.application}
                {activeTab === 'agents' && t.nav.agents}
                {activeTab === 'review' && t.nav.review}
             </h2>
             <p className="opacity-60">AI-Powered Regulatory Assistant connected.</p>
          </header>

          <div className="flex-1 rounded-3xl p-1 animate-fade-in shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10">
             {activeTab === 'dashboard' && <Dashboard palette={palette} lang={lang} />}
             {activeTab === 'idp' && <DocProcessor palette={palette} lang={lang} />}
             {activeTab === 'agents' && <AgentRunner palette={palette} lang={lang} />}
             {activeTab === 'application' && <TWPremarket palette={palette} lang={lang} />}
             {activeTab === 'review' && <Review510k palette={palette} lang={lang} />}
          </div>
        </div>
      </main>
    </div>
  );
}