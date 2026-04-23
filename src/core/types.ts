export interface Finding {
  file: string;
  line: number;
  patternId: string;
  patternLabel: string;
  match: string; // Maskelenmi\u015f hali g\u00f6sterilecek
  severity: "high" | "medium" | "low";
  commitHash?: string;
  author?: string;
  date?: string;
}

export interface ScanResult {
  totalFiles: number;
  totalCommits: number;
  findings: Finding[];
  duration: number;
  targetPath: string;
}
