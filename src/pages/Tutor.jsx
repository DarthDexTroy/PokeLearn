import { useState, useRef, useEffect } from 'react';

const tutorReplies = [
  "Yes! Here's a concrete example. Say x=2, weight w=3, so z = w·x = 6. Loss L = (z−4)² = 4. Backprop: dL/dz = 2·(6−4) = 4. dz/dw = x = 2. So dL/dw = 4 × 2 = 8. We multiply because each layer only knows its local sensitivity — and these local sensitivities compound through the chain. Does that click?",
  "Exactly right! This is the core insight. Now here's why this matters practically: in very deep networks (say, 50 layers), if each layer's gradient is slightly less than 1 — say 0.9 — then multiplying 50 of them gives 0.9⁵⁰ ≈ 0.005. The gradient nearly vanishes before it reaches early layers. This is the vanishing gradient problem. Solutions: skip connections (ResNet), better initializations, or architectures like Transformers that avoid deep sequential chains. Want to explore any of these?",
  "Great question! Attention is essentially a smart lookup. Imagine you're reading a sentence and need to understand the word 'it' — you attend to other words to figure out what 'it' refers to. In math: Query (what am I looking for?), Key (what does each word offer?), Value (what information do I actually use?). The dot product Q·K tells you how relevant each Key is to your Query. We scale and softmax it to get weights, then use those weights to blend the Values. The beautiful thing: every token can attend to every other token simultaneously. Want me to show the code?",
  "Based on your Q3 goal as an ML Engineer, here's what I'd prioritize: (1) Finish Neural Networks — you're at 41%, this is your immediate focus. (2) Do one MLOps project early — even a simple FastAPI deployment. (3) Statistics — the 54% gap will slow down advanced modules. (4) Transformers — increasingly expected in ML roles. The good news: your Python skills (88%) mean you can focus purely on concepts, not syntax. You're well-positioned if you stay consistent."
];

export default function Tutor() {
  const [messages, setMessages] = useState([
    { sender: 'A', text: "Hi Isha! Based on your session history, I can see you've re-watched the backpropagation video 3 times. The chain rule application during the backward pass seems to be the sticking point — want me to walk you through it with a concrete numerical example?", type: 'ai' },
    { sender: 'I', text: "Yes — I get the math but don't understand why we multiply the gradients going backward", type: 'user' },
    { sender: 'A', text: "Great question. Think of the network as a chain of functions: f(g(h(x))). The chain rule says: to find how x affects the final output, multiply how x affects h × how h affects g × how g affects f. In backprop, each layer passes its share of the blame backward. The multiplication is how that responsibility compounds through the chain. Want me to show this with real numbers?", type: 'ai' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [replyIdx, setReplyIdx] = useState(0);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (overrideText) => {
    const textToSend = overrideText || inputVal.trim();
    if (!textToSend) return;

    setMessages(prev => [...prev, { sender: 'I', text: textToSend, type: 'user' }]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'A', text: tutorReplies[replyIdx % tutorReplies.length], type: 'ai' }]);
      setReplyIdx(r => r + 1);
      setIsTyping(false);
    }, 1600);
  };

  return (
    <div className="page active" id="page-tutor">
      <div style={{ padding: '32px', height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '20px' }}>
          <div className="section-title">AI Tutor</div>
          <div className="section-sub">Knows your full learning history · Adapts to your level</div>
        </div>

        <div className="tutor-layout" style={{ flex: 1, minHeight: 0 }}>
          <div className="chat-wrap">
            <div className="chat-top">
              <div className="chat-avatar-ai">A</div>
              <div>
                <div className="chat-name">Learning Assistant</div>
                <div className="chat-desc">Context-aware · Neural Networks focus</div>
              </div>
              <div className="chat-online"><div className="online-dot"></div> Ready</div>
            </div>

            <div className="messages" id="chatMessages">
              {messages.map((msg, i) => (
                <div key={i} className={`msg-row ${msg.type}`}>
                  <div className={`msg-av ${msg.type}-av`}>{msg.sender}</div>
                  <div className={`bubble ${msg.type}`}>{msg.text}</div>
                </div>
              ))}
              
              {isTyping && (
                <div className="msg-row">
                  <div className="msg-av ai-av">A</div>
                  <div className="bubble ai" style={{ padding: '13px 16px' }}>
                    <div className="typing-indicator">
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-bottom">
              <input 
                className="chat-input-field" 
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Ask anything about your current topic…" 
                onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
                disabled={isTyping}
              />
              <button 
                className="chat-send-btn" 
                onClick={() => handleSend()}
                disabled={isTyping}
              >
                Send
              </button>
            </div>
          </div>

          <div className="tutor-sidebar">
            <div className="tutor-side-card">
              <div className="tutor-side-title">Quick questions</div>
              <button className="quick-q" onClick={() => handleSend('Show me backprop with real numbers')}>Show me backprop with real numbers</button>
              <button className="quick-q" onClick={() => handleSend('Why do vanishing gradients happen?')}>Why do vanishing gradients happen?</button>
              <button className="quick-q" onClick={() => handleSend('Explain attention in simple terms')}>Explain attention in simple terms</button>
              <button className="quick-q" onClick={() => handleSend('What should I learn next for my goal?')}>What should I learn next for my goal?</button>
            </div>

            <div className="tutor-side-card">
              <div className="tutor-side-title">Session context</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '12px', color: 'var(--ink2)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--teal)' }}>◉</span> Current topic: Neural Networks
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ink2)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--teal)' }}>◉</span> Your level: Intermediate (Level 2)
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ink2)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--amber)' }}>◉</span> Known gap: Gradient flow
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ink2)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--muted)' }}>◉</span> Goal: ML Engineer, Q3
                </div>
              </div>
            </div>

            <div className="tutor-side-card" style={{ background: 'var(--stone)', borderColor: 'transparent' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px', fontWeight: 500 }}>Today's focus</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', lineHeight: '1.4' }}>Backpropagation → gradient flow intuition</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
