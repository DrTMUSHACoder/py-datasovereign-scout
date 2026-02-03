import React, { useState, useEffect } from 'react';
import { Shield, Search, FileText, AlertTriangle, Terminal as TerminalIcon, Github, Download } from 'lucide-react';

function App() {
  const [terminalLines, setTerminalLines] = useState([]);

  const demoLines = [
    { text: '$ ds-scout scan --manifest manifest.yaml --path ./data', type: 'command' },
    { text: 'Scouting for Ghost Data...', type: 'info' },
    { text: 'Manifest: manifest.yaml', type: 'info' },
    { text: 'Scan Path: ./data', type: 'info' },
    { text: '', type: 'info' },
    { text: '---------------------------------------------------', type: 'info' },
    { text: 'CRITICAL: Found 1 orphaned datasets!', type: 'error' },
    { text: '---------------------------------------------------', type: 'info' },
    { text: 'Path: ./data/forgotten_backup_2023.csv', type: 'error' },
    { text: '', type: 'info' },
    { text: 'Total Scanned Files: 12', type: 'info' }
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < demoLines.length) {
        setTerminalLines(prev => [...prev, demoLines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <nav className="container" style={{ padding: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield size={32} color="#38bdf8" />
          <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>DS-Scout</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Docs</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>GitHub</a>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <h1>Stop the Leaks of <br /><span style={{ color: 'var(--accent-color)' }}>"Ghost Data"</span></h1>
          <p>
            Automatically detect orphaned, sensitive, or unconsented datasets in your infrastructure before they become a privacy liability.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#install" className="cta-button">Get Started</a>
            <code style={{ background: '#1e293b', padding: '1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
              pip install datasovereign-scout
            </code>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginTop: '-6rem' }}>
        <div className="terminal-window">
          <div className="terminal-header">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: var(--text-secondary) }}>bash</span>
        </div>
        <div className="terminal-body">
          {terminalLines.map((line, idx) => (
            <div key={idx} style={{ marginBottom: '0.25rem' }}>
              <span className={line.type === 'command' ? 'command' : line.type === 'error' ? 'output-error' : ''}>
                {line.text}
              </span>
            </div>
          ))}
        </div>
    </div>
      </section >

      <section className="container features">
        <div className="feature-card">
          <Search size={40} color="#38bdf8" style={{ marginBottom: '1rem' }} />
          <h3>Filesystem Scanning</h3>
          <p>Deep scan your local or networked storage for CSV, JSON, SQL dumps, and more.</p>
        </div>
        <div className="feature-card">
          <FileText size={40} color="#38bdf8" style={{ marginBottom: '1rem' }} />
          <h3>Manifest Comparison</h3>
          <p>Define your "Source of Truth" in a simple YAML manifest. Anything else is Ghost Data.</p>
        </div>
        <div className="feature-card">
          <AlertTriangle size={40} color="#38bdf8" style={{ marginBottom: '1rem' }} />
          <h3>Compliance Drift</h3>
          <p>Track how your data landscape changes over time and stay compliant with GDPR & CCPA.</p>
        </div>
      </section>

      <footer style={{ background: '#0f172a', padding: '4rem 0', marginTop: '4rem', textAlign: 'center' }}>
        <div className="container" id="install">
          <h2>Ready to secure your data?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Join the open-source movement for transparent data sovereignty.</p>
          <pre style={{ background: '#1e293b', padding: '2rem', borderRadius: '1rem', textAlign: 'left', display: 'inline-block' }}>
            <code>
              {`# Install the package\npip install datasovereign-scout\n\n# Create a manifest.yaml\nassets:\n  - public_profiles.csv\n\n# Run the scout\nds-scout scan --manifest manifest.yaml --path ./`}
            </code>
          </pre>
        </div>
        <p style={{ marginTop: '4rem', fontSize: '0.8rem', color: '#475569' }}>© 2026 DataSovereign-Scout Project. Built for Privacy First.</p>
      </footer>
    </div >
  );
}

export default App;
