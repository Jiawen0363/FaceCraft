/**
 * 本地演示 / API 失败时使用的回退数据（与 5 种策略一一对应）
 */
export const FALLBACK_STRATEGIES = [
  {
    name: 'Direct Request',
    sentence: '明天和我一起去游乐园玩吧。',
    explanation: '直接提出邀请，语气明确，面子缓冲较少。',
    scores: {
      directness: 92,
      politeness: 42,
      deference: 38,
    },
  },
  {
    name: 'Negative Face-Saving',
    sentence: '请问你明天方便和我一起去游乐园玩吗？',
    explanation: '用“方便”给对方选择空间，尊重对方行动自由。',
    scores: {
      directness: 60,
      politeness: 83,
      deference: 62,
    },
  },
  {
    name: 'Positive Face-Supporting',
    sentence: '和你一起去游乐园肯定很开心，明天要不要一起去？',
    explanation: '通过表达亲近和期待来支持对方的正面子。',
    scores: {
      directness: 70,
      politeness: 78,
      deference: 50,
    },
  },
  {
    name: 'Deferential / Formal',
    sentence: '请问您明天是否方便一同前往游乐园？',
    explanation: '使用敬语和正式表达，体现尊重和距离感。',
    scores: {
      directness: 56,
      politeness: 90,
      deference: 95,
    },
  },
  {
    name: 'Off-record Hint',
    sentence: '明天游乐园应该会很好玩，一个人去感觉有点可惜。',
    explanation: '不直接提出邀请，让对方自行推断，降低施压感。',
    scores: {
      directness: 30,
      politeness: 74,
      deference: 57,
    },
  },
]

export const FALLBACK_RECOMMENDATION = {
  strategyName: 'Negative Face-Saving',
  sentence: '请问你明天方便和我一起去游乐园玩吗？',
  rationale:
    'This version is recommended as a balanced choice because it makes the request clear while reducing imposition on the hearer’s negative face.',
}

export const SCORE_LABELS = [
  { key: 'directness', label: 'Directness' },
  { key: 'politeness', label: 'Politeness' },
  { key: 'deference', label: 'Deference' },
]
