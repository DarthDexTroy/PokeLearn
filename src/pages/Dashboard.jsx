import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page active" id="page-dashboard">
      <div style={{ padding: '32px' }}>
        <div className="dash-greeting">
          <h1>Good morning, <em>Isha.</em></h1>
          <p>You're 73% through the ML Foundations track. Here's what's next for you.</p>
        </div>

        <div className="dash-stats">
          <div className="stat-card">
            <div className="stat-card-label">Overall Mastery</div>
            <div className="stat-card-val">73<span>%</span></div>
            <div className="stat-card-change">↑ +4% this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Sessions Complete</div>
            <div className="stat-card-val">18</div>
            <div className="stat-card-change">↑ 3 this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Avg. Weekly Hours</div>
            <div className="stat-card-val">4.2<span>h</span></div>
            <div className="stat-card-change">↑ Above goal</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Days to Checkpoint</div>
            <div className="stat-card-val">7</div>
            <div className="stat-card-change">Neural Nets assessment</div>
          </div>
        </div>

        <div className="dash-grid">
          <div className="dash-left">
            {/* Next up */}
            <div className="next-up">
              <div className="next-up-label">Recommended next</div>
              <div className="next-up-title">Backpropagation: Gradient Flow Visualized</div>
              <div className="next-up-desc">You re-watched the intro video 3 times — this interactive module breaks gradient flow into step-by-step visual proofs with code you can run.</div>
              <div className="next-up-meta">
                <span className="next-up-tag">⏱ 35 min</span>
                <span className="next-up-tag">Level 2</span>
                <span className="next-up-tag">Hands-on</span>
              </div>
              <button className="btn-primary" onClick={() => navigate('/practice')}>Continue learning →</button>
            </div>

            {/* Skill profile */}
            <div className="card">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'16px' }}>
                <div className="section-title" style={{ fontSize:'17px', marginBottom:0 }}>Skill Profile</div>
                <Link to="/roadmap" style={{ fontSize:'13px', color:'var(--teal)', cursor:'pointer', fontWeight:500, textDecoration:'none' }}>View roadmap →</Link>
              </div>
              
              <div className="skill-row">
                <div className="skill-name">Python / NumPy</div>
                <div className="skill-track"><div className="skill-fill" style={{ width:'88%' }}></div></div>
                <div className="skill-pct">88%</div>
              </div>
              <div className="skill-row">
                <div className="skill-name">Supervised Learning</div>
                <div className="skill-track"><div className="skill-fill" style={{ width:'72%' }}></div></div>
                <div className="skill-pct">72%</div>
              </div>
              <div className="skill-row">
                <div className="skill-name">Statistics & Probability</div>
                <div className="skill-track"><div className="skill-fill mid" style={{ width:'54%' }}></div></div>
                <div className="skill-pct">54%</div>
              </div>
              <div className="skill-row">
                <div className="skill-name">Neural Networks</div>
                <div className="skill-track"><div className="skill-fill mid" style={{ width:'41%' }}></div></div>
                <div className="skill-pct">41%</div>
              </div>
              <div className="skill-row">
                <div className="skill-name">Transformers / LLMs</div>
                <div className="skill-track"><div className="skill-fill low" style={{ width:'18%' }}></div></div>
                <div className="skill-pct">18%</div>
              </div>
              <div className="skill-row">
                <div className="skill-name">MLOps & Deployment</div>
                <div className="skill-track"><div className="skill-fill low" style={{ width:'22%' }}></div></div>
                <div className="skill-pct">22%</div>
              </div>
            </div>
          </div>

          <div className="dash-right">
            {/* Pretest alert */}
            <div style={{ background:'var(--amber-light)', border:'1px solid #fde68a', borderRadius:'12px', padding:'16px 18px' }}>
              <div style={{ fontSize:'12px', fontWeight:700, color:'var(--amber)', textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:'6px' }}>Pre-test available</div>
              <div style={{ fontSize:'14px', fontWeight:600, marginBottom:'4px' }}>Neural Networks Foundations</div>
              <div style={{ fontSize:'12px', color:'var(--ink2)', marginBottom:'14px', lineHeight:1.5 }}>Skip what you know. Est. 8 min — could unlock 3 advanced modules early.</div>
              <button className="btn-outline" style={{ fontSize:'12px', padding:'7px 14px' }} onClick={() => navigate('/practice')}>Take pre-test →</button>
            </div>

            {/* Activity */}
            <div className="card">
              <div className="section-title" style={{ fontSize:'17px', marginBottom:'4px' }}>Recent Activity</div>
              <div className="section-sub" style={{ marginBottom:'14px' }}>Your learning signals</div>
              
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div>
                  <div className="activity-text">Re-watched backpropagation video 3×</div>
                  <div className="activity-time">2 days ago · suggests confusion on gradient flow</div>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot amber"></div>
                <div>
                  <div className="activity-text">Skipped bias-variance exercise (too easy)</div>
                  <div className="activity-time">4 days ago · adjusting difficulty up</div>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div>
                  <div className="activity-text">6 forum questions on attention mechanisms</div>
                  <div className="activity-time">1 week ago · queued Transformers intro</div>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot rose"></div>
                <div>
                  <div className="activity-text">Completed Supervised Learning module</div>
                  <div className="activity-time">9 days ago · scored 91% on assessment</div>
                </div>
              </div>
            </div>

            {/* Peak time */}
            <div className="card" style={{ background:'var(--stone)', borderColor:'transparent' }}>
              <div style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'4px', fontWeight:500 }}>Your peak focus window</div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:'22px', color:'var(--ink)' }}>Weekdays 8 – 10 AM</div>
              <div style={{ fontSize:'12px', color:'var(--muted)', marginTop:'4px' }}>Next session scheduled: Tomorrow 8:00 AM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
