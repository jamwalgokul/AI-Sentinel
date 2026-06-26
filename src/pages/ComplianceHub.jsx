import React, { useState } from 'react';
import { ClipboardCheck, CheckCircle2, XCircle, AlertCircle, HelpCircle, ChevronDown, ChevronUp, FileDown, Shield } from 'lucide-react';
import ScoreGauge from '../components/ScoreGauge';

const FRAMEWORKS = [
  { id: 'eu-ai-act', name: 'EU AI Act', score: 82, icon: '🇪🇺', desc: 'European Union Artificial Intelligence Act — mandatory by Aug 2026',
    controls: [
      { id: 'Art.12', name: 'Automatic Event Recording', status: 'pass', evidence: 'All AI events logged via SHA-256 hash chain' },
      { id: 'Art.13', name: 'Transparency & Information', status: 'pass', evidence: 'XAI attributions available for all decisions' },
      { id: 'Art.14', name: 'Human Oversight', status: 'partial', evidence: 'HITL configured for 8/14 assets — 6 assets need attention' },
      { id: 'Art.15', name: 'Accuracy & Robustness', status: 'partial', evidence: 'Hallucination rate at 5.4% (target: <3%)' },
      { id: 'Art.9', name: 'Risk Management System', status: 'pass', evidence: 'AI-SENTINEL provides continuous risk assessment' },
      { id: 'Art.10', name: 'Data Governance', status: 'fail', evidence: 'Training data provenance incomplete for 3 models' },
    ]},
  { id: 'nist-rmf', name: 'NIST AI RMF', score: 75, icon: '🏛️', desc: 'National Institute of Standards — AI Risk Management Framework',
    controls: [
      { id: 'GOVERN', name: 'Governance', status: 'pass', evidence: 'AI governance policy documented and enforced' },
      { id: 'MAP', name: 'Map AI Risks', status: 'partial', evidence: 'AI asset inventory covers 85% of deployed systems' },
      { id: 'MEASURE', name: 'Measure & Monitor', status: 'partial', evidence: 'Drift and bias metrics tracked but thresholds need calibration' },
      { id: 'MANAGE', name: 'Manage Risks', status: 'pass', evidence: 'Automated alerting and remediation workflows active' },
    ]},
  { id: 'owasp-llm', name: 'OWASP Top 10 LLM (2025)', score: 71, icon: '🐝', desc: 'Open Web Application Security Project — LLM-specific risks',
    controls: [
      { id: 'LLM01', name: 'Prompt Injection', status: 'partial', evidence: 'Detection at 85% but 2 bypass vectors found' },
      { id: 'LLM02', name: 'Sensitive Data Disclosure', status: 'fail', evidence: 'PII detected in 3 model outputs' },
      { id: 'LLM03', name: 'Supply Chain', status: 'partial', evidence: '1 unverified model dependency' },
      { id: 'LLM04', name: 'Data Poisoning', status: 'pass', evidence: 'Data integrity verified via checksums' },
      { id: 'LLM05', name: 'Improper Output Handling', status: 'fail', evidence: 'SQL injection via AI output detected' },
      { id: 'LLM06', name: 'Excessive Agency', status: 'fail', evidence: '2 agents exceed least-privilege' },
      { id: 'LLM07', name: 'System Prompt Leakage', status: 'partial', evidence: '1 system prompt extractable' },
      { id: 'LLM08', name: 'Vector Weaknesses', status: 'partial', evidence: 'RAG provenance incomplete' },
      { id: 'LLM09', name: 'Misinformation', status: 'partial', evidence: 'Hallucination rate 5.4%' },
      { id: 'LLM10', name: 'Unbounded Consumption', status: 'pass', evidence: 'Rate limiting and token budgets configured' },
    ]},
  { id: 'cisa', name: 'CISA AI Security (2026)', score: 88, icon: '🛡️', desc: 'Cybersecurity & Infrastructure Security Agency — Agentic AI guidance',
    controls: [
      { id: 'DATA-1', name: 'Secure AI Data Management', status: 'pass', evidence: 'Data encryption at rest and in transit' },
      { id: 'DATA-2', name: 'Data Poisoning Prevention', status: 'pass', evidence: 'Hash verification on all training data' },
      { id: 'AGENT-1', name: 'Least Privilege for Agents', status: 'fail', evidence: 'DevOps agent has excessive permissions' },
      { id: 'AGENT-2', name: 'Visibility & Auditability', status: 'pass', evidence: 'Full audit trail with SHA-256 hash chain' },
      { id: 'AGENT-3', name: 'Limit Scope to Low-Risk', status: 'partial', evidence: '10/14 assets scoped appropriately' },
    ]},
  { id: 'soc2', name: 'SOC 2 Type II', score: 80, icon: '📋', desc: 'Service Organization Control — Trust Service Criteria',
    controls: [
      { id: 'CC6.1', name: 'Logical Access Controls', status: 'pass', evidence: 'RBAC configured with least privilege' },
      { id: 'CC7.2', name: 'System Monitoring', status: 'pass', evidence: 'Real-time monitoring via AI-SENTINEL' },
      { id: 'CC8.1', name: 'Change Management', status: 'partial', evidence: 'Model versioning active, but CI/CD gaps' },
      { id: 'C1.2', name: 'Confidentiality', status: 'partial', evidence: 'PII redaction needed in 3 outputs' },
    ]},
  { id: 'gdpr', name: 'GDPR', score: 65, icon: '🔒', desc: 'General Data Protection Regulation — EU Privacy Framework',
    controls: [
      { id: 'Art.17', name: 'Right to Erasure', status: 'partial', evidence: 'Tombstone deletion available but not automated' },
      { id: 'Art.22', name: 'Automated Decision-Making', status: 'pass', evidence: 'XAI explanations available for all decisions' },
      { id: 'Art.25', name: 'Data Protection by Design', status: 'fail', evidence: 'PII detected in model training data' },
      { id: 'Art.30', name: 'Records of Processing', status: 'pass', evidence: 'Complete audit trail maintained' },
    ]},
];

