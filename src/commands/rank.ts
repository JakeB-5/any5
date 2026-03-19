import { Command } from 'commander';
import chalk from 'chalk';
import { models } from '../data/models.js';
import { AIModel } from '../types.js';
import { createRankTable } from '../ui/table.js';

const VALID_BENCHMARKS = ['mmlu', 'humanEval', 'arcAgi2', 'mathOdyssey', 'gpqa', 'liveCodeBench', 'arenaElo', 'price', 'speed', 'context'];

function getValueAndLabel(benchmark: string): {
  getValue: (m: AIModel) => number | undefined;
  label: string;
  lowerIsBetter: boolean;
} {
  switch (benchmark) {
    case 'mmlu': return { getValue: m => m.benchmarks.mmlu, label: 'MMLU', lowerIsBetter: false };
    case 'humanEval': return { getValue: m => m.benchmarks.humanEval, label: 'HumanEval', lowerIsBetter: false };
    case 'arcAgi2': return { getValue: m => m.benchmarks.arcAgi2, label: 'ARC-AGI-2', lowerIsBetter: false };
    case 'mathOdyssey': return { getValue: m => m.benchmarks.mathOdyssey, label: 'MathOdyssey', lowerIsBetter: false };
    case 'gpqa': return { getValue: m => m.benchmarks.gpqa, label: 'GPQA', lowerIsBetter: false };
    case 'liveCodeBench': return { getValue: m => m.benchmarks.liveCodeBench, label: 'LiveCodeBench', lowerIsBetter: false };
    case 'arenaElo': return { getValue: m => m.benchmarks.arenaElo, label: 'Arena ELO', lowerIsBetter: false };
    case 'price': return { getValue: m => m.pricing.inputPerMToken, label: 'Price (input/1M)', lowerIsBetter: true };
    case 'speed': return { getValue: m => m.speed.tokensPerSecond, label: 'Speed (tok/s)', lowerIsBetter: false };
    case 'context': return { getValue: m => m.contextWindow, label: 'Context Window', lowerIsBetter: false };
    default: throw new Error(`Unknown benchmark: ${benchmark}`);
  }
}

export const rankCommand = new Command('rank')
  .description('Rank AI models by a specific benchmark')
  .argument('<benchmark>', `Benchmark to rank by: ${VALID_BENCHMARKS.join(', ')}`)
  .option('-l, --limit <number>', 'Number of models to show (default: all)')
  .option('-c, --category <category>', 'Filter by category')
  .action((benchmark: string, options) => {
    if (!VALID_BENCHMARKS.includes(benchmark)) {
      console.error(chalk.red(`Unknown benchmark: "${benchmark}"`));
      console.error(chalk.gray(`Valid options: ${VALID_BENCHMARKS.join(', ')}`));
      process.exit(1);
    }

    const { getValue, label, lowerIsBetter } = getValueAndLabel(benchmark);

    let filtered = models;
    if (options.category) {
      filtered = filtered.filter(m => m.category.toLowerCase() === options.category.toLowerCase());
    }

    // Sort: higher is better by default, except for price (lower is better)
    const sorted = [...filtered].sort((a, b) => {
      const aVal = getValue(a) ?? (lowerIsBetter ? Infinity : -Infinity);
      const bVal = getValue(b) ?? (lowerIsBetter ? Infinity : -Infinity);
      return lowerIsBetter ? aVal - bVal : bVal - aVal;
    });

    const limit = options.limit ? parseInt(options.limit, 10) : sorted.length;
    const limited = sorted.slice(0, limit);

    const categoryLabel = options.category ? ` [${options.category}]` : '';
    console.log(chalk.bold.white(`\nRanking by ${label}${categoryLabel}\n`));
    console.log(createRankTable(limited, label, getValue));

    if (lowerIsBetter) {
      console.log(chalk.gray('  Lower is better for this metric'));
    }
  });
