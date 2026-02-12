import { PainterStyle, ThemePalette, Language } from './types';

// --- PAINTER THEMES ---
// 20 Styles inspired by famous painters
export const PAINTER_PALETTES: Record<PainterStyle, ThemePalette> = {
  Default: {
    name: 'Clean Slate',
    primary: '#3b82f6', secondary: '#64748b', accent: '#f59e0b',
    background: '#f8fafc', surface: '#ffffff', text: '#0f172a',
    darkBackground: '#0f172a', darkSurface: '#1e293b', darkText: '#f8fafc'
  },
  VanGogh: {
    name: 'Starry Night',
    primary: '#1d4e89', secondary: '#eebb4d', accent: '#c4cfd0',
    background: '#e3f2fd', surface: '#ffffff', text: '#0a2342',
    darkBackground: '#0a2342', darkSurface: '#16325B', darkText: '#f0f8ff'
  },
  Monet: {
    name: 'Water Lilies',
    primary: '#6a9c78', secondary: '#88a09e', accent: '#d6a3a3',
    background: '#f0f7f4', surface: '#ffffff', text: '#2c3e50',
    darkBackground: '#2c3e50', darkSurface: '#3e5871', darkText: '#e8f6f3'
  },
  Picasso: {
    name: 'Cubism',
    primary: '#e63946', secondary: '#457b9d', accent: '#f1faee',
    background: '#fdf0d5', surface: '#ffffff', text: '#1d3557',
    darkBackground: '#1d3557', darkSurface: '#457b9d', darkText: '#f1faee'
  },
  DaVinci: {
    name: 'Codex',
    primary: '#8d6e63', secondary: '#bcaaa4', accent: '#5d4037',
    background: '#efebe9', surface: '#ffffff', text: '#3e2723',
    darkBackground: '#3e2723', darkSurface: '#4e342e', darkText: '#d7ccc8'
  },
  Dali: {
    name: 'Persistence',
    primary: '#ff6f00', secondary: '#ffca28', accent: '#5d4037',
    background: '#fff8e1', surface: '#ffffff', text: '#3e2723',
    darkBackground: '#263238', darkSurface: '#37474f', darkText: '#eceff1'
  },
  Rembrandt: {
    name: 'Night Watch',
    primary: '#5d4037', secondary: '#8d6e63', accent: '#ffd54f',
    background: '#d7ccc8', surface: '#f5f5f5', text: '#212121',
    darkBackground: '#1a1a1a', darkSurface: '#333333', darkText: '#d7ccc8'
  },
  Warhol: {
    name: 'Pop Art',
    primary: '#e91e63', secondary: '#00bcd4', accent: '#ffeb3b',
    background: '#fafafa', surface: '#ffffff', text: '#212121',
    darkBackground: '#212121', darkSurface: '#424242', darkText: '#ffff00'
  },
  Matisse: {
    name: 'The Cut-Outs',
    primary: '#3f51b5', secondary: '#f44336', accent: '#4caf50',
    background: '#e8eaf6', surface: '#ffffff', text: '#1a237e',
    darkBackground: '#1a237e', darkSurface: '#283593', darkText: '#e8eaf6'
  },
  Klimt: {
    name: 'The Kiss',
    primary: '#ffd700', secondary: '#212121', accent: '#8e24aa',
    background: '#fffde7', surface: '#ffffff', text: '#212121',
    darkBackground: '#212121', darkSurface: '#424242', darkText: '#ffd700'
  },
  Munch: {
    name: 'The Scream',
    primary: '#ff5722', secondary: '#3f51b5', accent: '#ff9800',
    background: '#ffebee', surface: '#ffffff', text: '#212121',
    darkBackground: '#212121', darkSurface: '#3e2723', darkText: '#ffebee'
  },
  Kandinsky: {
    name: 'Composition VIII',
    primary: '#9c27b0', secondary: '#ffeb3b', accent: '#f44336',
    background: '#f3e5f5', surface: '#ffffff', text: '#212121',
    darkBackground: '#212121', darkSurface: '#311b92', darkText: '#f3e5f5'
  },
  Vermeer: {
    name: 'Pearl Earring',
    primary: '#1565c0', secondary: '#ffca28', accent: '#424242',
    background: '#e3f2fd', surface: '#ffffff', text: '#0d47a1',
    darkBackground: '#0d47a1', darkSurface: '#1565c0', darkText: '#e3f2fd'
  },
  Pollock: {
    name: 'Action Painting',
    primary: '#212121', secondary: '#9e9e9e', accent: '#f44336',
    background: '#fafafa', surface: '#ffffff', text: '#000000',
    darkBackground: '#000000', darkSurface: '#212121', darkText: '#fafafa'
  },
  Hokusai: {
    name: 'Great Wave',
    primary: '#0d47a1', secondary: '#e0f7fa', accent: '#b2ebf2',
    background: '#e1f5fe', surface: '#ffffff', text: '#01579b',
    darkBackground: '#01579b', darkSurface: '#0277bd', darkText: '#e1f5fe'
  },
  Basquiat: {
    name: 'Neo-Expressionism',
    primary: '#212121', secondary: '#d32f2f', accent: '#ffeb3b',
    background: '#eceff1', surface: '#ffffff', text: '#000000',
    darkBackground: '#000000', darkSurface: '#263238', darkText: '#ffeb3b'
  },
  OKeeffe: {
    name: 'Red Canna',
    primary: '#d32f2f', secondary: '#ffc107', accent: '#4caf50',
    background: '#fff8e1', surface: '#ffffff', text: '#b71c1c',
    darkBackground: '#b71c1c', darkSurface: '#c62828', darkText: '#fff8e1'
  },
  Hopper: {
    name: 'Nighthawks',
    primary: '#004d40', secondary: '#ffeb3b', accent: '#3e2723',
    background: '#e0f2f1', surface: '#ffffff', text: '#00695c',
    darkBackground: '#004d40', darkSurface: '#00695c', darkText: '#e0f2f1'
  },
  Rothko: {
    name: 'Color Field',
    primary: '#b71c1c', secondary: '#ff9800', accent: '#212121',
    background: '#ffebee', surface: '#ffffff', text: '#b71c1c',
    darkBackground: '#b71c1c', darkSurface: '#c62828', darkText: '#ffebee'
  },
  Kahlo: {
    name: 'Self-Portrait',
    primary: '#00796b', secondary: '#c2185b', accent: '#fbc02d',
    background: '#e0f2f1', surface: '#ffffff', text: '#004d40',
    darkBackground: '#004d40', darkSurface: '#00695c', darkText: '#e0f2f1'
  },
};

