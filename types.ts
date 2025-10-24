
export interface FormatAnalysis {
  formatId: string;
  name: string;
  sample: string;
  analysis: string;
  isHandled: boolean;
  regex: string;
}

export interface ExtractedCredentials {
  url?: string;
  username?: string;
  password?: string;
  [key: string]: string | undefined;
}
