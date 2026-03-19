import Table from 'cli-table3';
import chalk from 'chalk';
import { AIModel } from '../types.js';
import { formatProvider, formatCategory, formatScore, formatArenaElo, formatPrice } from './format.js';

export function createModelTable(models: AIModel[]): string {
  const table = new Table({
    head: [
      chalk.cyan('Name'),
      chalk.cyan('Provider'),
      chalk.cyan('Category'),
      chalk.cyan('MMLU'),
      chalk.cyan('HumanEval'),
      chalk.cyan('GPQA'),
      chalk.cyan('Arena ELO'),
      chalk.cyan('Price/1M in'),
    ],
    style: { border: ['gray'] },
  });

  for (const model of models) {
    table.push([
      chalk.bold.white(model.name),
      formatProvider(model.provider),
      formatCategory(model.category),
      formatScore(model.benchmarks.mmlu),
      formatScore(model.benchmarks.humanEval),
      formatScore(model.benchmarks.gpqa),
      formatArenaElo(model.benchmarks.arenaElo),
      formatPrice(model.pricing.inputPerMToken),
    ]);
  }

  return table.toString();
}

export function createRankTable(models: AIModel[], benchmark: string, getValue: (m: AIModel) => number | undefined): string {
  const medals = ['🥇', '🥈', '🥉'];

  const table = new Table({
    head: [
      chalk.cyan('Rank'),
      chalk.cyan('Model'),
      chalk.cyan('Provider'),
      chalk.cyan('Category'),
      chalk.cyan(benchmark),
    ],
    style: { border: ['gray'] },
  });

  models.forEach((model, idx) => {
    const rank = idx + 1;
    const rankStr = rank <= 3 ? `${medals[rank - 1]} ${rank}` : `   ${rank}`;
    const value = getValue(model);
    const valueStr = value !== undefined
      ? (benchmark === 'arenaElo' ? formatArenaElo(value) : formatScore(value))
      : chalk.gray('-');

    table.push([
      rankStr,
      chalk.bold.white(model.name),
      formatProvider(model.provider),
      formatCategory(model.category),
      valueStr,
    ]);
  });

  return table.toString();
}

export function createComparisonTable(models: AIModel[]): string {
  const benchmarkRows: Array<[string, (m: AIModel) => number | undefined, boolean]> = [
    ['MMLU', m => m.benchmarks.mmlu, false],
    ['HumanEval', m => m.benchmarks.humanEval, false],
    ['ARC-AGI-2', m => m.benchmarks.arcAgi2, false],
    ['MathOdyssey', m => m.benchmarks.mathOdyssey, false],
    ['GPQA', m => m.benchmarks.gpqa, false],
    ['LiveCodeBench', m => m.benchmarks.liveCodeBench, false],
    ['Arena ELO', m => m.benchmarks.arenaElo, true],
  ];

  const head = [chalk.cyan('Metric'), ...models.map(m => chalk.bold.white(m.name))];
  const table = new Table({
    head,
    style: { border: ['gray'] },
  });

  // Provider row
  table.push(['Provider', ...models.map(m => formatProvider(m.provider))]);
  // Category row
  table.push(['Category', ...models.map(m => formatCategory(m.category))]);
  // Context window
  table.push(['Context', ...models.map(m => {
    const t = m.contextWindow;
    if (t >= 1000000) return chalk.cyan(`${t / 1000000}M`);
    if (t >= 1000) return chalk.cyan(`${Math.round(t / 1000)}K`);
    return chalk.cyan(t.toString());
  })]);

  // Benchmark rows with winner highlighting
  for (const [label, getter, isElo] of benchmarkRows) {
    const values = models.map(getter);
    const numericValues = values.filter((v): v is number => v !== undefined);
    const maxVal = numericValues.length > 0 ? Math.max(...numericValues) : undefined;

    const cells = models.map((m, i) => {
      const val = values[i];
      if (val === undefined) return chalk.gray('-');
      const formatted = isElo ? formatArenaElo(val) : formatScore(val);
      return val === maxVal ? chalk.bold.underline(formatted) : formatted;
    });

    table.push([label, ...cells]);
  }

  // Pricing rows (lower is better - highlight min)
  const inputPrices = models.map(m => m.pricing.inputPerMToken);
  const minInput = Math.min(...inputPrices);
  table.push([
    'Price Input/1M',
    ...models.map(m => {
      const formatted = formatPrice(m.pricing.inputPerMToken);
      return m.pricing.inputPerMToken === minInput ? chalk.bold.underline(formatted) : formatted;
    }),
  ]);

  const outputPrices = models.map(m => m.pricing.outputPerMToken);
  const minOutput = Math.min(...outputPrices);
  table.push([
    'Price Output/1M',
    ...models.map(m => {
      const formatted = formatPrice(m.pricing.outputPerMToken);
      return m.pricing.outputPerMToken === minOutput ? chalk.bold.underline(formatted) : formatted;
    }),
  ]);

  // Speed (higher is better)
  const speeds = models.map(m => m.speed.tokensPerSecond);
  const maxSpeed = Math.max(...speeds);
  table.push([
    'Speed (tok/s)',
    ...models.map(m => {
      const formatted = chalk.cyan(`${m.speed.tokensPerSecond}`);
      return m.speed.tokensPerSecond === maxSpeed ? chalk.bold.underline(formatted) : formatted;
    }),
  ]);

  return table.toString();
}
