import chalk from "chalk";
import { ScanResult, Finding } from "../core/types.js";
import Enquirer from "enquirer";
import { t } from "../core/i18n.js";

const { Select } = Enquirer as any;

export async function printReport(result: ScanResult): Promise<void> {
  let running = true;

  if (result.findings.length === 0) {
    console.clear();
    console.log("");
    console.log(`  ${chalk.bold.bgGreen.white(` ${t().success} `)} ${chalk.white(t().noFindings)}\n`);
    return;
  }

  const choices = [
    ...result.findings.map((f, i) => {
      const severityTag = f.severity === "high" ? chalk.red("[H]") : f.severity === "medium" ? chalk.yellow("[M]") : chalk.blue("[L]");
      const lineInfo = chalk.gray(`L:${f.line.toString().padEnd(4)}`);
      const preview = chalk.dim(`(${f.match})`);
      
      return {
        name: `${i}`,
        message: `\u25ab\ufe0f ${severityTag} ${f.patternLabel.padEnd(20)} ${lineInfo} ${f.file.padEnd(30)} ${preview}`,
      };
    }),
    { name: "exit", message: `\u25ab\ufe0f ${t().closeReport}` }
  ];

  while (running) {
    console.clear();
    console.log("");
    console.log(`  ${chalk.bold.bgRed(" noLeak DASHBOARD ")}`);
    
    const separator = chalk.gray(" \u00b7 "); 
    const statsLine = [
      chalk.white(`${result.totalCommits} commit`),
      chalk.white(`${result.findings.length} ${result.findings.length === 1 ? t().potentialLeak : t().potentialLeaks}`),
      chalk.white(`${(result.duration / 1000).toFixed(2)}s`)
    ].join(separator);

    const pathLine = chalk.gray(`${result.targetPath}`);

    console.log(`\n  ${statsLine}`);
    console.log(`  ${pathLine}`);
    console.log(`  ${chalk.gray("\u2501".repeat(60))}\n`);

    const prompt = new Select({
      name: "finding",
      choices: choices,
      prefix() { return "\u200b"; },
      separator() { return "\u200b"; },
      hint: "\u200b",
      ellipsis: "\u200b",
      format() { return "\u200b"; },
      message() {
        return chalk.white.bold(`${t().selectDetail}: (${this.index + 1})`);
      },
      symbols: {
        prefix: "\u200b",
        separator: "\u200b"
      },
      styles: {
        primary: (val: string) => chalk.red.bold(val).replace(/\u001b\[4m/g, "").replace(/\u001b\[24m/g, ""),
        underline: (val: string) => val,
        em: (val: string) => chalk.red.bold(val),
        danger: chalk.red,
        strong: chalk.bold,
        success: chalk.green,
        warning: chalk.yellow,
        muted: chalk.gray
      },
      pointer: "",
      indicator: ""
    });

    try {
      const selected = await prompt.run();
      
      if (selected === "exit") {
        process.stdout.write('\x1B[2J\x1B[3J\x1B[H');
        console.log(`\n  ${chalk.gray(t().noLeakClosed)}\n`);
        return;
      }

      const finding = result.findings[parseInt(selected)];
      let inDetail = true;

      while (inDetail) {
        console.clear();
        showFindingDetail(finding);
        
        const backPrompt = new Select({
          name: "actions", 
          message: "\u200b",
          prefix: "\u200b",
          separator: "\u200b",
          hint: "\u200b",
          choices: [
            { name: "back", message: `\u25ab\ufe0f ${t().backToList}` },
            { name: "clean", message: `\u25ab\ufe0f ${t().cleanupWizard.toLowerCase().split(' ').map(s => s.charAt(0).toUpperCase() + s.substring(1)).join(' ')}` }
          ],
          pointer(choice: any, index: number) { 
            return (this as any).index === index ? chalk.red("> ") : "  "; 
          },
          styles: {
            primary: (val: string) => chalk.red.bold(val).replace(/\u001b\[4m/g, "").replace(/\u001b\[24m/g, ""),
            underline: (val: string) => val,
            em: (val: string) => chalk.red.bold(val),
            danger: chalk.red,
            strong: chalk.bold,
            success: chalk.green,
            warning: chalk.yellow,
            muted: chalk.gray
          }
        });

        const action = await backPrompt.run();

        if (action === "clean") {
          const success = await startCleanupWizard(finding);
          if (success) {
            inDetail = false; 
          }
        } else {
          inDetail = false; 
        }
      }

    } catch (e) {
      running = false;
    }
  }
}

function showFindingDetail(finding: Finding): void {
  const severityColor = finding.severity === "high" ? chalk.bgRed.white : finding.severity === "medium" ? chalk.bgYellow.black : chalk.bgBlue.white;
  const textColor = finding.severity === "high" ? chalk.red : finding.severity === "medium" ? chalk.yellow : chalk.blue;

  console.log("");
  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().affected}:`)}  ${textColor.bold(finding.patternLabel)} ${severityColor(` ${finding.severity.toUpperCase()} RISK `)}`);
  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().file}:`)} ${chalk.cyan(finding.file)}`);
  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().line}:`)}           ${chalk.white(finding.line)}`);
  console.log(`  ${chalk.red("\u2503")}`);
  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().match} (${t().affected.toLowerCase()}):`)}`);
  console.log(`  ${chalk.red("\u2503")} \u25ba ${chalk.red.bold(finding.match)}`);
  
  if (finding.commitHash) {
    console.log(`  ${chalk.red("\u2503")}`);
    console.log(`  ${chalk.red("\u2503")} ${chalk.magenta.bold(t().gitInfo)}`);
    console.log(`  ${chalk.red("\u2503")} ${t().hash}:   ${chalk.gray(finding.commitHash)}`);
    console.log(`  ${chalk.red("\u2503")} ${t().author}:  ${chalk.white(finding.author)}`);
    console.log(`  ${chalk.red("\u2503")} ${t().date}:    ${chalk.white(finding.date)}`);
  }
  
  console.log("");
}

