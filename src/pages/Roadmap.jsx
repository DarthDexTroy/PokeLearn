export default function Roadmap() {
  return (
    <div className="page active" id="page-roadmap">
      <div style={{ padding: '32px' }}>
        <div style={{ marginBottom: '28px' }}>
          <div className="section-title">My Learning Roadmap</div>
          <div className="section-sub">ML Engineer track · Personalized to your goal date: Q3 2025</div>
        </div>

        <div className="roadmap-grid">
          <div>
            {/* Phase 1 */}
            <div className="roadmap-phase">
              <div className="phase-header">
                <div className="phase-num done">✓</div>
                <div><div className="phase-title">Phase 1 — Foundations</div><div className="phase-sub">Completed</div></div>
              </div>
              <div className="module-list">
                <div className="module-item done-m">
                  <div className="module-check done-c">✓</div>
                  <div className="module-info">
                    <div className="module-name done-t">Python for ML: Arrays & Vectorization</div>
                    <div className="module-meta"><span>⏱ 40 min</span><span>Score: 94%</span></div>
                  </div>
                </div>
                <div className="module-item done-m">
                  <div className="module-check done-c">✓</div>
                  <div className="module-info">
                    <div className="module-name done-t">Supervised Learning: Regression & Classification</div>
                    <div className="module-meta"><span>⏱ 55 min</span><span>Score: 91%</span></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="phase-line done"></div>

            {/* Phase 2 */}
            <div className="roadmap-phase">
              <div className="phase-header">
                <div className="phase-num active-p">2</div>
                <div><div className="phase-title">Phase 2 — Neural Networks</div><div className="phase-sub">In progress · 41% complete</div></div>
              </div>
              <div className="module-list">
                <div className="module-item">
                  <div className="module-check active-c">→</div>
                  <div className="module-info">
                    <div className="module-name" style={{ color: 'var(--teal)' }}>Backpropagation: Gradient Flow Visualized</div>
                    <div className="module-meta">
                      <span>⏱ 35 min</span>
                      <span className="tag-teal" style={{ fontSize: '11px', padding: '1px 7px', borderRadius: '10px', background: 'var(--teal-light)', color: 'var(--teal)' }}>Recommended now</span>
                    </div>
                  </div>
                  <div className="module-action">Start →</div>
                </div>
                <div className="module-item">
                  <div className="module-check"></div>
                  <div className="module-info">
                    <div className="module-name">Loss Functions & Optimization</div>
                    <div className="module-meta"><span>⏱ 45 min</span><span>Unlocks after above</span></div>
                  </div>
                  <div className="module-action" style={{ color: 'var(--muted)' }}>Locked</div>
                </div>
                <div className="module-item">
                  <div className="module-check"></div>
                  <div className="module-info">
                    <div className="module-name">Regularization: Dropout & L2</div>
                    <div className="module-meta"><span>⏱ 30 min</span></div>
                  </div>
                  <div className="module-action" style={{ color: 'var(--muted)' }}>Locked</div>
                </div>
              </div>
            </div>
            <div className="phase-line"></div>

            {/* Phase 3 */}
            <div className="roadmap-phase">
              <div className="phase-header">
                <div className="phase-num">3</div>
                <div><div className="phase-title">Phase 3 — Transformers & LLMs</div><div className="phase-sub">Starts after Phase 2 · 18% prereqs</div></div>
              </div>
              <div className="module-list">
                <div className="module-item" style={{ opacity: 0.55 }}>
                  <div className="module-check"></div>
                  <div className="module-info">
                    <div className="module-name">Attention Mechanism from Scratch</div>
                    <div className="module-meta"><span>⏱ 50 min</span></div>
                  </div>
                  <div className="module-action" style={{ color: 'var(--muted)' }}>🔒</div>
                </div>
                <div className="module-item" style={{ opacity: 0.55 }}>
                  <div className="module-check"></div>
                  <div className="module-info">
                    <div className="module-name">Building a Mini GPT in PyTorch</div>
                    <div className="module-meta"><span>⏱ 70 min</span></div>
                  </div>
                  <div className="module-action" style={{ color: 'var(--muted)' }}>🔒</div>
                </div>
              </div>
            </div>
            <div className="phase-line"></div>

            {/* Phase 4 */}
            <div className="roadmap-phase">
              <div className="phase-header">
                <div className="phase-num">4</div>
                <div><div className="phase-title">Phase 4 — MLOps & Deployment</div><div className="phase-sub">Career goal: close this gap by Q3</div></div>
              </div>
              <div className="module-list">
                <div className="module-item" style={{ opacity: 0.55 }}>
                  <div className="module-check"></div>
                  <div className="module-info">
                    <div className="module-name">FastAPI + Docker: Ship your first ML model</div>
                    <div className="module-meta"><span>⏱ 60 min</span></div>
                  </div>
                  <div className="module-action" style={{ color: 'var(--muted)' }}>🔒</div>
                </div>
              </div>
            </div>
          </div>

          {/* Roadmap right */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card">
              <div className="meta-title">Track Progress</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}><span>Foundations</span><span style={{ color: 'var(--teal)', fontWeight: 600 }}>100%</span></div>
                  <div style={{ height: '6px', background: 'var(--stone)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ height: '100%', width: '100%', background: 'var(--teal)', borderRadius: '3px' }}></div></div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}><span>Neural Networks</span><span style={{ color: 'var(--amber)', fontWeight: 600 }}>41%</span></div>
                  <div style={{ height: '6px', background: 'var(--stone)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ height: '100%', width: '41%', background: 'var(--amber)', borderRadius: '3px' }}></div></div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}><span>Transformers</span><span style={{ color: 'var(--muted)', fontWeight: 600 }}>18%</span></div>
                  <div style={{ height: '6px', background: 'var(--stone)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ height: '100%', width: '18%', background: 'var(--border)', borderRadius: '3px' }}></div></div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}><span>MLOps</span><span style={{ color: 'var(--muted)', fontWeight: 600 }}>22%</span></div>
                  <div style={{ height: '6px', background: 'var(--stone)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ height: '100%', width: '22%', background: 'var(--border)', borderRadius: '3px' }}></div></div>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '8px' }}>Bottleneck detected</div>
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>Statistics gap slowing you</div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)', lineHeight: 1.6, marginBottom: '12px' }}>Your 54% stats score is a prerequisite bottleneck for advanced Neural Networks modules.</div>
              <button className="btn-outline" style={{ fontSize: '12px', padding: '7px 14px' }}>Close this gap →</button>
            </div>

            <div className="card">
              <div className="meta-title">Goal Timeline</div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)', lineHeight: 1.7 }}>
                At your current pace of <strong>4.2h/week</strong>, you'll complete the ML Engineer track in <strong>~11 weeks</strong> — on track for your Q3 goal. 🎯
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
