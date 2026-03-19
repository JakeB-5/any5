import { Command } from 'commander';
import chalk from 'chalk';
import { models } from '../data/models.js';
import { formatModelDetail } from '../ui/format.js';
import { findModel } from '../utils/find-model.js';

export const infoCommand = new Command('info')
  .description('Show detailed information about a specific AI model')
  .argument('<model>', 'Model ID or name (partial match supported)')
  .action((query: string) => {
    const model = findModel(query);

    if (!model) {
      console.error(chalk.red(`Model not found: "${query}"`));

      const q = query.toLowerCase();
      const suggestions = models
        .filter(m =>
          m.id.toLowerCase().includes(q.slice(0, 3)) ||
          m.name.toLowerCase().includes(q.slice(0, 3)) ||
          m.provider.toLowerCase().includes(q)
        )
        .slice(0, 5);

      if (suggestions.length > 0) {
        console.error(chalk.gray('\nDid you mean:'));
        suggestions.forEach(m => console.error(`  ${chalk.cyan(m.id)}  ${chalk.gray(m.name)}`));
      } else {
        console.error(chalk.gray('\nUse "any5 list" to see all available models.'));
      }
      process.exit(1);
    }

    console.log('');
    console.log(formatModelDetail(model));
    console.log('');
  });
