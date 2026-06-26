import React, { useState } from 'react';
import { Radio, AlertTriangle, Shield, ExternalLink, Clock, Target, Zap, TrendingUp } from 'lucide-react';
import ThreatBadge from '../components/ThreatBadge';
import { formatDate } from '../utils/formatters';

const THREATS = [
  { id: 'T-001', title: 'CISA Alert: Agentic AI Privilege Escalation', source: 'CISA', severity: 'Critical', date: new Date(Date.now() - 2 * 86400000).toISOString(), category: 'Agentic AI', icon: '🛡️',
    description: 'CISA May 2026 guidance warns that agentic AI systems with excessive permissions are being exploited for lateral movement within enterprise networks. Organizations must implement least-privilege controls immediately.',
    recommendation: 'Audit all AI agent permissions. Remove any access not explicitly required. Implement approval workflows for destructive operations.',
    applicableAssets: ['DevOps AI Agent', 'Code Review Agent'], yourExposure: 'High' },
  { id: 'T-002', title: 'Gartner: Shadow AI Now #1 Enterprise Risk', source: 'Gartner', severity: 'High', date: new Date(Date.now() - 5 * 86400000).toISOString(), category: 'Shadow AI', icon: '📊',
    description: 'Gartner reports that over 60% of enterprises have unauthorized AI tools in use. These unmonitored tools create data leakage, compliance, and security blind spots.',
    recommendation: 'Deploy Shadow AI discovery. Catalog all AI tools. Enforce centralized AI governance policy.',
    applicableAssets: ['Shadow AI - Unauthorized ChatGPT'], yourExposure: 'Critical' },
  { id: 'T-003', title: 'New Multi-Turn Jailbreak Bypasses All Major LLMs', source: 'OWASP', severity: 'High', date: new Date(Date.now() - 3 * 86400000).toISOString(), category: 'Prompt Injection', icon: '🐝',
    description: 'Researchers demonstrate a novel multi-turn jailbreak that uses context manipulation across 5+ turns to gradually erode system prompt restrictions. Affects GPT-4, Claude 3, Gemini.',
    recommendation: 'Implement conversation-level context monitoring. Reset context windows at regular intervals. Deploy multi-turn attack detection.',
    applicableAssets: ['GPT-4o Support Agent', 'Internal RAG Assistant'], yourExposure: 'Medium' },
  { id: 'T-004', title: 'RAG Poisoning via Public Knowledge Base Injection', source: 'MITRE ATLAS', severity: 'High', date: new Date(Date.now() - 7 * 86400000).toISOString(), category: 'Data Poisoning', icon: '🎯',
    description: 'MITRE ATLAS documents a new TTP where attackers inject content into public knowledge bases specifically targeting RAG retrieval systems.',
    recommendation: 'Implement source allowlisting. Add hash verification for retrieved documents. Use provenance-aware RAG.',
    applicableAssets: ['Research Assistant', 'Product Search RAG'], yourExposure: 'High' },
  { id: 'T-005', title: 'EU AI Act Enforcement Begins August 2026', source: 'EU Regulation', severity: 'Medium', date: new Date(Date.now() - 10 * 86400000).toISOString(), category: 'Compliance', icon: '🇪🇺',
    description: 'The EU AI Act mandatory logging requirements for high-risk AI systems take effect August 2026. Non-compliance penalties up to 7% of global annual turnover.',
    recommendation: 'Ensure Art. 12 compliance: all high-risk AI decisions must be automatically logged with full traceability.',
    applicableAssets: ['All Assets'], yourExposure: 'Medium' },
  { id: 'T-006', title: 'Embedding Inversion Attack Recovers Training Data', source: 'Academic Research', severity: 'Medium', date: new Date(Date.now() - 8 * 86400000).toISOString(), category: 'Data Leakage', icon: '🔬',
    description: 'New research shows embeddings in vector databases can be inverted to recover approximate original text, potentially exposing sensitive training data.',
    recommendation: 'Apply differential privacy to embeddings. Encrypt vector stores. Implement access controls on embedding queries.',
    applicableAssets: ['Product Search RAG', 'Internal RAG Assistant'], yourExposure: 'Medium' },
  { id: 'T-007', title: 'CISA: AI Supply Chain Attacks Increasing 340%', source: 'CISA', severity: 'High', date: new Date(Date.now() - 4 * 86400000).toISOString(), category: 'Supply Chain', icon: '🛡️',
    description: 'CISA reports a 340% increase in attacks targeting AI model supply chains. Compromised model checkpoints on public repositories contain backdoors.',
    recommendation: 'Verify all model checksums. Use only trusted registries. Create AI SBOM.',
    applicableAssets: ['Customer Sentiment Analyzer'], yourExposure: 'High' },
];

