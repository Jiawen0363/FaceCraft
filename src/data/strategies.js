/**
 * 本地演示 / API 失败时使用的回退数据（与 5 种策略一一对应）
 */
export const FALLBACK_STRATEGIES = [
  {
    name: 'Direct Request',
    sentence: '我需要你的帮助。',
    explanation: '直接表达请求，面子缓冲较少。',
    scores: {
      directness: 92,
      politeness: 42,
      deference: 38,
    },
  },
  {
    name: 'Negative Face-Saving',
    sentence: '请问你方便帮我一下吗？',
    explanation: '用“方便”“可以吗”尊重对方行动自由。',
    scores: {
      directness: 60,
      politeness: 83,
      deference: 62,
    },
  },
  {
    name: 'Positive Face-Supporting',
    sentence: '我知道你很靠谱，能帮我一下吗？',
    explanation: '通过认可对方来拉近关系。',
    scores: {
      directness: 70,
      politeness: 78,
      deference: 50,
    },
  },
  {
    name: 'Deferential / Formal',
    sentence: '请问您是否方便给予我一些帮助？',
    explanation: '使用敬语和正式表达，强化尊重。',
    scores: {
      directness: 56,
      politeness: 90,
      deference: 95,
    },
  },
  {
    name: 'Off-record Hint',
    sentence: '这个任务对我来说有点困难。',
    explanation: '不直接提出请求，降低施压感。',
    scores: {
      directness: 30,
      politeness: 74,
      deference: 57,
    },
  },
]

export const FALLBACK_RECOMMENDATION = {
  strategyName: 'Negative Face-Saving',
  sentence: '请问你方便帮我一下吗？',
  rationale:
    'This version is recommended as a balanced choice because it makes the request clear while reducing imposition on the hearer’s negative face.',
}

export const SCORE_LABELS = [
  { key: 'directness', label: 'Directness' },
  { key: 'politeness', label: 'Politeness' },
  { key: 'deference', label: 'Deference' },
]
