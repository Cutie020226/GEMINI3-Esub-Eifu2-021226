export type Language = 'en' | 'zh-TW';

export type PainterStyle = 
  | 'Default' | 'VanGogh' | 'Monet' | 'Picasso' | 'DaVinci' 
  | 'Dali' | 'Rembrandt' | 'Warhol' | 'Matisse' | 'Klimt' 
  | 'Munch' | 'Kandinsky' | 'Vermeer' | 'Pollock' | 'Hokusai' 
  | 'Basquiat' | 'OKeeffe' | 'Hopper' | 'Rothko' | 'Kahlo';

export interface ThemePalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string; // Light mode bg
  surface: string;    // Light mode card/panel
  text: string;
  darkBackground: string;
  darkSurface: string;
  darkText: string;
}

export type Tab = 'dashboard' | 'idp' | 'application' | 'agents' | 'review';

export interface AgentConfig {
  name: string;
  role: string;
  model: string;
  description: string;
}

export interface Metric {
  label: string;
  value: string | number;
  change: number; // percentage
  trend: 'up' | 'down' | 'neutral';
}

export interface RiskItem {
  category: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  score: number;
}

export type GenModel = 'gemini-2.5-flash-latest' | 'gemini-3-flash-preview' | 'gemini-3-pro-preview';

export interface TWApplicationForm {
  applicantName: string;
  manufacturerName: string;
  manufacturerCountry: string;
  deviceNameEn: string;
  deviceNameZh: string;
  classification: 'Class I' | 'Class II' | 'Class III';
  intendedUse: string;
}

export interface ReviewSession {
  submissionText: string;
  guidanceText: string;
  gaps: string[];
  complianceScore: number;
  summary: string;
}