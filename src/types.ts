export interface AIModel {
  id: string;
  name: string;
  provider: string;
  category: 'frontier' | 'mid-tier' | 'open-source' | 'specialized';
  releaseDate: string;
  benchmarks: {
    mmlu?: number;
    humanEval?: number;
    arcAgi2?: number;
    mathOdyssey?: number;
    gpqa?: number;
    liveCodeBench?: number;
    arenaElo?: number;
  };
  pricing: {
    inputPerMToken: number;
    outputPerMToken: number;
  };
  speed: {
    tokensPerSecond: number;
  };
  contextWindow: number;
  description: string;
}

export type BenchmarkKey = 'mmlu' | 'humanEval' | 'arcAgi2' | 'mathOdyssey' | 'gpqa' | 'liveCodeBench' | 'arenaElo';

export type SortField =
  | 'name'
  | 'provider'
  | 'category'
  | 'mmlu'
  | 'humanEval'
  | 'arcAgi2'
  | 'mathOdyssey'
  | 'gpqa'
  | 'liveCodeBench'
  | 'arenaElo'
  | 'price'
  | 'speed'
  | 'context';

export type SortOrder = 'asc' | 'desc';

