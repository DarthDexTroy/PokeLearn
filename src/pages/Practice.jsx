import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Practice() {
  const navigate = useNavigate();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);

  const scenarios = [
    {
      topic: "⚡ Neural Networks · Level 2",
      q: "You're training a 3-layer neural network and notice the loss stops decreasing after epoch 5 — but training accuracy keeps climbing. Validation accuracy plateaus at 62%. What is most likely happening?",
      context: "Assume standard architecture with ReLU activations, Adam optimizer, lr=0.001, batch size 32. The training set has 10,000 examples.",
      opts: [
        { text: "The learning rate is too high, causing the optimizer to overshoot the minimum and oscillate.", correct: false },
        { text: "The model is overfitting — it has memorized training data and fails to generalize. Regularization or dropout is needed.", correct: true },
        { text: "The batch size is too small, causing noisy gradient estimates that prevent convergence.", correct: false },
        { text: "The activation function is wrong — ReLU should be replaced with Sigmoid for this architecture.", correct: false }
      ],
      feedbackTitle: "✓ Correct — Great reasoning.",
      feedbackBody: (
        <>
          The classic overfitting signature: training accuracy climbing while validation plateaus. The model is memorizing rather than learning patterns. Next steps: (1) add L2 regularization or dropout, (2) try early stopping, (3) consider more training data. This connects directly to your upcoming <em>Regularization</em> module. Want me to generate another scenario on the same topic?
        </>
      )
    },
    {
      topic: "⚡ Neural Networks · Level 2",
      q: "You initialize a deep neural network and observe that after 20 epochs, all neurons in the hidden layers are outputting exactly 0. What is the most likely cause?",
      context: "Architecture: 5-layer MLP with ReLU activations, weight initialization: all zeros, standard SGD optimizer.",
      opts: [
        { text: "The learning rate is too low, preventing any real updates.", correct: false },
        { text: "Zero initialization causes symmetric gradients, so weights are never uniquely updated and ReLU kills negative or zero signals.", correct: true },
        { text: "Adam optimizer is required for networks with more than 3 layers.", correct: false },
        { text: "You need more training data to kickstart the gradients.", correct: false }
      ],
      feedbackTitle: "✓ Correct — Dead Neurons.",
      feedbackBody: "Zero initialization means all neurons compute the exact same gradient during backprop. Thus, they all update symmetrically. Furthermore, if weights stay around zero, ReLU's flat region for x <= 0 means gradients become completely zero, 'killing' the network."
    }
  ];

  const currentScenario = scenarios[scenarioIdx];

  const handlePick = (idx) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOpt(idx);
  };

  const handleNext = () => {
    setAnswered(false);
    setSelectedOpt(null);
    setScenarioIdx((prev) => (prev + 1) % scenarios.length);
  };

  return (
    <div className="page active" id="page-practice">
      <div style={{ padding: '32px' }}>
        <div style={{ marginBottom: '28px' }}>
          <div className="section-title">Practice Scenarios</div>
          <div className="section-sub">Calibrated to your level · Based on your current focus areas</div>
        </div>

        <div className="practice-layout">
          <div>
            <div className="card">
              <div className="scenario-header" style={{ opacity: 1, transition: 'opacity 0.3s' }}>
                <div className="scenario-topic">{currentScenario.topic}</div>
                <div className="scenario-q">{currentScenario.q}</div>
                <div className="scenario-context">{currentScenario.context}</div>
              </div>

              <div className="options-list">
                {currentScenario.opts.map((opt, i) => {
                  const isSelected = selectedOpt === i;
                  let optClass = "opt";
                  if (answered) {
                    if (opt.correct) optClass += " correct-a";
                    else if (isSelected) optClass += " wrong-a";
                  }

                  const letter = String.fromCharCode(65 + i);
                  let displayLetter = letter;
                  if (answered && opt.correct) displayLetter = '✓';
                  if (answered && !opt.correct && isSelected) displayLetter = '✗';

                  return (
                    <div 
                      key={i} 
                      className={optClass} 
                      onClick={() => handlePick(i)}
                      style={{ pointerEvents: answered ? 'none' : 'auto' }}
                    >
                      <div className="opt-letter">{displayLetter}</div>
                      <span>{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              {answered && (
                <div className="feedback-box show">
                  <div className="fb-title">{selectedOpt !== null && currentScenario.opts[selectedOpt].correct ? currentScenario.feedbackTitle : '✗ Incorrect'}</div>
                  {selectedOpt !== null && currentScenario.opts[selectedOpt].correct ? currentScenario.feedbackBody : 'Review the concepts and try again!'}
                </div>
              )}

              <div className="scenario-nav">
                <button className="btn-outline" onClick={handleNext}>Next scenario →</button>
                <button className="btn-outline" style={{ color: 'var(--teal)', borderColor: 'var(--teal)' }} onClick={() => navigate('/tutor')}>Discuss with AI Tutor</button>
              </div>
            </div>
          </div>

          <div className="practice-meta">
            <div className="meta-card">
              <div className="meta-title">Why this scenario?</div>
              <div className="signal-list">
                <div className="signal-row">
                  <div className="signal-em">⏸</div>
                  <div className="signal-desc">You re-watched backpropagation 3× <span className="signal-time">2 days ago</span></div>
                </div>
                <div className="signal-row">
                  <div className="signal-em">💬</div>
                  <div className="signal-desc">6 forum questions on Neural Net training <span className="signal-time">1 week ago</span></div>
                </div>
                <div className="signal-row">
                  <div className="signal-em">📊</div>
                  <div className="signal-desc">Neural Networks mastery: 41% — active gap <span className="signal-time">Current</span></div>
                </div>
              </div>
            </div>

            <div className="meta-card">
              <div className="meta-title">Session Progress</div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                <div style={{ flex: 1, height: '6px', background: 'var(--teal)', borderRadius: '3px' }}></div>
                <div style={{ flex: 1, height: '6px', background: 'var(--teal)', borderRadius: '3px' }}></div>
                <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '3px' }}></div>
                <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '3px' }}></div>
                <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '3px' }}></div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Question {scenarioIdx + 2} of 5 · Est. 12 min remaining</div>
            </div>

            <div className="meta-card" style={{ background: 'var(--teal-light)', borderColor: 'rgba(13,115,119,0.2)' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--teal)', marginBottom: '6px' }}>Difficulty adapting</div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)', lineHeight: 1.5 }}>You skipped the last bias-variance question (too easy). I've calibrated this session to Level 2.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
