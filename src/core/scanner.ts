import { SECRET_PATTERNS } from "../patterns/definitions.js";
import { Finding, ScanResult } from "./types.js";
import { getFullGitLog, maskSecret, isGitRepository } from "./gitUtils.js";
import { isHighEntropy } from "./entropy.js";
import path from "path";

export async function runScan(targetPath: string): Promise<ScanResult> {
  const startTime = Date.now();
  const findings: Finding[] = [];
  
  if (!isGitRepository(targetPath)) {
    throw new Error("Git ge\u00e7mi\u015fi bulunamad\u0131.");
  }

  const logOutput = getFullGitLog(targetPath);
  const sections = logOutput.split("COMMIT_START|");
  
  let totalCommits = 0;

  for (const section of sections) {
    if (!section.trim()) continue;
    totalCommits++;

    const lines = section.split("\n");
    const header = lines[0].split("|");
    const hash = header[0];
    const author = header[1];
    const date = header[2];

    let currentFile = "unknown";

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith("--- a/") || line.startsWith("+++ b/")) {
        currentFile = line.slice(6);
        continue;
      }

      if (line.startsWith("+") && !line.startsWith("+++")) {
        const content = line.slice(1);
        
        for (const pattern of SECRET_PATTERNS) {
          const matches = content.matchAll(pattern.regex);
          for (const match of matches) {
            const secretValue = match[1] || match[0];
            
            if (pattern.id === "generic-api-key") {
              if (!isHighEntropy(secretValue)) {
                continue;
              }
            }

            findings.push({
              file: currentFile,
              line: i,
              patternId: pattern.id,
              patternLabel: pattern.label,
              match: maskSecret(secretValue),
              severity: pattern.severity,
              commitHash: hash,
              author,
              date
            });
          }
        }
      }
    }
  }

  return {
    totalFiles: 0,
    totalCommits,
    findings,
    duration: Date.now() - startTime,
    targetPath: path.resolve(targetPath)
  };
}
