export enum ContentLength {
  SHORT = 'Short (approx. 100 words)',
  MEDIUM = 'Medium (approx. 300 words)',
  LONG = 'Long (approx. 600 words)',
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  iconName: string; // We'll map this string to an icon component
}

export interface UsageStats {
  durationMs: number;
  promptTokens: number;
  responseTokens: number;
  totalTokens: number;
}

export interface GeneratedContent {
  text: string;
  imageUrl?: string;
  textStats?: UsageStats;
  imageStats?: { durationMs: number };
}

export interface GenerationRequest {
  theme: Theme;
  length: ContentLength;
  context: string;
}