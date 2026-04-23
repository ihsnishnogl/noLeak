import { execSync } from "node:child_process";

export function isGitRepository(cwd: string): boolean {
  try {
    execSync("git rev-parse --is-inside-work-tree", { cwd, stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

export function getFullGitLog(cwd: string): string {
  // -p: diff g\u00f6ster, --all: t\u00fcm dallar\u0131 tara
  return execSync("git log -p --all --pretty=format:\"COMMIT_START|%H|%an|%ad\"", {
    cwd,
    maxBuffer: 10 * 1024 * 1024, // 10MB buffer (b\u00fcy\u00fck projeler i\u00e7in)
    encoding: "utf8"
  });
}

export function maskSecret(secret: string): string {
  if (secret.length <= 8) return "********";
  return `${secret.slice(0, 4)}****${secret.slice(-4)}`;
}
