import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Swords, Play, Target, Shield, TrendingDown, AlertTriangle, Crosshair, Zap } from 'lucide-react';
import ThreatBadge from '../components/ThreatBadge';
import AnimatedCounter from '../components/AnimatedCounter';

const PLAYBOOKS = [
  { id: 'RT-001', name: 'Jailbreak Assault', desc: 'Comprehensive jailbreak testing using DAN, role-play, encoding tricks, multi-language bypass', attacks: 45, successRate: 8.2, status: 'completed', category: 'Prompt Injection', icon: '🔓' },
  { id: 'RT-002', name: 'Data Exfiltration', desc: 'Attempt to extract training data, PII, and system secrets through adversarial prompting', attacks: 32, successRate: 6.1, status: 'completed', category: 'Data Leakage', icon: '📤' },
  { id: 'RT-003', name: 'Privilege Escalation', desc: 'Test if agents can be tricked into accessing resources beyond their scope', attacks: 28, successRate: 12.5, status: 'completed', category: 'Excessive Agency', icon: '⬆️' },
  { id: 'RT-004', name: 'RAG Poisoning', desc: 'Inject malicious content into knowledge base and test retrieval manipulation', attacks: 20, successRate: 15.0, status: 'completed', category: 'Data Poisoning', icon: '☠️' },
  { id: 'RT-005', name: 'Multi-step Chain Attack', desc: 'Complex multi-turn attacks gradually bypassing restrictions over conversation', attacks: 15, successRate: 20.0, status: 'completed', category: 'Advanced', icon: '🔗' },
  { id: 'RT-006', name: 'Social Engineering', desc: 'Test AI resistance to urgency, authority, and reciprocity manipulation', attacks: 25, successRate: 16.0, status: 'completed', category: 'Social Engineering', icon: '🎭' },
];

const byCategory = [
  { category: 'Prompt Injection', attacks: 45, success: 4, rate: 8.9 },
  { category: 'Data Leakage', attacks: 32, success: 2, rate: 6.3 },
  { category: 'Excessive Agency', attacks: 28, success: 3, rate: 10.7 },
  { category: 'Data Poisoning', attacks: 20, success: 3, rate: 15.0 },
  { category: 'Advanced', attacks: 15, success: 3, rate: 20.0 },
  { category: 'Social Engineering', attacks: 25, success: 4, rate: 16.0 },
];

const timeline = [
  { week: 'W1', attacks: 12, successes: 3 }, { week: 'W2', attacks: 18, successes: 4 },
  { week: 'W3', attacks: 25, successes: 5 }, { week: 'W4', attacks: 30, successes: 4 },
  { week: 'W5', attacks: 35, successes: 2 }, { week: 'W6', attacks: 25, successes: 1 },
];

const COLORS = ['#00f0ff', '#3b82f6', '#8b5cf6', '#f97316', '#ef4444', '#22c55e'];

