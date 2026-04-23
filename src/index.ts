#!/usr/bin/env node

import { runCli } from "./cli/runCli.js";

async function main() {
  try {
    await runCli(process.argv.slice(2));
  } catch (err: any) {
    console.error(`\n \u2716\ufe0f Hata: ${err.message}\n`);
    process.exit(1);
  }
}

main();
