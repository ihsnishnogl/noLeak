export interface SecretPattern {
  id: string;
  label: string;
  regex: RegExp;
  description: string;
  severity: "high" | "medium" | "low";
}

export const SECRET_PATTERNS: SecretPattern[] = [
  {
    id: "openai-api-key",
    label: "OpenAI API Key",
    regex: /sk-[a-zA-Z0-9]{48}/g,
    description: "OpenAI platformuna tam eri\u015fim sa\u011flayan anahtar.",
    severity: "high",
  },
  {
    id: "aws-access-key",
    label: "AWS Access Key ID",
    regex: /(A3T[A-Z0-9]|AKIA|AGPA|AIDA|AROA|AIPA|ANPA|ANVA|ASIA)[A-Z0-9]{16}/g,
    description: "Amazon Web Services eri\u015fim kimli\u011fi.",
    severity: "high",
  },
  {
    id: "aws-secret-key",
    label: "AWS Secret Access Key",
    regex: /(?<![A-Za-z0-9/+=])[A-Za-z0-9/+=]{40}(?![A-Za-z0-9/+=])/g,
    description: "AWS gizli eri\u015fim anahtar\u0131.",
    severity: "high",
  },
  {
    id: "github-pat",
    label: "GitHub Personal Access Token",
    regex: /ghp_[a-zA-Z0-9]{36}/g,
    description: "GitHub hesab\u0131na tam eri\u015fim sa\u011flayan token.",
    severity: "high",
  },
  {
    id: "stripe-key",
    label: "Stripe API Key",
    regex: /(?:sk|pk)_(?:test|live)_[0-9a-zA-Z]{24}/g,
    description: "Stripe \u00f6deme sistemleri anahtar\u0131.",
    severity: "high",
  },
  {
    id: "discord-bot-token",
    label: "Discord Bot Token",
    regex: /[a-zA-Z0-9_-]{24}\.[a-zA-Z0-9_-]{6}\.[a-zA-Z0-9_-]{27}/g,
    description: "Discord botlar\u0131n\u0131 kontrol eden yetki anahtar\u0131.",
    severity: "high",
  },
  {
    id: "generic-api-key",
    label: "Generic API Key",
    regex: /(?:key|api_key|apikey|secret|token|password|auth|authorization)(?:[\s|'|"]*)(?:[:|=])(?:[\s|'|"]*)([a-zA-Z0-9\-_]{16,64})/gi,
    description: "Genel yap\u0131da tespit edilen \u015f\u00fcpheli anahtar veya \u015fifre.",
    severity: "medium",
  },
  {
    id: "google-api-key",
    label: "Google API Key",
    regex: /AIza[0-9A-Za-z-_]{35}/g,
    description: "Google Cloud / Maps API anahtar\u0131.",
    severity: "high",
  },
  {
    id: "slack-token",
    label: "Slack Token",
    regex: /xox[baprs]-[0-9a-zA-Z]{10,48}/g,
    description: "Slack workspace yetki anahtar\u0131.",
    severity: "high",
  }
];
