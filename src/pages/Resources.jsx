import { useState } from 'react';

export default function Resources() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Videos', 'Articles', 'Code labs', 'Neural Networks', 'Statistics', 'MLOps'];

  return (
    <div className="page active" id="page-resources">
      <div style={{ padding: '32px' }}>
        <div style={{ marginBottom: '24px' }}>
          <div className="section-title">Curated Resources</div>
          <div className="section-sub">Pinpointed to your exact gaps — with timestamps, not just links</div>
        </div>

        <div className="resources-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active-f' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="resources-grid">
          <div className="res-card">
            <div className="res-thumb bg-ink">
              <div className="res-thumb-label">Video</div>
              <span>🎬</span>
              <div className="res-timestamp">start at 14:22</div>
            </div>
            <div className="res-body">
              <div className="res-title">3Blue1Brown — Neural Networks Ch.3</div>
              <div className="res-source">YouTube · 2.1M views</div>
              <div className="res-why"><strong>Start at 14:22</strong> — the chain rule visualization directly addresses your gradient flow confusion from re-watching the intro.</div>
            </div>
          </div>

          <div className="res-card">
            <div className="res-thumb bg-teal">
              <div className="res-thumb-label">Video</div>
              <span>⚡</span>
              <div className="res-timestamp">start at 8:45</div>
            </div>
            <div className="res-body">
              <div className="res-title">Andrej Karpathy — Let's build GPT from scratch</div>
              <div className="res-source">YouTube · 4.4M views</div>
              <div className="res-why"><strong>Start at 8:45</strong> — 12-min segment coding self-attention from zero. Directly answers your 6 forum questions about attention.</div>
            </div>
          </div>

          <div className="res-card">
            <div className="res-thumb bg-amber">
              <div className="res-thumb-label">Code Lab</div>
              <span>💻</span>
              <div className="res-timestamp">~45 min</div>
            </div>
            <div className="res-body">
              <div className="res-title">FastAPI + Docker: Deploy your first model</div>
              <div className="res-source">Sentdex · YouTube</div>
              <div className="res-why"><strong>Start at 3:10</strong> — closes your largest career gap (MLOps 22%) in under 20 minutes of active watching.</div>
            </div>
          </div>

          <div className="res-card">
            <div className="res-thumb bg-rose">
              <div className="res-thumb-label">Article</div>
              <span>📖</span>
              <div className="res-timestamp">15 min read</div>
            </div>
            <div className="res-body">
              <div className="res-title">Probability concepts every ML engineer needs</div>
              <div className="res-source">Towards Data Science</div>
              <div className="res-why"><strong>Sections 3–5</strong> only — covers exactly the probability gaps holding back your statistics score (currently 54%).</div>
            </div>
          </div>

          <div className="res-card">
            <div className="res-thumb bg-blue">
              <div className="res-thumb-label">Video</div>
              <span>🔵</span>
              <div className="res-timestamp">start at 22:10</div>
            </div>
            <div className="res-body">
              <div className="res-title">Stanford CS231n — Backprop & Neural Networks</div>
              <div className="res-source">Stanford Online · Lecture 4</div>
              <div className="res-why"><strong>Start at 22:10</strong> — the computational graph section. More rigorous than the 3B1B version — good for second pass.</div>
            </div>
          </div>

          <div className="res-card">
            <div className="res-thumb bg-green">
              <div className="res-thumb-label">Code Lab</div>
              <span>🐍</span>
              <div className="res-timestamp">~30 min</div>
            </div>
            <div className="res-body">
              <div className="res-title">Implementing Dropout from scratch in NumPy</div>
              <div className="res-source">Fast.ai Practical DL</div>
              <div className="res-why"><strong>Section 2</strong> — reinforces what you'll learn in the upcoming Regularization module. Do this before that lesson.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
