import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function AgenticConsole() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState(null)
  const [activePromptId, setActivePromptId] = useState(null)

  const quickPrompts = [
    {
      id: 'pqc',
      label: '01 // PQC RESEARCH',
      question: 'What is Hari\'s Post-Quantum Cryptography research?',
      answer: 'Hari specializes in NIST-standardized Post-Quantum Cryptography (PQC), specifically ML-DSA-65 (digital signatures) and ML-KEM-768 (key encapsulation). His flagship research protects threat detection data against future quantum decryption.',
      actionText: 'Inspect PQC Projects →',
      actionHref: '/projects'
    },
    {
      id: 'ransomware',
      label: '02 // RF-LSTM KILL CHAIN',
      question: 'How does the Ransomware Kill Chain detector work?',
      answer: 'Uses a hybrid Random Forest - LSTM deep learning model paired with SHAP and LIME for transparent explainability (XAI). Achieves 99.4% detection accuracy across multi-stage malware execution phases.',
      actionText: 'View Ransomware Schematics →',
      actionHref: '/projects'
    },
    {
      id: 'academic',
      label: '03 // ACADEMIC METRICS',
      question: 'What are Hari\'s academic & college credentials?',
      answer: 'Final-year B.Tech in AI & ML at IFET College of Engineering (2023-2027) with a CGPA of 8.25. Finalist in Google Solution Challenge, Kaggle Gemma, ISRO BAH, and MSME Hackathons.',
      actionText: 'View Education Milestones →',
      actionHref: '/education'
    },
    {
      id: 'contact',
      label: '04 // INITIATE CHANNEL',
      question: 'How can I contact or collaborate with Hari?',
      answer: 'Reach out via direct encrypted channel or connect on LinkedIn (@hari-saravanan-m-) & GitHub (@harisaravananm). Direct email: mharisaravanan@gmail.com.',
      actionText: 'Open Secure Channel →',
      actionHref: '/contact'
    }
  ]

  const handlePromptClick = (prompt) => {
    setActivePromptId(prompt.id)
    setQuery(prompt.question)
    setResponse(prompt)
  }

  const handleCustomSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return

    const match = quickPrompts.find(
      (p) =>
        p.question.toLowerCase().includes(query.toLowerCase()) ||
        p.answer.toLowerCase().includes(query.toLowerCase()) ||
        query.toLowerCase().includes('pqc') ||
        query.toLowerCase().includes('ml') ||
        query.toLowerCase().includes('contact')
    )

    if (match) {
      setResponse(match)
    } else {
      setResponse({
        id: 'custom',
        question: query,
        answer: `Query received: "${query}". Hari Saravanan M is a final-year B.Tech AI & ML researcher focused on PQC (ML-DSA-65 / ML-KEM-768), Ransomware detection, and Full-Stack Engineering.`,
        actionText: 'Explore System Capabilities →',
        actionHref: '/skills'
      })
    }
  }

  return (
    <div className="agentic-console-card blueprint-card glass">
      <div className="bp-grid" />
      <div className="bp-scan" />
      <div className="bp-border" />

      {/* Wireframe corners */}
      <div className="bp-wireframe-corner bp-tl" />
      <div className="bp-wireframe-corner bp-tr" />
      <div className="bp-wireframe-corner bp-bl" />
      <div className="bp-wireframe-corner bp-br" />

      {/* Header Bar */}
      <div className="agentic-header">
        <div className="agentic-title">
          <span className="agentic-dot" />
          <span className="agentic-name">MISSION_CONTROL // AGENTIC PROMPT BAR</span>
        </div>
        <span className="agentic-badge">MODE: CONVERSATIONAL UI</span>
      </div>

      {/* Quick Prompts Row */}
      <div className="agentic-prompts-grid">
        {quickPrompts.map((p) => (
          <button
            key={p.id}
            className={`agentic-prompt-btn ${activePromptId === p.id ? 'active' : ''}`}
            onClick={() => handlePromptClick(p)}
          >
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleCustomSubmit} className="agentic-form">
        <div className="agentic-input-wrap">
          <span className="agentic-prompt-symbol">&gt;</span>
          <input
            type="text"
            className="agentic-input"
            placeholder="Type query (e.g. 'tell me about PQC research' or click prompt above)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="agentic-submit-btn">
            [ EXECUTE ]
          </button>
        </div>
      </form>

      {/* Response Panel */}
      {response && (
        <div className="agentic-response-panel glass">
          <div className="agentic-res-top">
            <span className="res-tag">// SYSTEM_RESPONSE</span>
            <span className="res-status">STATUS: RESOLVED</span>
          </div>
          <p className="res-text">{response.answer}</p>
          <Link to={response.actionHref} className="res-action-btn">
            {response.actionText}
          </Link>
        </div>
      )}
    </div>
  )
}
