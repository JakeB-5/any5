# CLAUDE.md

이 파일은 Claude Code를 사용할 때 이 저장소의 코드를 다룰 때 필요한 지침을 제공합니다.

## 빌드 및 개발 명령어

```bash
# 의존성 설치
npm install

# TypeScript 컴파일
npm run build

# 개발 모드 (src에서 직접 실행)
npm run dev

# CLI 명령어 직접 실행 (빌드 없이)
npx tsx src/index.ts <command> [options]

# 예시
npx tsx src/index.ts --help
npx tsx src/index.ts list
npx tsx src/index.ts rank arenaElo --limit 5
npx tsx src/index.ts info claude-opus-4
npx tsx src/index.ts compare claude-opus-4 gpt-5.4-pro
npx tsx src/index.ts search google
```

## 프로젝트 구조

```
src/
├── index.ts              # 메인 CLI 진입점, Commander.js 프로그램 설정
├── types.ts              # TypeScript 인터페이스 (AIModel, BenchmarkKey, SortField)
├── data/
│   └── models.ts         # 14개 모델의 벤치마크 데이터
├── commands/             # 5개의 CLI 명령어
│   ├── list.ts           # 모든 모델 나열 (필터링, 정렬 지원)
│   ├── compare.ts        # 2개 이상 모델 비교
│   ├── rank.ts           # 벤치마크로 순위 매기기
│   ├── search.ts         # 모델 검색
│   └── info.ts           # 모델 상세 정보
└── ui/                   # 터미널 포맷팅
    ├── table.ts          # cli-table3로 테이블 렌더링
    └── format.ts         # 색상 및 숫자 포맷팅
```

## 핵심 패턴

### Commander.js 명령어 정의

각 명령어는 `Command` 객체를 생성하고 옵션/인자를 등록한 후 `action` 핸들러를 설정합니다:

```typescript
export const listCommand = new Command('list')
  .description('List all AI models with optional filters')
  .option('-p, --provider <provider>', 'Filter by provider')
  .option('-s, --sort <field>', 'Sort by field', 'arenaElo')
  .action((options) => {
    // 명령어 구현
  });
```

### Chalk를 이용한 색상 지정

벤치마크 점수는 점수대별로 색상이 지정됩니다:

```typescript
export function formatScore(score: number | undefined): string {
  if (score === undefined) return chalk.gray('-');
  if (score >= 90) return chalk.green.bold(score.toFixed(1));
  if (score >= 80) return chalk.green(score.toFixed(1));
  if (score >= 70) return chalk.yellow(score.toFixed(1));
  if (score >= 60) return chalk.red(score.toFixed(1));
  return chalk.red.dim(score.toFixed(1));
}
```

### cli-table3 테이블 렌더링

테이블 헤더와 행을 정의하여 표 형식으로 출력합니다:

```typescript
const table = new Table({
  head: [chalk.cyan('Name'), chalk.cyan('Provider'), ...],
  style: { border: ['gray'] },
});
table.push([model.name, model.provider, ...]);
console.log(table.toString());
```

## 새로운 모델 추가하기

1. **`src/data/models.ts`에 모델 객체 추가:**

```typescript
{
  id: 'new-model-id',
  name: 'New Model Name',
  provider: 'Provider Name',
  category: 'frontier' | 'mid-tier' | 'open-source' | 'specialized',
  releaseDate: 'YYYY-MM-DD',
  benchmarks: {
    mmlu: 85.5,
    humanEval: 88.0,
    arcAgi2: 50.0,
    mathOdyssey: 82.0,
    gpqa: 80.5,
    liveCodeBench: 65.0,
    arenaElo: 1420,
  },
  pricing: {
    inputPerMToken: 2.00,
    outputPerMToken: 8.00,
  },
  speed: {
    tokensPerSecond: 150,
  },
  contextWindow: 128000,
  description: '모델에 대한 설명',
}
```

