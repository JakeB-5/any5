import chalk from 'chalk';
import { AIModel } from '../types.js';

export function formatProvider(provider: string): string {
  const colors: Record<string, (text: string) => string> = {
    'OpenAI': chalk.green,
    'Anthropic': chalk.magenta,
    'Google': chalk.blue,
    'Meta': chalk.cyan,
    'Mistral AI': chalk.yellow,
    'xAI': chalk.red,
    'DeepSeek': chalk.blueBright,
    'Cohere': chalk.yellowBright,
    'Alibaba': chalk.redBright,
  };
  return (colors[provider] ?? chalk.white)(provider);
}

export function formatCategory(category: string): string {
  const colors: Record<string, (text: string) => string> = {
    'frontier': chalk.red,
    'mid-tier': chalk.yellow,
    'open-source': chalk.green,
    'specialized': chalk.blue,
  };
  return (colors[category] ?? chalk.white)(category);
}

export function formatScore(score: number | undefined): string {
  if (score === undefined) return chalk.gray('-');
  if (score >= 90) return chalk.green.bold(score.toFixed(1));
  if (score >= 80) return chalk.green(score.toFixed(1));
  if (score >= 70) return chalk.yellow(score.toFixed(1));
  if (score >= 60) return chalk.red(score.toFixed(1));
  return chalk.red.dim(score.toFixed(1));
}

export function formatArenaElo(elo: number | undefined): string {
  if (elo === undefined) return chalk.gray('-');
  if (elo >= 1480) return chalk.green.bold(elo.toString());
  if (elo >= 1400) return chalk.green(elo.toString());
  if (elo >= 1350) return chalk.yellow(elo.toString());
  return chalk.red(elo.toString());
}

export function formatPrice(pricePerMToken: number): string {
  return chalk.cyan(`$${pricePerMToken.toFixed(2)}/1M`);
}

export function formatSpeed(tokensPerSecond: number): string {
  return chalk.cyan(`${tokensPerSecond} tok/s`);
}

export function formatContextWindow(tokens: number): string {
  if (tokens >= 1000000) return chalk.cyan(`${tokens / 1000000}M`);
  if (tokens >= 1000) return chalk.cyan(`${Math.round(tokens / 1000)}K`);
  return chalk.cyan(tokens.toString());
}

export function formatModelDetail(model: AIModel): string {
  const border = chalk.gray('─'.repeat(60));
  const lines = [
    border,
    chalk.bold.white(` ${model.name}`),
    border,
    '',
    `  ${chalk.gray('Provider:')}     ${formatProvider(model.provider)}`,
    `  ${chalk.gray('Category:')}     ${formatCategory(model.category)}`,
    `  ${chalk.gray('Released:')}     ${chalk.white(model.releaseDate)}`,
    `  ${chalk.gray('Context:')}      ${formatContextWindow(model.contextWindow)} tokens`,
    '',
    `  ${chalk.gray('Description:')}`,
    `  ${chalk.white(model.description)}`,
    '',
    chalk.bold.white('  Benchmarks:'),
    `    ${chalk.gray('MMLU:')}         ${formatScore(model.benchmarks.mmlu)}`,
    `    ${chalk.gray('HumanEval:')}    ${formatScore(model.benchmarks.humanEval)}`,
    `    ${chalk.gray('ARC-AGI-2:')}    ${formatScore(model.benchmarks.arcAgi2)}`,
    `    ${chalk.gray('MathOdyssey:')} ${formatScore(model.benchmarks.mathOdyssey)}`,
    `    ${chalk.gray('GPQA:')}         ${formatScore(model.benchmarks.gpqa)}`,
    `    ${chalk.gray('LiveCodeBench:')} ${formatScore(model.benchmarks.liveCodeBench)}`,
    `    ${chalk.gray('Arena ELO:')}    ${formatArenaElo(model.benchmarks.arenaElo)}`,
    '',
    chalk.bold.white('  Pricing:'),
    `    ${chalk.gray('Input:')}        ${formatPrice(model.pricing.inputPerMToken)} tokens`,
    `    ${chalk.gray('Output:')}       ${formatPrice(model.pricing.outputPerMToken)} tokens`,
    '',
    chalk.bold.white('  Performance:'),
    `    ${chalk.gray('Speed:')}        ${formatSpeed(model.speed.tokensPerSecond)}`,
    border,
  ];

  return lines.join('\n');
}
