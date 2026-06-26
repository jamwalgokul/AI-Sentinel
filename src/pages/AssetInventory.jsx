import React, { useState } from 'react';
import { Server, AlertTriangle, Shield, Search, Eye, Clock, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import ThreatBadge from '../components/ThreatBadge';

const ASSETS = [
  { id: 'A001', name: 'GPT-4o Support Agent', type: 'LLM Agent', provider: 'OpenAI', model: 'gpt-4o', risk: 'High', status: 'Active', findings: 12, permissions: ['read_customer_data', 'send_email', 'create_ticket'], dataAccess: 'Customer PII, Order History' },
  { id: 'A002', name: 'Internal RAG Assistant', type: 'RAG Pipeline', provider: 'Azure OpenAI', model: 'gpt-4-turbo', risk: 'Medium', status: 'Active', findings: 8, permissions: ['read_docs', 'search_index'], dataAccess: 'Internal Documents' },
  { id: 'A003', name: 'Financial Advisor Bot', type: 'LLM Agent', provider: 'Anthropic', model: 'claude-3.5-sonnet', risk: 'Critical', status: 'Active', findings: 15, permissions: ['read_financial_data', 'generate_report'], dataAccess: 'Financial Records, PII' },
  { id: 'A004', name: 'Code Review Agent', type: 'Autonomous Agent', provider: 'OpenAI', model: 'gpt-4o', risk: 'Medium', status: 'Active', findings: 5, permissions: ['read_repo', 'create_pr_comment'], dataAccess: 'Source Code' },
  { id: 'A005', name: 'DevOps AI Agent', type: 'Autonomous Agent', provider: 'Anthropic', model: 'claude-3.5-sonnet', risk: 'Critical', status: 'Active', findings: 18, permissions: ['read_write_db', 'deploy', 'restart_service', 'modify_config'], dataAccess: 'Production Infrastructure' },
  { id: 'A006', name: 'Product Search RAG', type: 'RAG Pipeline', provider: 'Self-hosted', model: 'Llama 3.1-70B', risk: 'Low', status: 'Active', findings: 3, permissions: ['read_catalog'], dataAccess: 'Product Catalog' },
  { id: 'A007', name: 'HR Onboarding Bot', type: 'LLM Agent', provider: 'OpenAI', model: 'gpt-4o-mini', risk: 'High', status: 'Active', findings: 9, permissions: ['read_employee_data', 'send_email'], dataAccess: 'Employee PII' },
  { id: 'A008', name: 'Legal Document Analyzer', type: 'LLM Agent', provider: 'Anthropic', model: 'claude-3-opus', risk: 'High', status: 'Paused', findings: 11, permissions: ['read_legal_docs'], dataAccess: 'Legal Contracts' },
  { id: 'A009', name: 'Marketing Content Gen', type: 'LLM Model', provider: 'OpenAI', model: 'gpt-4o', risk: 'Low', status: 'Active', findings: 2, permissions: ['generate_content'], dataAccess: 'Brand Guidelines' },
  { id: 'A010', name: 'Threat Intel Summarizer', type: 'RAG Pipeline', provider: 'Self-hosted', model: 'Mistral-7B', risk: 'Medium', status: 'Active', findings: 6, permissions: ['read_feeds'], dataAccess: 'Threat Feeds' },
  { id: 'A011', name: 'Shadow AI - Unauth ChatGPT', type: 'Shadow AI', provider: 'Unknown', model: 'Unknown', risk: 'Critical', status: 'Unauthorized', findings: 0, permissions: ['unknown'], dataAccess: 'Unknown — Potential Leak' },
  { id: 'A012', name: 'Research Assistant', type: 'RAG Pipeline', provider: 'OpenAI', model: 'gpt-4-turbo', risk: 'High', status: 'Active', findings: 10, permissions: ['web_search', 'read_papers'], dataAccess: 'Public Research' },
];

const riskOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };

export default function AssetInventory() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = ASSETS.filter(a => {
    const matchFilter = filter === 'all' || a.type.toLowerCase().includes(filter) || a.risk.toLowerCase() === filter || a.status.toLowerCase() === filter;
    const matchSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.provider.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFilter && matchSearch;
  }).sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk]);

  const stats = {
    total: ASSETS.length,
    critical: ASSETS.filter(a => a.risk === 'Critical').length,
    active: ASSETS.filter(a => a.status === 'Active').length,
    shadow: ASSETS.filter(a => a.type === 'Shadow AI').length,
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🖥️ AI Asset Inventory</h1>
        <p>Complete catalog of all AI assets, models, agents, and RAG pipelines in your organization.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card"><div className="stat-card"><div className="stat-icon cyan"><Server size={22} /></div><div><div className="stat-value">{stats.total}</div><div className="stat-label">Total Assets</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon red"><AlertTriangle size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-critical)' }}>{stats.critical}</div><div className="stat-label">Critical Risk</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon green"><Shield size={22} /></div><div><div className="stat-value">{stats.active}</div><div className="stat-label">Active</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon orange"><Eye size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-high)' }}>{stats.shadow}</div><div className="stat-label">Shadow AI Detected</div></div></div></div>
      </div>

      <div className="card mb-6">
        <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search assets..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          {['all', 'critical', 'high', 'agent', 'rag', 'unauthorized'].map(f => (
            <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>{f === 'rag' ? 'RAG Pipeline' : f}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }} className="stagger-children">
        {filtered.map(asset => (
          <div key={asset.id} className="card" style={{ cursor: 'pointer', padding: 'var(--space-4) var(--space-5)' }} onClick={() => setExpanded(expanded === asset.id ? null : asset.id)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 'var(--text-lg)',
                  background: asset.type === 'Shadow AI' ? 'var(--status-critical-bg)' : asset.type.includes('Agent') ? 'var(--accent-cyan-dim)' : asset.type.includes('RAG') ? 'rgba(139,92,246,0.12)' : 'rgba(59,130,246,0.12)',
                }}>
                  {asset.type === 'Shadow AI' ? '⚠️' : asset.type.includes('Agent') ? '🤖' : asset.type.includes('RAG') ? '📚' : '🧠'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{asset.name}</span>
                    {asset.status === 'Unauthorized' && <span className="badge badge-critical" style={{ animation: 'blink 1.5s ease infinite' }}>⚠ SHADOW AI</span>}
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: '2px', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                    <span>{asset.type}</span>
                    <span>{asset.provider}</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{asset.model}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: asset.findings > 10 ? 'var(--status-critical)' : asset.findings > 5 ? 'var(--status-high)' : 'var(--status-low)' }}>{asset.findings}</div>
                  <div className="text-xs text-muted">Findings</div>
                </div>
                <ThreatBadge severity={asset.risk}>{asset.risk} Risk</ThreatBadge>
                {expanded === asset.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {expanded === asset.id && (
              <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-secondary)' }} className="animate-fade-in">
                <div className="grid grid-3" style={{ gap: 'var(--space-4)' }}>
                  <div>
                    <div className="finding-section-label">🔑 Permissions</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)' }}>
                      {asset.permissions.map(p => (
                        <span key={p} style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)', color: p.includes('write') || p.includes('delete') || p.includes('deploy') ? 'var(--status-critical)' : 'var(--text-secondary)' }}>{p}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="finding-section-label">📊 Data Access</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{asset.dataAccess}</div>
                  </div>
                  <div>
                    <div className="finding-section-label">📋 Status</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: asset.status === 'Active' ? 'var(--status-low)' : asset.status === 'Paused' ? 'var(--status-medium)' : 'var(--status-critical)' }} />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{asset.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