// --- TRANSLATIONS ---
export const TRANSLATIONS = {
  en: {
    title: "ReguAI",
    subtitle: "Medical Device Intelligence",
    nav: {
      dashboard: "Dashboard",
      idp: "Doc Processor",
      application: "TW Premarket",
      agents: "Agent Studio",
      review: "510(k) Review"
    },
    dashboard: {
      metrics: "System Metrics",
      riskMap: "Regulatory Risk Heatmap",
      wowWall: "WOW Status Wall",
      recent: "Recent Activity"
    },
    jackpot: {
      spin: "Inspire Me",
      label: "Select Painter Style"
    },
    actions: {
      upload: "Upload Document",
      analyze: "Analyze",
      processing: "Processing...",
      generate: "Generate Report"
    }
  },
  'zh-TW': {
    title: "智規 AI",
    subtitle: "醫療器材法規智慧系統",
    nav: {
      dashboard: "儀表板",
      idp: "文件處理",
      application: "台灣查驗登記",
      agents: "代理人工作坊",
      review: "510(k) 審查"
    },
    dashboard: {
      metrics: "系統指標",
      riskMap: "法規風險熱圖",
      wowWall: "WOW 動態牆",
      recent: "近期活動"
    },
    jackpot: {
      spin: "激發靈感",
      label: "選擇畫家風格"
    },
    actions: {
      upload: "上傳文件",
      analyze: "開始分析",
      processing: "處理中...",
      generate: "產生報告"
    }
  }
};