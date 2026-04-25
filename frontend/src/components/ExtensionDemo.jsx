import './ExtensionDemo.css'

export default function ExtensionDemo() {
  return (
    <section className="demo section" id="demo">
      <div className="container">
        <div className="demo-header">
          <span className="section-label">See It In Action</span>
          <h2 className="section-title">Built right into ChatGPT.</h2>
          <p className="section-subtitle">
            Prompter lives beside the prompt bar — one click to transform any rough idea.
          </p>
        </div>

        <div className="demo-browser">
          <div className="demo-browser-bar">
            <div className="demo-dots">
              <span className="demo-dot demo-dot-red" />
              <span className="demo-dot demo-dot-yellow" />
              <span className="demo-dot demo-dot-green" />
            </div>
            <div className="demo-url">
              <span className="demo-url-lock">🔒</span>
              chatgpt.com
            </div>
            <div className="demo-dots" style={{ visibility: 'hidden' }}>
              <span className="demo-dot" />
            </div>
          </div>

          <div className="demo-content">
            {/* Mock ChatGPT interface */}
            <div className="demo-chat">
              <div className="demo-message demo-message-ai">
                <div className="demo-avatar">🤖</div>
                <div className="demo-bubble">
                  <p>How can I help you today?</p>
                </div>
              </div>
            </div>

            <div className="demo-prompt-area">
              {/* Prompter toolbar */}
              <div className="demo-prompter-bar">
                <span className="demo-type-pill">🏗 Build App</span>
                <span className="demo-improve-btn">✨ Improve Prompt</span>
                <span className="demo-gear">⚙</span>
              </div>

              <div className="demo-input-box">
                <span className="demo-input-text">build me a saas dashboard</span>
                <span className="demo-input-cursor" />
              </div>
            </div>

            {/* Preview panel mock */}
            <div className="demo-preview">
              <div className="demo-preview-header">
                <span>✨ Improved Prompt</span>
                <span className="demo-score">
                  Prompt Quality: <strong>3/10</strong>
                </span>
              </div>
              <div className="demo-preview-body">
                <div className="demo-preview-section">
                  <span className="demo-preview-label">Original</span>
                  <div className="demo-preview-text demo-original">
                    build me a saas dashboard
                  </div>
                </div>
                <div className="demo-preview-section">
                  <span className="demo-preview-label demo-label-improved">Improved</span>
                  <div className="demo-preview-text demo-improved">
                    Build a SaaS dashboard application using React with user authentication, 
                    role-based access control, analytics views, responsive UI, error handling, 
                    and deployment considerations. Include functional requirements, edge cases 
                    and scalable architecture guidance.
                  </div>
                </div>
              </div>
              <div className="demo-preview-actions">
                <span className="demo-action-primary">✓ Use This Prompt</span>
                <span className="demo-action-secondary">🔄 Improve Again</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
