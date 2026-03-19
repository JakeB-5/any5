#!/usr/bin/env node

import { Command } from 'commander';
import { listCommand } from './commands/list.js';
import { compareCommand } from './commands/compare.js';
import { rankCommand } from './commands/rank.js';
import { searchCommand } from './commands/search.js';
import { infoCommand } from './commands/info.js';

const program = new Command();

program
  .name('any5')
  .description('AI Model Benchmark CLI Dashboard - Compare, rank, and explore AI models from your terminal')
  .version('1.0.0');

program.addCommand(listCommand);
program.addCommand(compareCommand);
program.addCommand(rankCommand);
program.addCommand(searchCommand);
program.addCommand(infoCommand);

program.parse();