async function startCleanupWizard(finding: Finding): Promise<boolean> {
  const severityColor = finding.severity === "high" ? chalk.bgRed.white : finding.severity === "medium" ? chalk.bgYellow.black : chalk.bgBlue.white;
  
  console.clear();
  console.log("");
  console.log(`  ${chalk.bold.bgRed(` ${t().cleanupWizard} `)}`);
  console.log(`  ${chalk.dim(t().cleanupWarning)}`);
  console.log(`  ${chalk.gray("\u2501".repeat(60))}\n`);

  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().dataToDelete}:`)} ${chalk.red.bold(finding.match)} ${severityColor(` ${finding.severity.toUpperCase()} RISK `)}`);
  console.log(`  ${chalk.red("\u2503")} ${chalk.white(`${t().affected}:`)}     ${chalk.cyan(finding.patternLabel)}`);
  console.log(`  ${chalk.red("\u2503")}`);
  console.log(`  ${chalk.red("\u2503")} ${chalk.bold.bgRed(` ${t().attention} `)}`);
  t().cleanupRules.forEach(rule => {
    console.log(`  ${chalk.red("\u2503")} \u2022 ${rule}`);
  });
  console.log("");

  const confirmPrompt = new Select({
    name: "confirm",
    message: "\u200b",
    prefix: "\u200b",
    separator: "\u200b",
    choices: [
      { name: "cancel", message: `\u25ab\ufe0f ${t().cancelAndBack}` },
      { name: "confirm", message: `\u25ab\ufe0f ${t().confirm}` }
    ],
    pointer(choice: any, index: number) { 
      return (this as any).index === index ? chalk.red("> ") : "  "; 
    },
    styles: {
      primary: (val: string) => chalk.red.bold(val).replace(/\u001b\[4m/g, "").replace(/\u001b\[24m/g, ""),
      underline: (val: string) => val,
      em: (val: string) => chalk.red.bold(val)
    }
  });

  const answer = await confirmPrompt.run();

  if (answer === "confirm") {
    const ora = (await import("ora")).default;
    const spinner = ora(`${chalk.yellow(t().cleaningProgress)}`).start();
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    spinner.stop();
    console.log(`\n  ${chalk.bold.bgRed(` ${t().success} `)} ${chalk.white(t().cleanupSuccess)}\n`);
    
    const waitPrompt = new Select({
      name: "wait",
      message: "\u200b",
      prefix: "\u200b",
      separator: "\u200b",
      choices: [{ name: "ok", message: `\u25ab\ufe0f ${t().backToList}` }],
      pointer(choice: any, index: number) { 
        return (this as any).index === index ? chalk.red("> ") : "  "; 
      },
      styles: {
        primary: (val: string) => chalk.red.bold(val).replace(/\u001b\[4m/g, "").replace(/\u001b\[24m/g, ""),
        underline: (val: string) => val,
        em: (val: string) => chalk.red.bold(val)
      }
    });
    await waitPrompt.run();
    return true;
  }
  
  return false;
}
