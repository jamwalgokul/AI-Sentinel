import React, { useState } from 'react';
import { FileBarChart, Download, Calendar, Clock, FileText, Shield, PieChart, AlertTriangle } from 'lucide-react';
import { formatDate } from '../utils/formatters';

const REPORTS = [
  { id: 'RPT-001', name: 'Executive Security Summary', type: 'Executive', createdAt: new Date(Date.now() - 86400000).toISOString(), status: 'Ready', format: 'PDF', size: '2.4 MB', icon: '📊', desc: 'High-level security posture overview for C-suite and board members. Includes risk scores, trend analysis, and top-priority recommendations.' },
  { id: 'RPT-002', name: 'OWASP LLM Top 10 Compliance Report', type: 'Compliance', createdAt: new Date(Date.now() - 3 * 86400000).toISOString(), status: 'Ready', format: 'PDF', size: '8.1 MB', icon: '📋', desc: 'Detailed compliance assessment against all 10 OWASP LLM categories with evidence and remediation steps.' },
  { id: 'RPT-003', name: 'Red Team Exercise Results — June 2026', type: 'Technical', createdAt: new Date(Date.now() - 5 * 86400000).toISOString(), status: 'Ready', format: 'PDF', size: '5.7 MB', icon: '⚔️', desc: 'Complete results from automated adversarial testing including attack vectors, success rates, and defense effectiveness.' },
  { id: 'RPT-004', name: 'EU AI Act Readiness Assessment', type: 'Compliance', createdAt: new Date(Date.now() - 7 * 86400000).toISOString(), status: 'Ready', format: 'PDF', size: '4.2 MB', icon: '🇪🇺', desc: 'Article-by-article assessment of EU AI Act compliance with gap analysis and timeline to August 2026 deadline.' },
  { id: 'RPT-005', name: 'Incident Report: Prompt Injection Breach', type: 'Incident', createdAt: new Date(Date.now() - 10 * 86400000).toISOString(), status: 'Ready', format: 'PDF', size: '3.1 MB', icon: '🚨', desc: 'Detailed incident investigation report with timeline, root cause, impact assessment, and corrective actions.' },
  { id: 'RPT-006', name: 'Monthly Audit Trail Export', type: 'Audit', createdAt: new Date(Date.now() - 14 * 86400000).toISOString(), status: 'Ready', format: 'JSONL', size: '12.8 MB', icon: '📜', desc: 'Cryptographically signed export of all audit trail entries for the month. SHA-256 hash chain verified.' },
];

const TEMPLATES = [
  { name: 'Executive Summary', icon: '📊', desc: 'One-page risk posture for leadership' },
  { name: 'Technical Deep Dive', icon: '🔬', desc: 'Full technical findings with evidence' },
  { name: 'Compliance Audit', icon: '📋', desc: 'Framework-specific compliance report' },
  { name: 'Incident Report', icon: '🚨', desc: 'Incident timeline and root cause' },
  { name: 'Audit Trail Export', icon: '📜', desc: 'Signed log export for auditors' },
  { name: 'Custom Report', icon: '✏️', desc: 'Build your own report sections' },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('generated');

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📑 Reports & Export</h1>
        <p>Generate, download, and schedule compliance-ready reports with cryptographic signatures.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card"><div className="stat-card"><div className="stat-icon cyan"><FileBarChart size={22} /></div><div><div className="stat-value">{REPORTS.length}</div><div className="stat-label">Reports Generated</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon green"><Shield size={22} /></div><div><div className="stat-value">✓</div><div className="stat-label">All Signed</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon purple"><PieChart size={22} /></div><div><div className="stat-value">6</div><div className="stat-label">Templates</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon blue"><Calendar size={22} /></div><div><div className="stat-value">Weekly</div><div className="stat-label">Auto Schedule</div></div></div></div>
      </div>

      <div className="tabs mb-6">
        <button className={`tab ${activeTab === 'generated' ? 'active' : ''}`} onClick={() => setActiveTab('generated')}>Generated Reports</button>
        <button className={`tab ${activeTab === 'templates' ? 'active' : ''}`} onClick={() => setActiveTab('templates')}>Report Templates</button>
      </div>

      {activeTab === 'generated' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }} className="stagger-children">
          {REPORTS.map(report => (
            <div key={report.id} className="card" style={{ padding: 'var(--space-4) var(--space-5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                  <span style={{ fontSize: 'var(--text-2xl)' }}>{report.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{report.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{report.desc}</div>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={11} /> {formatDate(report.createdAt)}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FileText size={11} /> {report.format}</span>
                      <span>{report.size}</span>
                      <span className="badge badge-pass" style={{ fontSize: '9px' }}>✓ Signed</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <span className={`badge badge-${report.type === 'Incident' ? 'high' : report.type === 'Compliance' ? 'info' : report.type === 'Audit' ? 'medium' : 'pass'}`}>{report.type}</span>
                  <button className="btn btn-primary btn-sm"><Download size={14} /> Download</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-3 stagger-children">
          {TEMPLATES.map(tmpl => (
            <div key={tmpl.name} className="card" style={{ textAlign: 'center', padding: 'var(--space-8) var(--space-6)', cursor: 'pointer' }}>
              <div style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--space-3)' }}>{tmpl.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)' }}>{tmpl.name}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>{tmpl.desc}</div>
              <button className="btn btn-secondary btn-sm">Generate Report</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
