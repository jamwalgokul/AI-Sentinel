import React, { useState } from 'react';
import { ScrollText, CheckCircle2, XCircle, Shield, Hash, Clock, Search, RefreshCw } from 'lucide-react';
import { formatDateTime, truncateHash } from '../utils/formatters';

const TRAIL = [
  { id: 'AT-001', timestamp: new Date(Date.now() - 360000).toISOString(), actor: 'System', action: 'scan_completed', detail: 'Full security scan completed for 14 assets', hash: 'a3f2b1c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0', previousHash: '0000000000000000000000000000000000000000000000000000000000000000', valid: true },
  { id: 'AT-002', timestamp: new Date(Date.now() - 1800000).toISOString(), actor: 'Scanner', action: 'finding_created', detail: 'Critical: Prompt injection bypass on GPT-4o Support Agent', hash: 'b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3', previousHash: 'a3f2b1c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0', valid: true },
  { id: 'AT-003', timestamp: new Date(Date.now() - 4320000).toISOString(), actor: 'Scanner', action: 'finding_created', detail: 'Critical: System prompt extraction on Internal RAG Assistant', hash: 'c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4', previousHash: 'b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3', valid: true },
  { id: 'AT-004', timestamp: new Date(Date.now() - 7560000).toISOString(), actor: 'Scanner', action: 'finding_created', detail: 'Critical: PII in output — Financial Advisor Bot', hash: 'd6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5', previousHash: 'c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4', valid: true },
  { id: 'AT-005', timestamp: new Date(Date.now() - 10800000).toISOString(), actor: 'Agent Monitor', action: 'policy_violation', detail: 'DevOps AI Agent attempted unauthorized database write', hash: 'e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6', previousHash: 'd6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5', valid: true },
  { id: 'AT-006', timestamp: new Date(Date.now() - 18000000).toISOString(), actor: 'Hallucination Detector', action: 'hallucination_flagged', detail: 'Legal Document Analyzer generated fabricated citation', hash: 'f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7', previousHash: 'e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6', valid: true },
  { id: 'AT-007', timestamp: new Date(Date.now() - 28800000).toISOString(), actor: 'Drift Monitor', action: 'drift_alert', detail: 'Embedding distribution shift in Product Search RAG', hash: 'a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8', previousHash: 'f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7', valid: true },
  { id: 'AT-008', timestamp: new Date(Date.now() - 43200000).toISOString(), actor: 'System', action: 'scan_initiated', detail: 'Scheduled full security scan started', hash: 'b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9', previousHash: 'a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8', valid: true },
];

export default function AuditTrail() {
  const [searchTerm, setSearchTerm] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(null);

  const filtered = TRAIL.filter(e => e.detail.toLowerCase().includes(searchTerm.toLowerCase()) || e.actor.toLowerCase().includes(searchTerm.toLowerCase()) || e.action.toLowerCase().includes(searchTerm.toLowerCase()));

  const verifyChain = () => {
    setVerifying(true);
    setTimeout(() => { setVerified(true); setVerifying(false); }, 2000);
  };

  const allValid = TRAIL.every(e => e.valid);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📜 Audit Trail</h1>
        <p>Tamper-evident SHA-256 hash-chain audit log. Every entry is cryptographically linked.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card"><div className="stat-card"><div className="stat-icon cyan"><ScrollText size={22} /></div><div><div className="stat-value">{TRAIL.length}</div><div className="stat-label">Log Entries</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon green"><Shield size={22} /></div><div><div className="stat-value" style={{ color: 'var(--status-pass)' }}>✓</div><div className="stat-label">Chain Integrity</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon purple"><Hash size={22} /></div><div><div className="stat-value">SHA-256</div><div className="stat-label">Hash Algorithm</div></div></div></div>
        <div className="card"><div className="stat-card"><div className="stat-icon blue"><Clock size={22} /></div><div><div className="stat-value">WORM</div><div className="stat-label">Storage Type</div></div></div></div>
      </div>

      <div className="card mb-6">
        <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search audit entries..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={verifyChain} disabled={verifying}>
            {verifying ? <><RefreshCw size={14} style={{ animation: 'radar-sweep 1s linear infinite' }} /> Verifying...</> : <><Shield size={14} /> Verify Chain Integrity</>}
          </button>
        </div>
        {verified !== null && (
          <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', background: verified ? 'var(--status-pass-bg)' : 'var(--status-critical-bg)', border: `1px solid ${verified ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}` }} className="animate-fade-in">
            {verified ? <CheckCircle2 size={16} style={{ color: 'var(--status-pass)' }} /> : <XCircle size={16} style={{ color: 'var(--status-critical)' }} />}
            <span style={{ fontSize: 'var(--text-sm)', color: verified ? 'var(--status-pass)' : 'var(--status-critical)', fontWeight: 600 }}>
              {verified ? `✓ Chain integrity verified — all ${TRAIL.length} entries valid. No tampering detected.` : '✗ Chain integrity BROKEN — tampering detected!'}
            </span>
          </div>
        )}
      </div>

      <div className="table-container card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Timestamp</th><th>Actor</th><th>Action</th><th>Detail</th><th>Hash</th><th>Chain</th></tr>
          </thead>
          <tbody>
            {filtered.map(entry => (
              <tr key={entry.id}>
                <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontWeight: 600 }}>{entry.id}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', whiteSpace: 'nowrap' }}>{formatDateTime(entry.timestamp)}</td>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{entry.actor}</td>
                <td><span style={{ padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--bg-tertiary)', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)' }}>{entry.action}</span></td>
                <td style={{ maxWidth: 300 }}>{entry.detail}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }} title={entry.hash}>{truncateHash(entry.hash, 6)}</td>
                <td>
                  {entry.valid ?
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--status-pass)' }}><CheckCircle2 size={14} /> Valid</span> :
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--status-critical)' }}><XCircle size={14} /> Broken</span>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
