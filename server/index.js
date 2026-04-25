import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import {
  FALLBACK_RECOMMENDATION,
  FALLBACK_STRATEGIES,
} from '../src/data/strategies.js'

const PORT = Number(process.env.PORT) || 8787
const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o'
const OPENAI_BASE =
  (process.env.OPENAI_BASE_URL || 'http://35.164.11.19:3887/v1').replace(
    /\/$/,
    '',
  )

const app = express()
app.use(cors({ origin: true }))
app.use(express.json({ limit: '32kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasKey: Boolean(OPENAI_API_KEY) })
})

const SYSTEM = `You are a Chinese pragmatics research assistant applying Brown and Levinson's Face Theory to Chinese request formulation. Your task is not translation. Your task is to compare pragmatic variation: how the same request can be phrased with different degrees of directness, mitigation, solidarity, deference, and off-recordness.`
const USER = (userText, background) => `Chinese request: """${userText}"""

Optional request background:
"""${background || 'No additional background provided.'}"""

Before writing the rephrasings, infer the likely intimacy level from the optional background:
- high intimacy: close friend, partner, family member, roommate, familiar classmate, close teammate.
- medium intimacy: ordinary classmate, colleague, peer, acquaintance, group member.
- low intimacy: teacher, supervisor, stranger, senior, client, institutional setting, unequal status.
If the background does not specify relationship or scene, assume medium intimacy.

Use the inferred intimacy level when phrasing the request:
- High intimacy should sound natural, relaxed, and close. For friends, close classmates, roommates, partners, or family, prefer everyday spoken Chinese, warmer particles, and familiar wording such as "能不能帮我一下", "帮我看看呗", "有你在我放心多了", "咱们一起弄一下". Avoid stiff phrases like "给予协助" unless the strategy is explicitly Deferential / Formal.
- Medium intimacy should sound polite but still conversational. For ordinary classmates, peers, or colleagues, use balanced mitigation such as "方便", "可以", "麻烦", "能不能", "有空的话".
- Low intimacy should sound respectful, more distant, and more formal. For teachers, supervisors, strangers, seniors, clients, or institutional contexts, use "您", "请问", "是否方便", "烦请", "协助", and stronger mitigation.

Relationship register rule:
- The five strategies must vary not only by strategy label but also by relationship. A request to a close friend or family member should not sound like a request to a teacher or client.
- If the background says friend / close classmate / roommate / family, make Direct Request and Positive Face-Supporting noticeably more casual and intimate; Negative Face-Saving can be polite but still conversational.
- If the background says ordinary classmate or peer, keep the tone friendly and natural, not overly formal.
- If the background says teacher / professor / supervisor / stranger / client, avoid casual particles and use deferential wording where appropriate.
- Keep the same underlying request, but adapt pronouns, modal words, address terms, and sentence-final tone to the relationship.

Address-term rule:
- If the Chinese request or background contains an explicit address term, title, or name for the hearer (for example "老师", "王老师", "教授", "经理", "小李", "妈妈", "同学", "师兄"), preserve it and place it at the beginning of each generated sentence when natural.
- Adapt the address term to the strategy only when necessary: for example, "老师" may become "老师，" or "王老师，"; do not replace a provided name/title with an unrelated one.
- If no address term is provided, do not invent a specific name. You may use general politeness markers such as "请问" or "麻烦" when appropriate.

For THIS request, output exactly five Chinese rephrasings matching these strategy names and theoretical meanings, in this exact order:

1) Direct Request
   - State the desired action plainly and explicitly.
   - Use an imperative or direct need/request form such as "请...", "帮我...", "我需要...".
   - Avoid extra mitigation, praise, hinting, or formal ornamentation.
   - It should be maximally clear but relatively face-threatening because it gives the hearer little room to refuse.

2) Negative Face-Saving
   - Protect the hearer's negative face: freedom of action and freedom from imposition.
   - Frame the request as conditional, optional, or dependent on the hearer's convenience.
   - Use mitigation such as "请问", "方便", "可以", "能不能", "麻烦", "如果不太打扰的话", "不方便也没关系".
   - It should clearly state the request while explicitly reducing pressure and preserving the hearer's right to decline.

3) Positive Face-Supporting
   - Attend to the hearer's positive face: desire to be appreciated, trusted, included, or approved of.
   - Make the hearer feel valued before or while making the request. Use warmth, trust, gratitude, shared effort, encouragement, or gentle recognition of their kindness/ability.
   - Prefer natural, emotionally warm Chinese expressions such as "我一直觉得你很靠谱", "有你帮忙我会安心很多", "你这方面很有经验", "我们一起把这个弄好", "真的很感谢你".
   - The sentence should sound like relationship-building, not flattery for its own sake. Avoid stiff or exaggerated praise.
   - For high-intimacy contexts, make it warmer and more personal; for medium intimacy, make it appreciative but not overly intimate; for low intimacy, keep the warmth restrained and respectful.
   - Do not confuse this with formal deference; it should sound warmer, closer, and more affiliative than "Deferential / Formal".

4) Deferential / Formal
   - Mark respect, social distance, or institutional/formal context.
   - Use honorific or formal phrasing such as "您", "请问", "是否方便", "劳烦", "烦请", "给予", "协助", "不知是否".
   - Especially suit teachers, supervisors, strangers, clients, seniors, or institutional contexts.
   - It should sound respectful and socially appropriate, with high deference and low intimacy.

5) Off-record Hint
   - Avoid directly stating the request.
   - Do not use direct request verbs like "帮我", "请你", "能不能", or "可以吗" unless the request would otherwise be impossible to infer.
   - Present a problem, difficulty, lack, deadline, or relevant circumstance so the hearer may infer the desired help.
   - It should minimize explicit imposition but be less clear and more context-dependent than the other strategies.

For each, provide:
- "name": exact strategy name as above
- "sentence": a natural Chinese rephrased line for that strategy. Keep the same underlying request and strongly adapt register to the optional background, especially relationship and intimacy. End with 。or ？as appropriate.
- "explanation": 1-2 short sentences in **Chinese** explaining how the phrasing manages positive face and/or negative face. Mention the concrete linguistic cue when possible.
- "scores": { "directness", "politeness", "deference" } each integer 0-100.

Score operationalization:
- directness = how explicitly the utterance states the request and desired action.
- politeness = how much the utterance mitigates imposition, supports relationship, or softens the face threat.
- deference = how strongly the utterance marks respect, status distance, formality, or honorific stance.
- Scores must follow the actual wording, not only the strategy label. For example, an off-record hint should normally have low directness; a deferential/formal request should normally have high deference.

Then choose one recommended strategy for the provided request and background.
Recommendation criteria:
- Do not simply pick the most polite or most formal option.
- Prefer the version that best balances request clarity with face management for the inferred intimacy level, relationship, scene, and request burden.
- Explicitly consider intimacy and register: high-intimacy contexts can favor Positive Face-Supporting or moderately direct casual wording; medium-intimacy contexts often favor friendly Negative Face-Saving; low-intimacy contexts often favor Deferential / Formal or carefully mitigated Negative Face-Saving.
- Penalize recommendations whose tone mismatches the relationship, such as overly formal phrasing for close friends/family or overly casual phrasing for teachers, supervisors, clients, or strangers.
- If no background is provided, recommend a generally appropriate everyday option, usually Negative Face-Saving unless another strategy is clearly better.
- The recommendation rationale should mention the inferred intimacy level and relationship register, then explain the tradeoff using face-theory language: clarity/directness, imposition on negative face, positive-face support, and/or deference.

Output **only** valid minified JSON (no markdown) with this shape:
{"strategies":[{"name":"...","sentence":"...","explanation":"...","scores":{"directness":0,"politeness":0,"deference":0}}],"recommendation":{"strategyName":"...","sentence":"...","rationale":"1-2 concise English sentences connecting the choice to face management and the request background."}}`

function tryParseModelJson(raw) {
  if (!raw || typeof raw !== 'string') return null
  const s = raw.trim()
  // strip ```json ... ``` if model added fences
  const unfenced = s
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim()
  try {
    const parsed = JSON.parse(unfenced)
    if (!parsed.strategies || !Array.isArray(parsed.strategies)) return null
    return parsed
  } catch {
    return null
  }
}

function normalizeStrategies(list) {
  if (!Array.isArray(list) || !list.length) return null
  const want = new Set(
    FALLBACK_STRATEGIES.map((s) => s.name.replace(/\s+/g, ' ').trim()),
  )
  const byName = new Map()
  for (const item of list) {
    if (!item || typeof item !== 'object') continue
    const name = String(item.name || '')
      .replace(/\s+/g, ' ')
      .trim()
    if (want.has(name) && !byName.has(name)) {
      byName.set(name, item)
    }
  }
  if (byName.size < 5) return null
  return FALLBACK_STRATEGIES.map((ref) => {
    const s = byName.get(ref.name)
    const sc = s.scores || {}
    return {
      name: ref.name,
      sentence: String(s.sentence || '').trim() || ref.sentence,
      explanation: String(s.explanation || '').trim() || ref.explanation,
      scores: {
        directness: clamp0_100(sc.directness),
        politeness: clamp0_100(sc.politeness),
        deference: clamp0_100(sc.deference),
      },
    }
  })
}

function normalizeRecommendation(recommendation, strategies) {
  if (!recommendation || typeof recommendation !== 'object') {
    return FALLBACK_RECOMMENDATION
  }
  const strategyNames = new Set(strategies.map((s) => s.name))
  const strategyName = String(recommendation.strategyName || '').trim()
  const matchedName = strategyNames.has(strategyName)
    ? strategyName
    : FALLBACK_RECOMMENDATION.strategyName
  const matchedStrategy =
    strategies.find((strategy) => strategy.name === matchedName) || strategies[0]

  return {
    strategyName: matchedName,
    sentence:
      String(recommendation.sentence || '').trim() || matchedStrategy.sentence,
    rationale:
      String(recommendation.rationale || '').trim() ||
      FALLBACK_RECOMMENDATION.rationale,
  }
}

function clamp0_100(n) {
  const x = Math.round(Number(n))
  if (Number.isNaN(x)) return 0
  return Math.min(100, Math.max(0, x))
}

app.post('/api/rephrase', async (req, res) => {
  const text = String(req.body?.text ?? '').trim()
  const background = String(req.body?.background ?? '').trim()
  if (!text) {
    return res.status(400).json({ error: 'bad_request', message: 'text is required' })
  }

  if (!OPENAI_API_KEY) {
    return res.json({
      source: 'fallback',
      message:
        'No OPENAI_API_KEY on server — returning demo rephrasings. Add .env in project root for live generation.',
      strategies: FALLBACK_STRATEGIES,
      recommendation: FALLBACK_RECOMMENDATION,
    })
  }

  try {
    const r = await fetch(`${OPENAI_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.4,
        messages: [
          { role: 'system', content: SYSTEM },
          { role: 'user', content: USER(text, background) },
        ],
        response_format: { type: 'json_object' },
      }),
    })

    const j = await r.json().catch(() => ({}))
    if (!r.ok) {
      const msg = j.error?.message || r.statusText
      return res.json({
        source: 'fallback',
        message: `OpenAI error: ${msg}`,
        strategies: FALLBACK_STRATEGIES,
        recommendation: FALLBACK_RECOMMENDATION,
      })
    }

    const content = j.choices?.[0]?.message?.content
    const parsed = tryParseModelJson(content)
    const normalized = normalizeStrategies(parsed?.strategies)

    if (!normalized) {
      return res.json({
        source: 'fallback',
        message:
          'Model output could not be parsed as expected JSON. Showing demo rephrasings.',
        strategies: FALLBACK_STRATEGIES,
        recommendation: FALLBACK_RECOMMENDATION,
      })
    }

    return res.json({
      source: 'openai',
      model: OPENAI_MODEL,
      strategies: normalized,
      recommendation: normalizeRecommendation(parsed.recommendation, normalized),
    })
  } catch (e) {
    return res.json({
      source: 'fallback',
      message: e?.message || 'Server error; showing demo rephrasings.',
      strategies: FALLBACK_STRATEGIES,
      recommendation: FALLBACK_RECOMMENDATION,
    })
  }
})

app.listen(PORT, () => {
  console.log(`[FaceCraft] API http://127.0.0.1:${PORT}`)
  console.log(
    OPENAI_API_KEY
      ? `  OpenAI: ${OPENAI_MODEL} @ ${OPENAI_BASE}`
      : '  OPENAI_API_KEY not set — /api/rephrase will use fallback data',
  )
})
