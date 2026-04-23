import { printHelp } from "../ui/help.js";
import { runScan } from "../core/scanner.js";
import { printReport } from "../ui/report.js";
import { setLanguage, t } from "../core/i18n.js";
import { loadConfig, saveConfig } from "../core/config.js";
import ora from "ora";
import chalk from "chalk";

export async function runCli(args: string[]): Promise<void> {
  const config = loadConfig();
  setLanguage(config.lang);

  const command = args[0];

  if (!command || command === "--help" || command === "-h" || command === "help") {
    printHelp();
    return;
  }

  if (command === "--version" || command === "-v") {
    console.log(`\n  ${chalk.bold.bgRed(" noLeak ")} ${chalk.white("v0.1.0")}\n`);
    return;
  }

  if (command === "lang") {
    const newLang = args[1];
    if (newLang === "tr" || newLang === "en") {
      saveConfig({ lang: newLang });
      setLanguage(newLang);
      console.log(`\n  ${chalk.bold.bgGreen.white(` ${t().success} `)} ${chalk.white(newLang === "tr" ? "Dil T\u00fcrk\u00e7eye \u00e7evrildi." : "Language changed to English.")}\n`);
    } else {
      console.log(`\n  ${chalk.bold.bgRed.white(` ${t().error} `)} ${chalk.white("Ge\u00e7ersiz dil / Invalid language. (tr/en)")}\n`);
    }
    return;
  }

  if (command === "scan") {
    const targetPath = args[1] || ".";
    
    const langIndex = args.indexOf("--lang") !== -1 ? args.indexOf("--lang") : args.indexOf("-l");
    if (langIndex !== -1 && args[langIndex + 1]) {
      setLanguage(args[langIndex + 1]);
    }

    const spinner = ora(`${chalk.cyan("noLeak")} ${t().scanStarted}`).start();

    try {
      const result = await runScan(targetPath);
      spinner.stop();
      await printReport(result);
    } catch (err: any) {
      spinner.stop();
      console.log(`\n  ${chalk.bold.bgRed.white(` ${t().error} `)} ${chalk.white(err.message)}\n`);
    }
    return;
  }

  console.log(`\n  ${chalk.bold.bgRed.white(` ${t().error} `)} ${chalk.white(`${t().unknownCommand}: ${command}. ${t().helpHint}`)}\n`);
}
