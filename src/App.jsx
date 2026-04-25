import { useState } from 'react'
import './App.css'
import { postRephrase } from './api/rephrase'
import { SCORE_LABELS } from './data/strategies'

const EXAMPLE_TEXT = '明天可以和我一起去游乐园玩嘛？'

function App() {
  const [requestText, setRequestText] = useState(EXAMPLE_TEXT)
  const [backgroundText, setBackgroundText] = useState('')
  const [strategies, setStrategies] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [status, setStatus] = useState({ loading: false, error: null, info: null })

  async function handleGenerate() {
    const t = String(requestText ?? '').trim()
    if (!t) {
      setStatus((s) => ({ ...s, error: '请输入一句中文请求。', info: null }))
      return
    }
    setStatus({ loading: true, error: null, info: null })
    try {
      const data = await postRephrase(t, backgroundText)
      setStrategies(data.strategies)
      setRecommendation(data.recommendation ?? null)
      setStatus({
        loading: false,
        error: null,
        info:
          data.message && data.source !== 'openai'
            ? { source: data.source, message: data.message }
            : null,
      })
    } catch (e) {
      setStatus({
        loading: false,
        error: e?.message || 'Request failed',
        info: null,
      })
    }
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="project-name">FaceCraft</p>
        <h1>A Face Theory-Based Chinese Pragmatic Rephraser</h1>
        <p className="subtitle">
          Compare how one Chinese request changes across different face-saving
          strategies.
        </p>
        <div className="badges">
          <span>Face Theory</span>
          <span>Chinese Pragmatics</span>
          <span>Politeness Strategy</span>
        </div>
      </section>

      <section className="panel">
        <h2>Enter a Chinese request</h2>
        <textarea
          value={requestText}
          onChange={(event) => setRequestText(event.target.value)}
          placeholder="例如：明天可以和我一起去游乐园玩嘛？"
          rows={3}
          disabled={status.loading}
        />
        <label className="optional-field">
          <span>Request background (optional)</span>
          <textarea
            value={backgroundText}
            onChange={(event) => setBackgroundText(event.target.value)}
            placeholder="例如：这是对很熟的朋友说的；或：这是对普通同学说的；或：这是对老师提出的请求。"
            rows={3}
            disabled={status.loading}
          />
        </label>
        {status.error && <p className="form-error">{status.error}</p>}
        <div className="actions">
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setRequestText(EXAMPLE_TEXT)
              setBackgroundText('')
              setStatus((s) => ({ ...s, error: null }))
            }}
            disabled={status.loading}
          >
            Use Example
          </button>
          <button
            type="button"
            className="primary"
            onClick={handleGenerate}
            disabled={status.loading}
          >
            {status.loading ? 'Generating…' : 'Generate Rephrasings'}
          </button>
        </div>
      </section>

      {strategies && (
        <section className="results">
          <h2>Face-Saving Strategy Comparison</h2>
          {status.info && (
            <p className="api-banner" role="status">
              {status.info.message}
            </p>
          )}
          <div className="card-grid">
            {strategies.map((strategy) => (
              <article key={strategy.name} className="strategy-card">
                <span className="strategy-badge">{strategy.name}</span>
                <div className="sentence-block">
                  <p className="label">Rephrased Sentence:</p>
                  <p className="content">{strategy.sentence}</p>
                </div>
                <div className="explanation-block">
                  <p className="label">Face Explanation:</p>
                  <p className="content">{strategy.explanation}</p>
                </div>
                <div className="scores">
                  {SCORE_LABELS.map(({ key, label }) => (
                    <div key={key} className="score-row">
                      <div className="score-text">
                        <span>{label}</span>
                        <span>{strategy.scores[key]}/100</span>
                      </div>
                      <div className="score-track">
                        <div
                          className="score-fill"
                          style={{ width: `${strategy.scores[key]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {recommendation && (
        <section className="recommendation">
          <h2>Recommendation</h2>
          <div className="recommendation-card">
            <span className="strategy-badge">{recommendation.strategyName}</span>
            <p className="label">Recommended Version:</p>
            <p className="content">{recommendation.sentence}</p>
            <p className="label">Why this version:</p>
            <p className="content">{recommendation.rationale}</p>
          </div>
        </section>
      )}

      <section className="theory">
        <h2>Theory Note: Face Theory</h2>
        <div className="theory-grid">
          <div>
            <h3>Positive Face</h3>
            <p>
              The desire to be liked, valued, and socially connected.
            </p>
          </div>
          <div>
            <h3>Negative Face</h3>
            <p>
              The desire for autonomy, choice, and freedom from unwanted
              imposition.
            </p>
          </div>
          <div>
            <h3>Requests as Face-Threatening Acts</h3>
            <p>
              Requests can threaten negative face because they ask the hearer to
              do something. Speakers can reduce this threat through mitigation,
              deference, solidarity, or indirectness.
            </p>
          </div>
          <div>
            <h3>Visual Scores</h3>
            <p>
              Directness = how explicitly the request is stated.
            </p>
            <p>
              Politeness = how much the wording softens interpersonal pressure.
            </p>
            <p>
              Deference = how strongly the sentence marks respect or social
              distance.
            </p>
            <p>
              These scores are operationalized indicators based on face-work and
              politeness strategies, rather than decorative ratings.
            </p>
            <p>
              Theoretical basis: Face Theory and politeness strategies (Goffman,
              1967; Brown & Levinson, 1987).
            </p>
          </div>
        </div>
      </section>

      <section className="references">
        <h2>References</h2>
        <p>
          Brown, P., & Levinson, S. C. (1987). <em>Politeness: Some universals
          in language usage.</em> Cambridge University Press.
        </p>
        <p>
          Goffman, E. (1967). <em>Interaction ritual: Essays on face-to-face
          behavior.</em> Anchor Books.
        </p>
      </section>
    </main>
  )
}

export default App
