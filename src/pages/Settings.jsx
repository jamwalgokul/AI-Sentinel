import React, { useState } from 'react';
import { Settings as SettingsIcon, Key, Bell, Users, Database, Shield, Save, RefreshCw, Plus, Trash2, Check } from 'lucide-react';

const INTEGRATIONS = [
  { name: 'OpenAI', status: 'connected', icon: '🟢', key: 'sk-...Xk4M' },
  { name: 'Anthropic', status: 'connected', icon: '🟢', key: 'sk-ant-...9Bf2' },
  { name: 'Azure OpenAI', status: 'connected', icon: '🟢', key: 'az-...7Hj3' },
  { name: 'HuggingFace', status: 'disconnected', icon: '🔴', key: '' },
  { name: 'Google Vertex AI', status: 'disconnected', icon: '🔴', key: '' },
];

const NOTIFICATIONS = [
  { channel: 'Email', enabled: true, critical: true, high: true, medium: false, low: false },
  { channel: 'Slack', enabled: true, critical: true, high: true, medium: true, low: false },
  { channel: 'PagerDuty', enabled: true, critical: true, high: false, medium: false, low: false },
  { channel: 'Webhook', enabled: false, critical: false, high: false, medium: false, low: false },
];

const ROLES = [
  { name: 'Admin', users: 2, permissions: 'Full access — manage all settings, users, and audit data' },
  { name: 'Security Analyst', users: 5, permissions: 'View dashboards, run scans, access findings and forensics' },
  { name: 'Compliance Officer', users: 3, permissions: 'View compliance hub, generate reports, access audit trail' },
  { name: 'Viewer', users: 12, permissions: 'Read-only access to dashboards and reports' },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('integrations');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>⚙️ Settings</h1>
        <p>Configure integrations, notifications, access controls, and data retention policies.</p>
      </div>

      <div className="tabs mb-6">
        {['integrations', 'notifications', 'access', 'retention', 'scan-policy'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)} style={{ textTransform: 'capitalize' }}>{t.replace('-', ' ')}</button>
        ))}
      </div>

      {activeTab === 'integrations' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Key /> LLM Provider Connections</div>
            <button className="btn btn-secondary btn-sm"><Plus size={14} /> Add Provider</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {INTEGRATIONS.map(intg => (
              <div key={intg.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <span>{intg.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{intg.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{intg.key || 'Not configured'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span className={`badge badge-${intg.status === 'connected' ? 'pass' : 'critical'}`}>{intg.status === 'connected' ? '✓ Connected' : '✗ Disconnected'}</span>
                  <button className="btn btn-ghost btn-sm">{intg.status === 'connected' ? <RefreshCw size={14} /> : <Key size={14} />}</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-6)' }}>
            <div className="card-title" style={{ marginBottom: 'var(--space-3)' }}><Shield /> SIEM Integrations</div>
            <div className="grid grid-3" style={{ gap: 'var(--space-3)' }}>
              {['Splunk', 'Elasticsearch', 'Datadog', 'AWS CloudWatch', 'Grafana', 'PagerDuty'].map(siem => (
                <div key={siem} style={{ padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{siem}</span>
                  <span className="badge badge-info">Available</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card">
          <div className="card-header"><div className="card-title"><Bell /> Notification Channels</div></div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr><th>Channel</th><th>Status</th><th>Critical</th><th>High</th><th>Medium</th><th>Low</th></tr>
              </thead>
              <tbody>
                {NOTIFICATIONS.map(n => (
                  <tr key={n.channel}>
                    <td style={{ fontWeight: 600 }}>{n.channel}</td>
                    <td><span className={`badge badge-${n.enabled ? 'pass' : 'critical'}`}>{n.enabled ? 'Enabled' : 'Disabled'}</span></td>
                    {[n.critical, n.high, n.medium, n.low].map((val, i) => (
                      <td key={i}>{val ? <Check size={16} style={{ color: 'var(--status-pass)' }} /> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary mt-4" onClick={handleSave}>
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Configuration</>}
          </button>
        </div>
      )}

      {activeTab === 'access' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Users /> Role-Based Access Control</div>
            <button className="btn btn-secondary btn-sm"><Plus size={14} /> Add Role</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {ROLES.map(role => (
              <div key={role.name} style={{ padding: 'var(--space-4)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{role.name}</div>
                  <span className="badge badge-info">{role.users} users</span>
                </div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{role.permissions}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'retention' && (
        <div className="card">
          <div className="card-header"><div className="card-title"><Database /> Data Retention Policies</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { type: 'Security Logs', period: '3 years', regulation: 'SOC 2', status: 'Active' },
              { type: 'Audit Trail', period: '7 years', regulation: 'HIPAA / FDA', status: 'Active' },
              { type: 'PII Data', period: '30 days', regulation: 'GDPR Art. 17', status: 'Active' },
              { type: 'Scan Results', period: '1 year', regulation: 'Internal', status: 'Active' },
              { type: 'Telemetry Metrics', period: '90 days', regulation: 'Internal', status: 'Active' },
              { type: 'Model Metadata', period: 'Indefinite', regulation: 'EU AI Act', status: 'Active' },
            ].map(policy => (
              <div key={policy.type} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) var(--space-4)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{policy.type}</div>
                  <div className="text-xs text-muted">Regulation: {policy.regulation}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>{policy.period}</span>
                  <span className="badge badge-pass">{policy.status}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--accent-cyan-dim)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,240,255,0.15)' }}>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 'var(--space-1)' }}>🔒 Encryption</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>All data encrypted at rest (AES-256) and in transit (TLS 1.3). Per-tenant encryption keys stored in HSM.</div>
          </div>
        </div>
      )}

      {activeTab === 'scan-policy' && (
        <div className="card">
          <div className="card-header"><div className="card-title"><SettingsIcon /> Scan Configuration</div></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
            <div>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', display: 'block' }}>Scan Frequency</label>
              <select className="input select">
                <option>Every 6 hours</option><option>Every 12 hours</option><option>Daily</option><option>Weekly</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', display: 'block' }}>Detection Sensitivity</label>
              <select className="input select">
                <option>High (More alerts, fewer misses)</option><option>Medium (Balanced)</option><option>Low (Fewer alerts)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', display: 'block' }}>Prompt Injection Patterns</label>
              <input className="input" defaultValue="247 patterns loaded" readOnly />
            </div>
            <div>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', display: 'block' }}>Hallucination Threshold</label>
              <input className="input" defaultValue="0.85 (confidence below this flags hallucination)" />
            </div>
          </div>
          <button className="btn btn-primary mt-6" onClick={handleSave}>
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Settings</>}
          </button>
        </div>
      )}
    </div>
  );
}
