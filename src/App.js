import React, { useState } from 'react';
import './App.css';

function App() {
  // Navigation & Theme States
  const [activeTab, setActiveTab] = useState('upload');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // File Upload State
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractionResult, setExtractionResult] = useState(null);

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Hello! Ask me anything about your processed documents.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // --- HANDLERS ---
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setExtractionResult(null);
    }
  };

  const handleRunAI = () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    
    // Simulated processing window
    setTimeout(() => {
      setIsProcessing(false);
      setExtractionResult({
        docType: "Invoice",
        metadata: { "Vendor": "IT Gate Group", "Total Amount": "1500€", "Date": "2026-06-08" },
        rawText: "RAW OCR TEXT CORPUS: INVOICE #98723... Vendor: IT Gate Group... Total due: 1500€... Date of issue: 2026-06-08... Terms: Net 30."
      });
    }, 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', content: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = { 
        id: Date.now() + 1, 
        role: 'assistant', 
        content: `Based on your documents, here is the simulated response to your question: "${userMsg.content}".`,
        source: "Document_1.pdf - Page 2, Paragraph 4"
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* TRANSPARENT MODAL POPUP FOR LOADING */}
      {isProcessing && (
        <div className="loading-overlay">
          <div className="loading-popup">
            <div className="spinning-circle"></div>
            <p>Processing Your Document...</p>
            <small>Running OCR & Smart Classification</small>
          </div>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>🤖 DocAI Agent</h2>
        </div>
        <nav className="sidebar-menu">
          <button 
            className={`menu-item ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            📄 Upload & Extract
          </button>
          <button 
            className={`menu-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            💬 RAG Chatbot
          </button>
          <button 
            className={`menu-item ${activeTab === 'status' ? 'active' : ''}`}
            onClick={() => setActiveTab('status')}
          >
            ⚙️ System Status
          </button>
        </nav>

        {/* DARK MODE SWITCH */}
        <div className="theme-switch-container">
          <span className="theme-label">{isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isDarkMode} 
              onChange={() => setIsDarkMode(!isDarkMode)} 
            />
            <span className="slider round"></span>
          </label>
        </div>
      </aside>

      {/* MAIN VIEW CONTROLLER */}
      <main className="main-content">
        
        {/* TAB 1: UPLOAD & EXTRACT */}
        {activeTab === 'upload' && (
          <section className="fade-in">
            <h1>Document Upload & Intelligent Extraction</h1>
            <p className="subtitle">Upload files to trigger automatic OCR, classification, and vector indexing.</p>
            
            <div className="upload-card">
              <input type="file" accept=".pdf,.png,.jpg,.jpeg" id="file-picker" onChange={handleFileChange} hidden />
              <label htmlFor="file-picker" className="dropzone">
                {selectedFile ? `Selected: ${selectedFile.name}` : "Click to choose a file (PDF, PNG, JPG)"}
              </label>
              
              {selectedFile && (
                <button className="btn-primary" onClick={handleRunAI} disabled={isProcessing}>
                  Run AI Processing
                </button>
              )}
            </div>

            {extractionResult && (
              <div className="dashboard-grid fade-in">
                <div className="panel">
                  <h3>🗂️ Automated Classification</h3>
                  <div className="badge">{extractionResult.docType}</div>
                  
                  <h3 style={{marginTop: '20px'}}>📌 Extracted Metadata</h3>
                  <pre className="json-display">{JSON.stringify(extractionResult.metadata, null, 2)}</pre>
                </div>
                <div className="panel">
                  <h3>🔍 Raw OCR Text Corpus</h3>
                  <textarea readOnly value={extractionResult.rawText} className="text-corpus-box" />
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: RAG CHATBOT */}
        {activeTab === 'chat' && (
          <section className="chat-section fade-in">
            <h1>Talk to Your Knowledge Base</h1>
            <p className="subtitle">Context-aware RAG searching via LangChain.</p>
            
            <div className="chat-window">
              <div className="chat-messages">
                {messages.map(msg => (
                  <div key={msg.id} className={`message-row ${msg.role}`}>
                    <div className="avatar">{msg.role === 'user' ? '👤' : '🤖'}</div>
                    <div className="message-bubble">
                      <p>{msg.content}</p>
                      {msg.source && (
                        <details className="source-details">
                          <summary>View Source Chunk</summary>
                          <small>{msg.source}</small>
                        </details>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && <div className="typing-indicator">AI Agent is thinking...</div>}
              </div>
              
              <form onSubmit={handleSendMessage} className="chat-input-bar">
                <input 
                  type="text" 
                  placeholder="Ask a question about your documents..." 
                  value={chatInput} 
                  onChange={(e) => setChatInput(e.target.value)} 
                />
                <button type="submit" className="btn-send">Send</button>
              </form>
            </div>
          </section>
        )}

        {/* TAB 3: SYSTEM STATUS */}
        {activeTab === 'status' && (
          <section className="fade-in">
            <h1>System Monitoring</h1>
            <p className="subtitle">Backend pipeline connections status.</p>
            <div className="status-container">
              <div className="status-row success">🟢 FastAPI Gateway: <strong>CONNECTED</strong></div>
              <div className="status-row success">🟢 PostgreSQL pgvector Instance: <strong>CONNECTED</strong></div>
              <div className="status-row info">🔵 Docker Environment Containerized: <strong>READY</strong></div>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;