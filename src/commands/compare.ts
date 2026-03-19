import { Command } from 'commander';
import chalk from 'chalk';
import { models } from '../data/models.js';
import { AIModel } from '../types.js';
import { createComparisonTable } from '../ui/table.js';
import { findModel } from '../utils/find-model.js';

function getSuggestions(query: string): string[] {
  const q = query.toLowerCase();
  return models
    .filter(m =>
      m.id.toLowerCase().includes(q.slice(0, 3)) ||
      m.name.toLowerCase().includes(q.slice(0, 3)) ||
      m.provider.toLowerCase().includes(q)
    )
    .slice(0, 3)
    .map(m => `  ${chalk.cyan(m.id)} (${m.name})`);
}

export const compareCommand = new Command('compare')
  .description('Compare two or more AI models side by side')
  .argument('<models...>', 'Model IDs or names to compare')
  .action((modelArgs: string[]) => {
    const found: AIModel[] = [];
    const notFound: string[] = [];

    for (const arg of modelArgs) {
      const model = findModel(arg);
      if (model) {
        found.push(model);
      } else {
        notFound.push(arg);
      }
    }

    if (notFound.length > 0) {
      for (const query of notFound) {
        console.error(chalk.red(`Model not found: "${query}"`));
        const suggestions = getSuggestions(query);
        if (suggestions.length > 0) {
          console.error(chalk.gray('  Did you mean:'));
          suggestions.forEach(s => console.error(s));
        }
      }
      if (found.length < 2) {
        process.exit(1);
      }
    }

    if (found.length < 2) {
      console.error(chalk.red('Need at least 2 models to compare.'));
      process.exit(1);
    }

    console.log(chalk.bold.white(`\nComparing ${found.map(m => m.name).join(' vs ')}\n`));
    console.log(createComparisonTable(found));
    console.log(chalk.gray('  Bold + underline = winner in that metric'));
  });
