<p align="center">
  <h1 align="center">noLeak</h1>
  <p align="center">
    A premium and minimalist CLI security tool that scans your Git history for secrets and permanently removes them.
  </p>
  <p align="center">
    <img src="https://img.shields.io/badge/license-MIT-f5c542?style=flat-square" alt="MIT License" />
    <img src="https://img.shields.io/badge/node-%3E%3D20-3c873a?style=flat-square" alt="Node >= 20" />
    <img src="https://img.shields.io/badge/typescript-5.x-3178c6?style=flat-square" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/status-v0.1.0-orange?style=flat-square" alt="Version 0.1.0" />
  </p>
</p>

---

## Quick Look

`noLeak` scans your entire Git history, identifies potential leaks (API keys, tokens, etc.), and provides an interactive wizard to permanently purge them from your repository.

![Dashboard Preview](./assets/scan.png)

---

## Features

| Feature | Description |
| --- | --- |
| **Interactive Dashboard** | A sleek, red-themed CLI interface for viewing and managing security findings. |
| **Deep History Scan** | Analyzes every commit in your Git history, not just the current state. |
| **Cleanup Wizard** | Safely removes sensitive data from the entire history with a guided workflow. |
| **Entropy Analysis** | Intelligent detection for generic API keys using entropy checks to reduce false positives. |
| **Multi-Language Support** | Full support for Turkish and English interfaces. |
| **Custom Patterns** | Pre-defined patterns for AWS, GitHub, Slack, and more. |

---

## Installation

To run the project locally:

```bash
# 1. Clone the repo
git clone https://github.com/ihsnishnogl/noLeak.git

# 2. Enter the directory
cd noLeak

# 3. Install dependencies
npm install

# 4. Build the project
npm run build

# 5. Link globally (Optional)
npm link
```

---

## Usage

### Core Commands

```bash
# Scan Git history and show the dashboard
noleak scan .

# Change language (tr | en)
noleak lang en

# Show help menu
noleak help
```

![Help Menu](./assets/help.png)

### Cleanup Process

1. **Detection:** Select a finding from the dashboard to see details.
2. **Analysis:** Review the commit hash, author, and date of the leak.
3. **Purge:** Start the "Cleanup Wizard" to permanently delete the secret from all commits.
4. **Finalize:** Run `git push --force` to sync changes with your remote repository.

![Cleanup Wizard](./assets/cleanup.png)

---

## Security Best Practices

- **Warning:** History cleaning rewrites Git history. Always ensure you have a backup and notify your team.
- **Force Push:** After cleaning, a `force push` is required to update the remote server.
- **Verification:** Always verify that the secret has been rotated/revoked after cleaning.

---

## License

[MIT](./LICENSE)
