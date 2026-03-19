import { AIModel } from '../types.js';

export const models: AIModel[] = [
  {
    id: 'gpt-5.4-pro',
    name: 'GPT-5.4 Pro',
    provider: 'OpenAI',
    category: 'frontier',
    releaseDate: '2026-01-15',
    benchmarks: {
      mmlu: 92.5,
      humanEval: 93.4,
      arcAgi2: 68.2,
      mathOdyssey: 91.0,
      gpqa: 92.8,
      liveCodeBench: 72.5,
      arenaElo: 1486,
    },
    pricing: {
      inputPerMToken: 2.50,
      outputPerMToken: 15.00,
    },
    speed: {
      tokensPerSecond: 193,
    },
    contextWindow: 1000000,
    description:
      'OpenAI flagship model with strong reasoning and broad benchmark coverage across STEM and coding tasks.',
  },
  {
    id: 'gpt-4.1',
    name: 'GPT-4.1',
    provider: 'OpenAI',
    category: 'mid-tier',
    releaseDate: '2025-04-14',
    benchmarks: {
      mmlu: 90.2,
      humanEval: 90.8,
      arcAgi2: 52.0,
      mathOdyssey: 82.5,
      gpqa: 66.3,
      liveCodeBench: 68.8,
      arenaElo: 1410,
    },
    pricing: {
      inputPerMToken: 2.00,
      outputPerMToken: 8.00,
    },
    speed: {
      tokensPerSecond: 145,
    },
    contextWindow: 1000000,
    description:
      'Cost-efficient OpenAI model optimized for instruction following and long-context workloads.',
  },
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4',
    provider: 'Anthropic',
    category: 'frontier',
    releaseDate: '2025-05-22',
    benchmarks: {
      mmlu: 89.1,
      humanEval: 93.0,
      arcAgi2: 72.8,
      mathOdyssey: 88.5,
      gpqa: 91.3,
      liveCodeBench: 78.4,
      arenaElo: 1500,
    },
    pricing: {
      inputPerMToken: 5.00,
      outputPerMToken: 25.00,
    },
    speed: {
      tokensPerSecond: 76,
    },
    contextWindow: 200000,
    description:
      'Anthropic top-tier model excelling in code generation (SWE-bench 80.8%), deep reasoning, and agentic tasks.',
  },
  {
    id: 'claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    category: 'frontier',
    releaseDate: '2025-05-22',
    benchmarks: {
      mmlu: 88.7,
      humanEval: 93.7,
      arcAgi2: 64.5,
      mathOdyssey: 85.0,
      gpqa: 89.9,
      liveCodeBench: 74.2,
      arenaElo: 1480,
    },
    pricing: {
      inputPerMToken: 3.00,
      outputPerMToken: 15.00,
    },
    speed: {
      tokensPerSecond: 149,
    },
    contextWindow: 200000,
    description:
      'Balanced Anthropic model with excellent code and reasoning performance at a lower price point than Opus.',
  },
  {
    id: 'claude-haiku-4',
    name: 'Claude Haiku 4',
    provider: 'Anthropic',
    category: 'mid-tier',
    releaseDate: '2025-10-01',
    benchmarks: {
      mmlu: 82.5,
      humanEval: 88.1,
      arcAgi2: 42.0,
      mathOdyssey: 70.5,
      gpqa: 72.0,
      liveCodeBench: 55.8,
      arenaElo: 1427,
    },
    pricing: {
      inputPerMToken: 0.80,
      outputPerMToken: 4.00,
    },
    speed: {
      tokensPerSecond: 220,
    },
    contextWindow: 200000,
    description:
      'Fast and affordable Anthropic model suitable for high-volume tasks, classification, and lightweight reasoning.',
  },
  {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    provider: 'Google',
    category: 'frontier',
    releaseDate: '2026-02-10',
    benchmarks: {
      mmlu: 92.6,
      humanEval: 92.5,
      arcAgi2: 70.1,
      mathOdyssey: 90.8,
      gpqa: 94.3,
      liveCodeBench: 76.0,
      arenaElo: 1494,
    },
    pricing: {
      inputPerMToken: 2.50,
      outputPerMToken: 15.00,
    },
    speed: {
      tokensPerSecond: 103,
    },
    contextWindow: 1000000,
    description:
      'Google flagship with the highest GPQA score (94.3%) and 1M context window. Strong across all benchmarks.',
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'Google',
    category: 'mid-tier',
    releaseDate: '2025-06-18',
    benchmarks: {
      mmlu: 86.5,
      humanEval: 85.0,
      arcAgi2: 48.5,
      mathOdyssey: 78.3,
      gpqa: 82.4,
      liveCodeBench: 60.2,
      arenaElo: 1385,
    },
    pricing: {
      inputPerMToken: 0.15,
      outputPerMToken: 0.60,
    },
    speed: {
      tokensPerSecond: 350,
    },
    contextWindow: 1000000,
    description:
      'Ultra-fast and cost-effective Google model with 1M context. Ideal for high-throughput and latency-sensitive workloads.',
  },
  {
    id: 'deepseek-r2',
    name: 'DeepSeek R2',
    provider: 'DeepSeek',
    category: 'open-source',
    releaseDate: '2025-11-20',
    benchmarks: {
      mmlu: 89.8,
      humanEval: 91.2,
      arcAgi2: 60.5,
      mathOdyssey: 87.0,
      gpqa: 85.2,
      liveCodeBench: 70.5,
      arenaElo: 1445,
    },
    pricing: {
      inputPerMToken: 0.55,
      outputPerMToken: 2.19,
    },
    speed: {
      tokensPerSecond: 160,
    },
    contextWindow: 128000,
    description:
      'Open-weight reasoning model from DeepSeek with strong math and code performance rivaling closed-source models.',
  },
  {
    id: 'llama-4-scout',
    name: 'Llama 4 Scout',
    provider: 'Meta',
    category: 'open-source',
    releaseDate: '2025-04-05',
    benchmarks: {
      mmlu: 79.6,
      humanEval: 80.5,
      arcAgi2: 35.0,
      mathOdyssey: 65.2,
      gpqa: 61.8,
      liveCodeBench: 48.0,
      arenaElo: 1350,
    },
    pricing: {
      inputPerMToken: 0.15,
      outputPerMToken: 0.60,
    },
    speed: {
      tokensPerSecond: 280,
    },
    contextWindow: 512000,
    description:
      'Lightweight open-source Meta model (17B active params, 109B total MoE) with 512K context for efficient deployment.',
  },
  {
    id: 'llama-4-maverick',
    name: 'Llama 4 Maverick',
    provider: 'Meta',
    category: 'open-source',
    releaseDate: '2025-04-05',
    benchmarks: {
      mmlu: 85.5,
      humanEval: 86.2,
      arcAgi2: 48.0,
      mathOdyssey: 78.8,
      gpqa: 73.5,
      liveCodeBench: 58.5,
      arenaElo: 1390,
    },
    pricing: {
      inputPerMToken: 0.30,
      outputPerMToken: 1.20,
    },
    speed: {
      tokensPerSecond: 180,
    },
    contextWindow: 256000,
    description:
      'Larger open-source Meta model (17B active, 400B total MoE) with strong multilingual and reasoning capabilities.',
  },
  {
    id: 'grok-3',
    name: 'Grok 3',
    provider: 'xAI',
    category: 'frontier',
    releaseDate: '2025-02-18',
    benchmarks: {
      mmlu: 90.5,
      humanEval: 88.4,
      arcAgi2: 55.0,
      mathOdyssey: 85.5,
      gpqa: 84.0,
      liveCodeBench: 65.0,
      arenaElo: 1492,
    },
    pricing: {
      inputPerMToken: 3.00,
      outputPerMToken: 15.00,
    },
    speed: {
      tokensPerSecond: 135,
    },
    contextWindow: 131072,
    description:
      'xAI frontier model with strong reasoning and real-time data access. Competitive on math and science benchmarks.',
  },
  {
    id: 'mistral-large',
    name: 'Mistral Large',
    provider: 'Mistral AI',
    category: 'mid-tier',
    releaseDate: '2025-07-10',
    benchmarks: {
      mmlu: 84.0,
      humanEval: 92.0,
      arcAgi2: 40.5,
      mathOdyssey: 74.0,
      gpqa: 68.5,
      liveCodeBench: 56.0,
      arenaElo: 1370,
    },
    pricing: {
      inputPerMToken: 2.00,
      outputPerMToken: 6.00,
    },
    speed: {
      tokensPerSecond: 110,
    },
    contextWindow: 128000,
    description:
      'European frontier model with excellent HumanEval coding performance and strong multilingual support.',
  },
  {
    id: 'command-r-plus',
    name: 'Command R+',
    provider: 'Cohere',
    category: 'specialized',
    releaseDate: '2025-03-15',
    benchmarks: {
      mmlu: 75.7,
      humanEval: 78.0,
      arcAgi2: 30.0,
      mathOdyssey: 60.0,
      gpqa: 55.0,
      liveCodeBench: 42.0,
      arenaElo: 1310,
    },
    pricing: {
      inputPerMToken: 2.50,
      outputPerMToken: 10.00,
    },
    speed: {
      tokensPerSecond: 95,
    },
    contextWindow: 128000,
    description:
      'Enterprise-focused model from Cohere optimized for RAG, tool use, and grounded generation with citations.',
  },
  {
    id: 'qwen-3',
    name: 'Qwen 3',
    provider: 'Alibaba',
    category: 'open-source',
    releaseDate: '2025-09-25',
    benchmarks: {
      mmlu: 87.8,
      humanEval: 86.6,
      arcAgi2: 52.0,
      mathOdyssey: 80.5,
      gpqa: 76.0,
      liveCodeBench: 62.0,
      arenaElo: 1405,
    },
    pricing: {
      inputPerMToken: 0.40,
      outputPerMToken: 1.60,
    },
    speed: {
      tokensPerSecond: 155,
    },
    contextWindow: 131072,
    description:
      'Open-weight model from Alibaba (235B MoE, 22B active) with strong multilingual and mathematical reasoning.',
  },
];