const statusIcon = (s) => {
  if (s === 'pass') return <CheckCircle2 size={16} style={{ color: 'var(--status-pass)' }} />;
  if (s === 'fail') return <XCircle size={16} style={{ color: 'var(--status-critical)' }} />;
  if (s === 'partial') return <AlertCircle size={16} style={{ color: 'var(--status-medium)' }} />;
  return <HelpCircle size={16} style={{ color: 'var(--text-muted)' }} />;
};

const statusLabel = { pass: 'Compliant', fail: 'Non-Compliant', partial: 'Partial' };
const statusBadge = { pass: 'pass', fail: 'critical', partial: 'medium' };

export default function ComplianceHub() {
  const [expanded, setExpanded] = useState('eu-ai-act');

  const overallScore = Math.round(FRAMEWORKS.reduce((a, f) => a + f.score, 0) / FRAMEWORKS.length);
  const totalControls = FRAMEWORKS.reduce((a, f) => a + f.controls.length, 0);
  const passControls = FRAMEWORKS.reduce((a, f) => a + f.controls.filter(c => c.status === 'pass').length, 0);
  const failControls = FRAMEWORKS.reduce((a, f) => a + f.controls.filter(c => c.status === 'fail').length, 0);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📋 Compliance Hub</h1>
        <p>One-stop regulatory compliance dashboard mapping controls across 6 major frameworks.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card" style={{ display: 'flex', justifyContent: 'center' }}>
          <ScoreGauge score={overallScore} size={140} label="Overall" />
        </div>
        <div className="card"><div className="stat-card"><div className="stat-icon cyan"><ClipboardCheck size={22} /></div><div><div className="stat-value">{totalControls}</div><div className="stat-label">Total Controls</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon green"><CheckCircle2 size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-pass)' }}>{passControls}</div><div className="stat-label">Passing</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon red"><XCircle size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-critical)' }}>{failControls}</div><div className="stat-label">Failing</div></div></div></div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }} className="stagger-children">
        {FRAMEWORKS.map(fw => {
          const isExpanded = expanded === fw.id;
          const passCount = fw.controls.filter(c => c.status === 'pass').length;
          const failCount = fw.controls.filter(c => c.status === 'fail').length;
          const partialCount = fw.controls.filter(c => c.status === 'partial').length;
          return (
            <div key={fw.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: 'var(--space-5) var(--space-6)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                onClick={() => setExpanded(isExpanded ? null : fw.id)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                  <span style={{ fontSize: 'var(--text-2xl)' }}>{fw.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{fw.name}</div>
                    <div className="text-xs text-muted">{fw.desc}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: 'var(--text-xs)' }}>
                    <span style={{ color: 'var(--status-pass)' }}>✓ {passCount}</span>
                    <span style={{ color: 'var(--status-medium)' }}>◐ {partialCount}</span>
                    <span style={{ color: 'var(--status-critical)' }}>✗ {failCount}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <div className="progress-bar" style={{ width: 100, height: 6 }}>
                      <div className={`progress-fill ${fw.score >= 80 ? 'green' : fw.score >= 60 ? 'yellow' : 'red'}`} style={{ width: `${fw.score}%` }} />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 'var(--text-lg)', color: fw.score >= 80 ? 'var(--status-pass)' : fw.score >= 60 ? 'var(--status-medium)' : 'var(--status-critical)', minWidth: 40, textAlign: 'right' }}>{fw.score}%</span>
                  </div>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </div>

              {isExpanded && (
                <div style={{ borderTop: '1px solid var(--border-secondary)', padding: 'var(--space-4) var(--space-6)' }} className="animate-fade-in">
                  <div className="table-container">
                    <table className="table">
                      <thead>
                        <tr><th>Control ID</th><th>Control Name</th><th>Status</th><th>Evidence</th></tr>
                      </thead>
                      <tbody>
                        {fw.controls.map(ctrl => (
                          <tr key={ctrl.id}>
                            <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>{ctrl.id}</td>
                            <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ctrl.name}</td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                {statusIcon(ctrl.status)}
                                <span className={`badge badge-${statusBadge[ctrl.status]}`}>{statusLabel[ctrl.status]}</span>
                              </div>
                            </td>
                            <td style={{ maxWidth: 400 }}>{ctrl.evidence}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)', gap: 'var(--space-3)' }}>
                    <button className="btn btn-secondary btn-sm"><FileDown size={14} /> Export Report</button>
                    <button className="btn btn-primary btn-sm"><Shield size={14} /> View Remediation</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
