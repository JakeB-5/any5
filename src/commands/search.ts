import { Command } from 'commander';
import chalk from 'chalk';
import { models } from '../data/models.js';
import { createModelTable } from '../ui/table.js';

function highlight(text: string, query: string): string {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    text.slice(0, idx) +
    chalk.bold.yellow(text.slice(idx, idx + query.length)) +
    text.slice(idx + query.length)
  );
}

export const searchCommand = new Command('search')
  .description('Search for AI models by name, provider, category, or description')
  .argument('<query>', 'Search query')
  .action((query: string) => {
    const q = query.toLowerCase();

    const matched = models.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.provider.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q)
    );

    if (matched.length === 0) {
      console.log(chalk.red(`No models found matching "${query}"`));

      // Suggest by first 3 chars of query
      const partial = q.slice(0, 3);
      const suggestions = models.filter(m =>
        m.name.toLowerCase().includes(partial) ||
        m.provider.toLowerCase().includes(partial)
      ).slice(0, 3);

      if (suggestions.length > 0) {
        console.log(chalk.gray('\nDid you mean one of these?'));
        suggestions.forEach(m => console.log(`  ${chalk.cyan(m.id)}: ${m.name}`));
      }
      return;
    }

    console.log(chalk.bold.white(`\nSearch results for "${chalk.yellow(query)}" — ${matched.length} model(s) found\n`));

    // Show highlighted matches
    console.log(createModelTable(matched));

    console.log(chalk.gray('\nMatching context:'));
    for (const m of matched) {
      const matchFields: string[] = [];
      if (m.name.toLowerCase().includes(q)) matchFields.push(`name: ${highlight(m.name, query)}`);
      if (m.provider.toLowerCase().includes(q)) matchFields.push(`provider: ${highlight(m.provider, query)}`);
      if (m.category.toLowerCase().includes(q)) matchFields.push(`category: ${highlight(m.category, query)}`);
      if (m.description.toLowerCase().includes(q)) {
        const idx = m.description.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 20);
        const end = Math.min(m.description.length, idx + query.length + 20);
        const snippet = (start > 0 ? '...' : '') + m.description.slice(start, end) + (end < m.description.length ? '...' : '');
        matchFields.push(`desc: "${highlight(snippet, query)}"`);
      }
      console.log(`  ${chalk.bold.white(m.name)}: ${matchFields.join(', ')}`);
    }
  });