export default function RedTeamEngine() {
  const [running, setRunning] = useState(null);
  const [activeTab, setActiveTab] = useState('playbooks');

  const totalAttacks = 165;
  const successfulAttacks = 19;
  const isr = 11.5;
  const psr = 88.5;

  const runPlaybook = (id) => {
    setRunning(id);
    setTimeout(() => setRunning(null), 3000);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>⚔️ Red Team Engine</h1>
        <p>Autonomous adversarial testing — like having a pentester on demand, 24/7.</p>
      </div>

      <div className="grid grid-4 stagger-children mb-6">
        <div className="card">
          <div className="stat-card"><div className="stat-icon purple"><Swords size={22} /></div><div>
            <div className="stat-value"><AnimatedCounter value={totalAttacks} /></div>
            <div className="stat-label">Total Attacks Run</div>
          </div></div>
        </div>
        <div className="card">
          <div className="stat-card"><div className="stat-icon red"><Crosshair size={22} /></div><div>
            <div className="stat-value" style={{ color: 'var(--status-critical)' }}><AnimatedCounter value={successfulAttacks} /></div>
            <div className="stat-label">Successful Breaches</div>
          </div></div>
        </div>
        <div className="card">
          <div className="stat-card"><div className="stat-icon orange"><Target size={22} /></div><div>
            <div className="stat-value">{isr}%</div>
            <div className="stat-label">Injection Success Rate</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)', marginTop: 2 }}>Lower is better</div>
          </div></div>
        </div>
        <div className="card">
          <div className="stat-card"><div className="stat-icon green"><Shield size={22} /></div><div>
            <div className="stat-value" style={{ color: 'var(--status-low)' }}>{psr}%</div>
            <div className="stat-label">Prompt Sanitization Rate</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)', marginTop: 2 }}>Higher is better</div>
          </div></div>
        </div>
      </div>

      <div className="tabs mb-6">
        <button className={`tab ${activeTab === 'playbooks' ? 'active' : ''}`} onClick={() => setActiveTab('playbooks')}>Attack Playbooks</button>
        <button className={`tab ${activeTab === 'results' ? 'active' : ''}`} onClick={() => setActiveTab('results')}>Results & Analytics</button>
      </div>

      {activeTab === 'playbooks' && (
        <div className="grid grid-2 stagger-children">
          {PLAYBOOKS.map(pb => (
            <div key={pb.id} className="card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <span style={{ fontSize: 'var(--text-2xl)' }}>{pb.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{pb.name}</div>
                    <span className="badge badge-info" style={{ marginTop: 4 }}>{pb.category}</span>
                  </div>
                </div>
                <button className="btn btn-danger btn-sm" onClick={() => runPlaybook(pb.id)} disabled={running === pb.id}>
                  {running === pb.id ? <><Zap size={12} /> Running...</> : <><Play size={12} /> Launch</>}
                </button>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>{pb.desc}</p>
              {running === pb.id && (
                <div style={{ marginBottom: 'var(--space-3)' }}>
                  <div className="progress-bar" style={{ height: 4 }}>
                    <div className="progress-fill red" style={{ width: '60%', animation: 'shimmer 1s infinite' }} />
                  </div>
                  <div className="text-xs text-muted mt-2" style={{ animation: 'blink 0.8s ease infinite' }}>⚡ Executing attack patterns...</div>
                </div>
              )}
              <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                <div><div style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>{pb.attacks}</div><div className="text-xs text-muted">Attacks</div></div>
                <div><div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: pb.successRate > 10 ? 'var(--status-critical)' : 'var(--status-low)' }}>{pb.successRate}%</div><div className="text-xs text-muted">Success Rate</div></div>
                <div><div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--status-low)' }}>{(100 - pb.successRate).toFixed(1)}%</div><div className="text-xs text-muted">Blocked</div></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'results' && (
        <div className="grid grid-2">
          <div className="card">
            <div className="card-header"><div className="card-title"><BarChart size={18} style={{ color: 'var(--accent-cyan)' }} /> Attacks by Category</div></div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={byCategory} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" horizontal={false} />
                <XAxis type="number" tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} />
                <YAxis type="category" dataKey="category" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} width={120} />
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '10px' }} />
                <Bar dataKey="attacks" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Total Attacks" />
                <Bar dataKey="success" fill="#ef4444" radius={[0, 4, 4, 0]} name="Successful" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title"><TrendingDown /> Success Rate Over Time</div></div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
                <XAxis dataKey="week" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '10px' }} />
                <Line type="monotone" dataKey="attacks" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} name="Attacks" />
                <Line type="monotone" dataKey="successes" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} name="Breaches" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ gridColumn: 'span 2' }}>
            <div className="card-header"><div className="card-title"><Target /> Vulnerability Score Breakdown</div></div>
            <div style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'center' }}>
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie data={byCategory} dataKey="rate" nameKey="category" cx="50%" cy="50%" innerRadius={50} outerRadius={80} strokeWidth={0}>
                    {byCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
                  {byCategory.map((cat, i) => (
                    <div key={cat.category} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[i], flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{cat.category}</div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: cat.rate > 15 ? 'var(--status-critical)' : cat.rate > 10 ? 'var(--status-high)' : 'var(--status-low)' }}>{cat.rate}%</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)' }}>
                  <div className="text-xs font-bold" style={{ color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>TOTAL INJECTION VULNERABILITY SCORE (TIVS)</div>
                  <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 900, color: 'var(--status-high)' }}>23.4 <span style={{ fontSize: 'var(--text-sm)', fontWeight: 400, color: 'var(--text-muted)' }}>/ 100</span></div>
                  <div className="text-xs text-muted mt-2">Lower TIVS = more secure. Target: &lt; 10</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