2. **모든 테이블과 명령어가 자동으로 새 모델을 포함합니다.**

## 새로운 명령어 추가하기

1. **`src/commands/`에 새 파일 생성 (예: `src/commands/newcommand.ts`):**

```typescript
import { Command } from 'commander';
import { models } from '../data/models.js';

export const newCommand = new Command('newcommand')
  .description('What this command does')
  .option('-o, --option <value>', 'Option description')
  .action((options) => {
    // 명령어 구현
    // models 배열로 데이터 접근 가능
  });
```

2. **`src/index.ts`에 명령어 등록:**

```typescript
import { newCommand } from './commands/newcommand.js';
program.addCommand(newCommand);
```

## TypeScript 설정

- **Strict Mode**: `tsconfig.json`에서 `"strict": true`로 설정
- **Target**: ES2022
- **Module**: NodeNext (ESM 지원)
- **Resolution**: NodeNext

모든 파일은 `.ts` 확장자를 사용하고, 자동 컴파일되어 `dist/`에 생성됩니다.

## 벤치마크 데이터 구조

```typescript
interface AIModel {
  id: string;                    // 고유 식별자 (snake-case)
  name: string;                  // 표시 이름
  provider: string;              // 제공사
  category: string;              // frontier, mid-tier, open-source, specialized
  releaseDate: string;           // ISO 8601 형식
  benchmarks: {
    mmlu?: number;               // 0-100
    humanEval?: number;          // 0-100
    arcAgi2?: number;            // 0-100
    mathOdyssey?: number;        // 0-100
    gpqa?: number;               // 0-100
    liveCodeBench?: number;      // 0-100
    arenaElo?: number;           // 상대 평가 (1000-2000 범위)
  };
  pricing: {
    inputPerMToken: number;      // 백만 토큰당 입력 가격 (USD)
    outputPerMToken: number;     // 백만 토큰당 출력 가격 (USD)
  };
  speed: {
    tokensPerSecond: number;     // 초당 처리 토큰 수
  };
  contextWindow: number;         // 최대 컨텍스트 길이 (토큰 수)
  description: string;           // 모델 설명
}
```

## 테스트 및 검증

현재 이 프로젝트는 자동화된 테스트를 포함하지 않습니다. 변경 후에는 다음을 수동으로 확인하세요:

```bash
# 각 명령어 테스트
npx tsx src/index.ts --help
npx tsx src/index.ts list
npx tsx src/index.ts rank mmlu --limit 3
npx tsx src/index.ts compare claude-opus-4 gpt-5.4-pro
npx tsx src/index.ts search anthropic
npx tsx src/index.ts info grok-3
```

## 주의사항

- **벤치마크 점수**: 모든 점수는 0-100 범위 (Arena ELO 제외)
- **모델 ID**: 소문자 하이픈 형식 (예: `claude-opus-4`)
- **가격**: USD 기준, 백만 토큰 단위
- **속도**: 초당 토큰 수 (다를 수 있음)
- **컨텍스트**: 토큰 단위로 기록

## 색상 스킴

제공사별 색상:
- OpenAI: 녹색
- Anthropic: 자주색
- Google: 파란색
- Meta: 청록색
- Mistral AI: 노란색
- xAI: 빨강
- DeepSeek: 밝은 파란색
- Cohere: 밝은 노란색
- Alibaba: 밝은 빨강

카테고리별 색상:
- frontier: 빨강 (🔴)
- mid-tier: 노란색 (🟡)
- open-source: 녹색 (🟢)
- specialized: 파란색 (🔵)

## 의존성

- `chalk@^5.6.2` - 터미널 색상
- `cli-table3@^0.6.5` - 테이블 렌더링
- `commander@^14.0.3` - CLI 프레임워크
- `typescript@^5.9.3` - TypeScript 컴파일러
- `tsx@^4.21.0` - TypeScript 실행기

## 라이선스

MIT License
