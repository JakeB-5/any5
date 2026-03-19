# any5 - AI Model Benchmark CLI Dashboard

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9+-blue)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm](https://img.shields.io/npm/v/any5.svg)](https://www.npmjs.com/package/any5)

AI 모델들의 성능을 비교하고 분석할 수 있는 터미널 기반 벤치마크 대시보드입니다. 14개의 최신 LLM 모델에 대한 상세한 벤치마크 데이터, 가격 정보, 성능 지표를 한눈에 비교할 수 있습니다.

## 주요 기능

- **5개의 강력한 CLI 명령어**: list, compare, rank, search, info
- **14개의 최신 AI 모델**: OpenAI, Anthropic, Google, Meta, DeepSeek 등
- **색상 코딩된 벤치마크 점수**: 성능 수준에 따른 시각적 구분
- **상세한 비교 분석**: 여러 모델의 가격, 성능, 속도를 한눈에 비교
- **순위 기능**: MMLU, HumanEval, Arena ELO 등 다양한 지표로 정렬
- **빠른 검색**: 모델명, 제공사, 설명으로 즉시 검색

## 설치

### npm으로 설치

```bash
npm install -g any5
any5 --help
```

### 소스에서 실행

```bash
git clone https://github.com/anylabs/any5.git
cd any5
npm install
npm run build
npx tsx src/index.ts --help
```

## 사용법

### 전체 모델 목록 보기

모든 모델을 Arena ELO 점수로 내림차순 정렬하여 표시합니다.

```bash
$ any5 list
┌──────────────────┬────────────┬─────────────┬──────┬───────────┬──────┬───────────┬─────────────┐
│ Name             │ Provider   │ Category    │ MMLU │ HumanEval │ GPQA │ Arena ELO │ Price/1M in │
├──────────────────┼────────────┼─────────────┼──────┼───────────┼──────┼───────────┼─────────────┤
│ Claude Opus 4    │ Anthropic  │ frontier    │ 89.1 │ 93.0      │ 91.3 │ 1500      │ $5.00/1M    │
├──────────────────┼────────────┼─────────────┼──────┼───────────┼──────┼───────────┼─────────────┤
│ Gemini 3.1 Pro   │ Google     │ frontier    │ 92.6 │ 92.5      │ 94.3 │ 1494      │ $2.50/1M    │
├──────────────────┼────────────┼─────────────┼──────┼───────────┼──────┼───────────┼─────────────┤
│ Grok 3           │ xAI        │ frontier    │ 90.5 │ 88.4      │ 84.0 │ 1492      │ $3.00/1M    │
...
  Showing 14 of 14 models
```

### 필터링과 정렬

```bash
# OpenAI 모델만 표시
$ any5 list --provider openai

# Frontier 모델만 표시
$ any5 list --category frontier

# 가격순으로 정렬
$ any5 list --sort price

# 속도순 내림차순
$ any5 list --sort speed --desc
```

### 모델 순위 매기기

특정 벤치마크로 모델들을 순위 매길 수 있습니다.

```bash
$ any5 rank arenaElo --limit 5
Ranking by Arena ELO

┌──────┬─────────────────┬───────────┬──────────┬───────────┐
│ Rank │ Model           │ Provider  │ Category │ Arena ELO │
├──────┼─────────────────┼───────────┼──────────┼───────────┤
│ 🥇 1 │ Claude Opus 4   │ Anthropic │ frontier │ 1500.0    │
├──────┼─────────────────┼───────────┼──────────┼───────────┤
│ 🥈 2 │ Gemini 3.1 Pro  │ Google    │ frontier │ 1494.0    │
├──────┼─────────────────┼───────────┼──────────┼───────────┤
│ 🥉 3 │ Grok 3          │ xAI       │ frontier │ 1492.0    │
├──────┼─────────────────┼───────────┼──────────┼───────────┤
│    4 │ GPT-5.4 Pro     │ OpenAI    │ frontier │ 1486.0    │
├──────┼─────────────────┼───────────┼──────────┼───────────┤
│    5 │ Claude Sonnet 4 │ Anthropic │ frontier │ 1480.0    │
└──────┴─────────────────┴───────────┴──────────┴───────────┘
```

다른 벤치마크로도 순위를 매길 수 있습니다:
- `mmlu` - Massive Multitask Language Understanding
- `humanEval` - 코딩 능력 평가
- `arcAgi2` - ARC-AGI 2 벤치마크
- `mathOdyssey` - 수학 문제 풀이 능력
- `gpqa` - 대학원 수준 질문 답변
- `liveCodeBench` - 실시간 코딩 벤치마크
- `price` - 입력 토큰 가격 (낮을수록 좋음)
- `speed` - 초당 처리 토큰 수
- `context` - 컨텍스트 윈도우 크기

```bash
$ any5 rank humanEval --limit 3
```

### 모델 비교

2개 이상의 모델을 나란히 비교합니다.

```bash
$ any5 compare claude-opus-4 gpt-5.4-pro gemini-3.1-pro

Comparing Claude Opus 4 vs GPT-5.4 Pro vs Gemini 3.1 Pro

┌─────────────────┬──────────────────┬───────────────┬─────────────────┐
│ Metric          │ Claude Opus 4    │ GPT-5.4 Pro   │ Gemini 3.1 Pro  │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Provider        │ Anthropic        │ OpenAI        │ Google          │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Category        │ frontier         │ frontier      │ frontier        │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Context         │ 200K             │ 1M            │ 1M              │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ MMLU            │ 89.1             │ 92.5          │ 92.6            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ HumanEval       │ 93.0             │ 93.4          │ 92.5            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ ARC-AGI-2       │ 72.8             │ 68.2          │ 70.1            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ MathOdyssey     │ 88.5             │ 91.0          │ 90.8            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ GPQA            │ 91.3             │ 92.8          │ 94.3            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ LiveCodeBench   │ 78.4             │ 72.5          │ 76.0            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Arena ELO       │ 1500             │ 1486          │ 1494            │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Price Input/1M  │ $5.00/1M         │ $2.50/1M      │ $2.50/1M        │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Price Output/1M │ $25.00/1M        │ $15.00/1M     │ $15.00/1M       │
├─────────────────┼──────────────────┼───────────────┼─────────────────┤
│ Speed (tok/s)   │ 76               │ 193           │ 103             │
└─────────────────┴──────────────────┴───────────────┴─────────────────┘
  Bold + underline = winner in that metric
```

### 모델 검색

이름, 제공사, 설명으로 모델을 검색합니다.

```bash
$ any5 search google
Search results for "google" — 2 model(s) found

┌──────────────────┬──────────┬──────────┬──────┬───────────┬──────┬───────────┬─────────────┐
│ Name             │ Provider │ Category │ MMLU │ HumanEval │ GPQA │ Arena ELO │ Price/1M in │
├──────────────────┼──────────┼──────────┼──────┼───────────┼──────┼───────────┼─────────────┤
│ Gemini 3.1 Pro   │ Google   │ frontier │ 92.6 │ 92.5      │ 94.3 │ 1494      │ $2.50/1M    │
├──────────────────┼──────────┼──────────┼──────┼───────────┼──────┼───────────┼─────────────┤
│ Gemini 2.5 Flash │ Google   │ mid-tier │ 86.5 │ 85.0      │ 82.4 │ 1385      │ $0.15/1M    │
└──────────────────┴──────────┴──────────┴──────┴───────────┴──────┴───────────┴─────────────┘

Matching context:
  Gemini 3.1 Pro: provider: Google, desc: "Google flagship with the h..."
  Gemini 2.5 Flash: provider: Google, desc: "... and cost-effective Google model with 1M conte..."
```

### 모델 상세 정보

특정 모델의 모든 정보를 확인합니다.

```bash
$ any5 info claude-opus-4
────────────────────────────────────────────────────────────
 Claude Opus 4
────────────────────────────────────────────────────────────

  Provider:     Anthropic
  Category:     frontier
  Released:     2025-05-22
  Context:      200K tokens

  Description:
  Anthropic top-tier model excelling in code generation (SWE-bench 80.8%), deep reasoning, and agentic tasks.

  Benchmarks:
    MMLU:         89.1
    HumanEval:    93.0
    ARC-AGI-2:    72.8
    MathOdyssey: 88.5
    GPQA:         91.3
    LiveCodeBench: 78.4
    Arena ELO:    1500

  Pricing:
    Input:        $5.00/1M tokens
    Output:       $25.00/1M tokens

  Performance:
    Speed:        76 tok/s
────────────────────────────────────────────────────────────
```

## 지원하는 모델 (14개)

### Frontier Models (고성능)
- **Claude Opus 4** - Anthropic
- **Claude Sonnet 4** - Anthropic
- **GPT-5.4 Pro** - OpenAI
- **Gemini 3.1 Pro** - Google
- **Grok 3** - xAI

### Mid-Tier Models (균형)
- **Claude Haiku 4** - Anthropic
- **GPT-4.1** - OpenAI
- **Gemini 2.5 Flash** - Google
- **Mistral Large** - Mistral AI

### Open-Source Models
- **DeepSeek R2** - DeepSeek
- **Llama 4 Scout** - Meta
- **Llama 4 Maverick** - Meta
- **Qwen 3** - Alibaba

### Specialized Models
- **Command R+** - Cohere

## 벤치마크 설명

각 벤치마크가 측정하는 능력:

- **MMLU** - 57개 과목의 대규모 다중 과제 이해도 (0-100%)
- **HumanEval** - 인간이 작성한 코딩 문제 해결 능력 (0-100%)
- **ARC-AGI-2** - ARC-AGI 2 벤치마크 (0-100%)
- **MathOdyssey** - 수학 문제 풀이 및 추론 능력 (0-100%)
- **GPQA** - 대학원 수준의 일반 지식 질문 답변 (0-100%)
- **LiveCodeBench** - 실시간 코드 실행 벤치마크 (0-100%)
- **Arena ELO** - LLM Arena 기반 상대 평가 (숫자가 높을수록 좋음)

색상 코딩:
- 🟢 90+ (매우 우수) / 80-90 (우수)
- 🟡 70-80 (양호)
- 🔴 60-70 (보통) / <60 (개선 필요)

## 데이터 출처

벤치마크 데이터는 다음 출처에서 수집되었습니다:

- [LLM Stats](https://llm-stats.com) - MMLU, HumanEval, 가격 데이터
- [LLM Arena](https://arena.ai) - Arena ELO 순위
- [Papers with Code](https://paperswithcode.com) - ARC-AGI, GPQA 점수
- [각 회사의 공식 문서](https://openai.com, https://anthropic.com, https://google.com)

## 기술 스택

- **TypeScript 5.9+** - 타입 안정성과 개발 생산성
- **Commander.js** - CLI 인터페이스
- **Chalk** - 터미널 색상 지원
- **cli-table3** - 텍스트 테이블 렌더링
- **Node.js 18+**

## 라이선스

MIT License - 자유롭게 사용, 수정, 배포할 수 있습니다.

---

**문의사항이나 버그 보고**: [GitHub Issues](https://github.com/anylabs/any5/issues)
