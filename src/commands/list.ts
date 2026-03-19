import { Command } from 'commander';
import { models } from '../data/models.js';
import { AIModel } from '../types.js';
import { createModelTable } from '../ui/table.js';

function sortModels(list: AIModel[], field: string, desc: boolean): AIModel[] {
  return [...list].sort((a, b) => {
    let aVal: number | string;
    let bVal: number | string;

    switch (field) {
      case 'name': aVal = a.name; bVal = b.name; break;
      case 'provider': aVal = a.provider; bVal = b.provider; break;
      case 'category': aVal = a.category; bVal = b.category; break;
      case 'mmlu': aVal = a.benchmarks.mmlu ?? -1; bVal = b.benchmarks.mmlu ?? -1; break;
      case 'humanEval': aVal = a.benchmarks.humanEval ?? -1; bVal = b.benchmarks.humanEval ?? -1; break;
      case 'arcAgi2': aVal = a.benchmarks.arcAgi2 ?? -1; bVal = b.benchmarks.arcAgi2 ?? -1; break;
      case 'mathOdyssey': aVal = a.benchmarks.mathOdyssey ?? -1; bVal = b.benchmarks.mathOdyssey ?? -1; break;
      case 'gpqa': aVal = a.benchmarks.gpqa ?? -1; bVal = b.benchmarks.gpqa ?? -1; break;
      case 'liveCodeBench': aVal = a.benchmarks.liveCodeBench ?? -1; bVal = b.benchmarks.liveCodeBench ?? -1; break;
      case 'arenaElo': aVal = a.benchmarks.arenaElo ?? -1; bVal = b.benchmarks.arenaElo ?? -1; break;
      case 'price': aVal = a.pricing.inputPerMToken; bVal = b.pricing.inputPerMToken; break;
      case 'speed': aVal = a.speed.tokensPerSecond; bVal = b.speed.tokensPerSecond; break;
      case 'context': aVal = a.contextWindow; bVal = b.contextWindow; break;
      default: aVal = a.benchmarks.arenaElo ?? -1; bVal = b.benchmarks.arenaElo ?? -1;
    }

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return desc ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
    }
    return desc ? (bVal as number) - (aVal as number) : (aVal as number) - (bVal as number);
  });
}

export const listCommand = new Command('list')
  .description('List all AI models with optional filters')
  .option('-p, --provider <provider>', 'Filter by provider (case-insensitive partial match)')
  .option('-c, --category <category>', 'Filter by category (frontier, mid-tier, open-source, specialized)')
  .option('-s, --sort <field>', 'Sort by field (name, provider, mmlu, humanEval, gpqa, arenaElo, price, speed, context)', 'arenaElo')
  .option('--desc', 'Sort in descending order')
  .action((options) => {
    let filtered = models;

    if (options.provider) {
      const q = options.provider.toLowerCase();
      filtered = filtered.filter(m => m.provider.toLowerCase().includes(q));
    }

    if (options.category) {
      const q = options.category.toLowerCase();
      filtered = filtered.filter(m => m.category.toLowerCase() === q);
    }

    // Default: arenaElo descending
    const isDesc = options.desc ?? (options.sort === 'arenaElo' || options.sort === undefined);
    const sorted = sortModels(filtered, options.sort ?? 'arenaElo', isDesc);

    console.log(createModelTable(sorted));
    console.log(`  Showing ${sorted.length} of ${models.length} models`);
  });
