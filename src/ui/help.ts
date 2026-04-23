import chalk from "chalk";
import { t, currentLang } from "../core/i18n.js";

export function printHelp(): void {
  const isTr = currentLang === 'tr';
  
  console.log("");
  console.log(`  ${chalk.bold.bgRed(" noLeak ")} ${chalk.dim("v0.1.0")}`);
  console.log(`  ${chalk.gray(isTr ? "Git ge\u00e7mi\u015findeki hassas verileri ve s\u0131z\u0131nt\u0131lar\u0131 tespit eder." : "Detects sensitive data and leaks in Git history.")}`);
  
  console.log(`\n  ${chalk.cyan(isTr ? "KULLANIM" : "USAGE")}`);
  console.log(`    ${chalk.gray("$")} noleak ${chalk.yellow(isTr ? "<komut>" : "<command>")} ${chalk.gray(`[${isTr ? "se\u00e7enekler" : "options"}]`)}`);

  console.log(`\n  ${chalk.cyan(isTr ? "KOMUTLAR" : "COMMANDS")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow(`scan <${isTr ? "dizin" : "directory"}>`.padEnd(20))} ${chalk.gray(isTr ? "Hedef dizini ve Git ge\u00e7mi\u015fini tarar" : "Scan target directory and Git history")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("help".padEnd(20))} ${chalk.gray(isTr ? "Yard\u0131m men\u00fcs\u00fcn\u00fc g\u00f6sterir" : "Show help menu")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("lang <tr|en>".padEnd(20))} ${chalk.gray(isTr ? "Dili de\u011fi\u015ftir" : "Change language")}`);

  console.log(`\n  ${chalk.cyan(isTr ? "SE\u00c7ENEKLER" : "OPTIONS")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("--include".padEnd(20))} ${chalk.gray(isTr ? "Sadece belirli dosyalar\u0131 dahil et" : "Include only specific files")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("--exclude".padEnd(20))} ${chalk.gray(isTr ? "Belirli dosya veya klas\u00f6rleri hari\u00e7 tut" : "Exclude specific files or folders")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("--help, -h".padEnd(20))} ${chalk.gray(isTr ? "Bu yard\u0131m ekran\u0131n\u0131 g\u00f6sterir" : "Show this help screen")}`);
  console.log(`    ${chalk.green("\u25ab\ufe0f")} ${chalk.yellow("--version, -v".padEnd(20))} ${chalk.gray(isTr ? "Versiyon bilgisini g\u00f6sterir" : "Show version information")}`);

  console.log(`\n  ${chalk.cyan(isTr ? "\u00d6RNEKLER" : "EXAMPLES")}`);
  console.log(`    ${chalk.gray("$")} noleak scan .`);
  console.log(`    ${chalk.gray("$")} noleak lang en`);

  console.log(`\n  ${chalk.gray("\u2501".repeat(60))}\n`);
}
