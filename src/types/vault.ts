export type SnippetSection = 'effect' | 'component' | 'design';

export type ViewportSize = 'desktop' | 'laptop' | 'tablet' | 'mobile';

export interface CustomControlOption {
  id: string;
  label: string;
  type: 'color' | 'range' | 'select';
  cssVar: string;
  defaultValue: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: { label: string; value: string }[];
}

export interface Snippet {
  id: string;
  name: string;
  description: string;
  section: SnippetSection;
  category: string;
  tags: string[];
  cssProperties: string[];
  popularity: number;
  createdAt: string;
  featured?: boolean;
  html: string;
  css: string;
  js?: string;
  previewBg?: string;
  previewScale?: number;
  controls?: CustomControlOption[];
}

export interface FundamentalInteractiveProp {
  name: string;
  label: string;
  options: string[];
  defaultValue: string;
}

export interface FundamentalTopic {
  id: string;
  title: string;
  slug: string;
  group: 'Layout' | 'Box & Styling' | 'Selectors & State' | 'Motion & Effects' | 'Responsive & A11y';
  summary: string;
  explanation: string[];
  syntaxExample: string;
  keyRules: { property: string; description: string }[];
  demoHtml: string;
  demoCss: string;
  demoJs?: string;
  interactiveControls?: FundamentalInteractiveProp[];
}

export interface StarterTemplate {
  id: string;
  name: string;
  description: string;
  tag: string;
  html: string;
  css: string;
  js: string;
}

export type EditorThemeId = 'coastal-light' | 'clean-paper' | 'one-dark';
export type CodeBlockTheme = 'light' | 'dark';

export interface UserPreferences {
  editorTheme: EditorThemeId;
  codeBlockTheme: CodeBlockTheme;
  editorFontSize: number;
  tabSize: number;
  wordWrap: boolean;
  autoRunPreview: boolean;
  previewBackdrop: 'clean' | 'grid' | 'subtle';
  reducedMotion: boolean;
}

export interface PlaygroundState {
  html: string;
  css: string;
  js: string;
  activeTemplateId?: string;
  updatedAt: string;
}