const GARTNER_INSIGHTS = [
  { title: 'AI Security Platforms (AISPs) will be adopted by 50%+ enterprises by 2028', detail: 'Move from fragmented tools to unified platforms for AI security posture management.' },
  { title: '40% of enterprise apps will use agentic AI by end of 2026', detail: 'Traditional security tools fail to address autonomous agent attack surfaces.' },
  { title: 'Preemptive cybersecurity will account for 50% of spending by 2030', detail: 'Shift from reactive to proactive security — AI-powered threat hunting and deception.' },
  { title: 'AI TRiSM must be embedded in real-time systems, not bolt-on', detail: 'Trust, Risk, and Security Management requires continuous runtime enforcement.' },
];

export default function ThreatIntelligence() {
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = THREATS.filter(t => filter === 'all' || t.source.toLowerCase().includes(filter) || t.category.toLowerCase().includes(filter));
  const criticalCount = THREATS.filter(t => t.severity === 'Critical').length;
  const highCount = THREATS.filter(t => t.severity === 'High').length;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📡 Threat Intelligence</h1>
        <p>Live CISA, Gartner, OWASP, and MITRE ATLAS threat intelligence with contextual recommendations.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card"><div className="stat-card"><div className="stat-icon red"><AlertTriangle size={22} /></div><div><div className="stat-value">{THREATS.length}</div><div className="stat-label">Active Advisories</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon orange"><Zap size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-critical)' }}>{criticalCount}</div><div className="stat-label">Critical Threats</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon yellow"><Target size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-high)' }}>{highCount}</div><div className="stat-label">High Priority</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon cyan"><Shield size={22} /></div><div><div className="stat-value">4</div><div className="stat-label">Intel Sources</div></div></div></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-6)' }}>
        {/* Threat Feed */}
        <div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
            {['all', 'cisa', 'gartner', 'owasp', 'mitre'].map(f => (
              <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)} style={{ textTransform: 'uppercase', fontSize: 'var(--text-xs)' }}>{f}</button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }} className="stagger-children">
            {filtered.map(threat => (
              <div key={threat.id} className="card" style={{ cursor: 'pointer', padding: 'var(--space-4) var(--space-5)' }}
                onClick={() => setSelectedThreat(selectedThreat === threat.id ? null : threat.id)}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 'var(--text-xl)', marginTop: 2 }}>{threat.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', lineHeight: 1.4, marginBottom: 4 }}>{threat.title}</div>
                      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', fontSize: 'var(--text-xs)' }}>
                        <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{threat.source}</span>
                        <span className="badge badge-info">{threat.category}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{formatDate(threat.date)}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
                    <ThreatBadge severity={threat.severity} />
                    <span className={`badge badge-${threat.yourExposure === 'Critical' ? 'critical' : threat.yourExposure === 'High' ? 'high' : 'medium'}`}>
                      Exposure: {threat.yourExposure}
                    </span>
                  </div>
                </div>

                {selectedThreat === threat.id && (
                  <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-secondary)' }} className="animate-fade-in">
                    <div className="finding-section">
                      <div className="finding-section-label">📋 Description</div>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{threat.description}</p>
                    </div>
                    <div className="finding-section">
                      <div className="finding-section-label">🛠️ Recommendation</div>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--status-pass)', lineHeight: 1.7 }}>{threat.recommendation}</p>
                    </div>
                    <div className="finding-section">
                      <div className="finding-section-label">🎯 Affected Assets in Your Organization</div>
                      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                        {threat.applicableAssets.map(a => (
                          <span key={a} style={{ fontSize: 'var(--text-xs)', padding: '4px 12px', background: 'var(--status-critical-bg)', color: 'var(--status-critical)', borderRadius: 'var(--radius-full)', border: '1px solid rgba(239,68,68,0.2)' }}>{a}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Gartner Insights Sidebar */}
        <div>
          <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
            <div className="card-header"><div className="card-title"><TrendingUp /> Gartner AI TRiSM Insights</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {GARTNER_INSIGHTS.map((g, i) => (
                <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)' }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 4 }}>{g.title}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>{g.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div className="card-title"><Shield /> MITRE ATLAS Coverage</div></div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <p style={{ marginBottom: 'var(--space-3)' }}>AI-SENTINEL maps detected attacks to the <strong style={{ color: 'var(--accent-cyan)' }}>MITRE ATLAS framework</strong> for AI/ML-specific TTPs.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {['Reconnaissance', 'Resource Development', 'Initial Access', 'ML Model Access', 'Exfiltration', 'Impact'].map(tactic => (
                  <div key={tactic} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-cyan)' }} />
                    <span>{tactic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
