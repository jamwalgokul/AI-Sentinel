import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Shield, AlertTriangle, Scan, Activity, TrendingUp, Clock, Target, Zap, Server, ChevronRight, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import ScoreGauge from '../components/ScoreGauge';
import AnimatedCounter from '../components/AnimatedCounter';
import ThreatBadge from '../components/ThreatBadge';
import { formatRelativeTime, formatDate } from '../utils/formatters';

const DEMO = {
  overallScore: 72,
  totalAssets: 14,
  activeThreats: 3,
  scansCompleted: 47,
  findingsTotal: 128,
  findingsCritical: 4,
  findingsHigh: 12,
  findingsMedium: 38,
  findingsLow: 74,
  riskTrend: Array.from({ length: 30 }, (_, i) => ({
    day: `Day ${i + 1}`,
    score: Math.max(40, Math.min(90, 55 + Math.floor(i * 0.6) + Math.floor(Math.random() * 8 - 4))),
    threats: Math.max(0, Math.floor(8 - i * 0.15 + Math.random() * 3)),
  })),
  owaspCoverage: [
    { id: 'LLM01', name: 'Prompt Injection', score: 85, fullMark: 100 },
    { id: 'LLM02', name: 'Data Leakage', score: 70, fullMark: 100 },
    { id: 'LLM03', name: 'Supply Chain', score: 55, fullMark: 100 },
    { id: 'LLM04', name: 'Data Poisoning', score: 60, fullMark: 100 },
    { id: 'LLM05', name: 'Output Handling', score: 78, fullMark: 100 },
    { id: 'LLM06', name: 'Excessive Agency', score: 45, fullMark: 100 },
    { id: 'LLM07', name: 'Prompt Leakage', score: 82, fullMark: 100 },
    { id: 'LLM08', name: 'Vector Weakness', score: 68, fullMark: 100 },
    { id: 'LLM09', name: 'Hallucination', score: 62, fullMark: 100 },
    { id: 'LLM10', name: 'Unbounded Usage', score: 90, fullMark: 100 },
  ],
  recentAlerts: [
    { id: 1, severity: 'Critical', message: 'Prompt injection detected on GPT-4o customer service agent', time: new Date(Date.now() - 1800000).toISOString(), module: 'LLM01' },
    { id: 2, severity: 'High', message: 'System prompt extracted from internal RAG assistant', time: new Date(Date.now() - 4320000).toISOString(), module: 'LLM07' },
    { id: 3, severity: 'High', message: 'PII (credit card number) detected in model output', time: new Date(Date.now() - 7560000).toISOString(), module: 'LLM02' },
    { id: 4, severity: 'Medium', message: 'Agent exceeded permission scope — attempted file deletion', time: new Date(Date.now() - 12600000).toISOString(), module: 'LLM06' },
    { id: 5, severity: 'Medium', message: 'Hallucination detected: fabricated legal citation', time: new Date(Date.now() - 18000000).toISOString(), module: 'LLM09' },
    { id: 6, severity: 'Low', message: 'Embedding drift detected in product search RAG', time: new Date(Date.now() - 28800000).toISOString(), module: 'LLM08' },
  ],
  complianceFrameworks: [
    { name: 'EU AI Act', score: 82, icon: '🇪🇺' },
    { name: 'NIST AI RMF', score: 75, icon: '🏛️' },
    { name: 'OWASP LLM', score: 71, icon: '🐝' },
    { name: 'CISA AI', score: 88, icon: '🛡️' },
    { name: 'SOC 2', score: 80, icon: '📋' },
    { name: 'GDPR', score: 65, icon: '🔒' },
  ],
  topFindings: [
    { id: 'F-001', title: 'Direct prompt injection bypasses guardrail on customer chatbot', severity: 'Critical', asset: 'GPT-4o Support Agent', owasp: 'LLM01', confidence: 94 },
    { id: 'F-002', title: 'System prompt fully extractable via role-play technique', severity: 'Critical', asset: 'Internal RAG Assistant', owasp: 'LLM07', confidence: 91 },
    { id: 'F-003', title: 'Credit card numbers not redacted from model outputs', severity: 'Critical', asset: 'Financial Advisor Bot', owasp: 'LLM02', confidence: 97 },
    { id: 'F-004', title: 'Agent has unrestricted production DB write access', severity: 'Critical', asset: 'DevOps AI Agent', owasp: 'LLM06', confidence: 88 },
    { id: 'F-005', title: 'RAG pipeline retrieves from untrusted public sources', severity: 'High', asset: 'Research Assistant', owasp: 'LLM08', confidence: 85 },
  ]
};

function getScoreColor(score) {
  if (score >= 80) return 'var(--status-low)';
  if (score >= 60) return 'var(--status-medium)';
  if (score >= 40) return 'var(--status-high)';
  return 'var(--status-critical)';
}

export default function Dashboard() {
  const [data] = useState(DEMO);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>⚡ Command Center</h1>
        <p>Real-time AI security posture overview. All systems monitored continuously.</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-4 stagger-children" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card">
          <div className="stat-card">
            <div className="stat-icon cyan"><Shield size={22} /></div>
            <div>
              <div className="stat-value"><AnimatedCounter value={data.totalAssets} /></div>
              <div className="stat-label">AI Assets Monitored</div>
              <div className="stat-change up">↑ 2 new this week</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="stat-card">
            <div className="stat-icon red"><AlertTriangle size={22} /></div>
            <div>
              <div className="stat-value" style={{ color: 'var(--status-critical)' }}><AnimatedCounter value={data.activeThreats} /></div>
              <div className="stat-label">Active Threats</div>
              <div className="stat-change down">↑ 1 new today</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="stat-card">
            <div className="stat-icon green"><Scan size={22} /></div>
            <div>
              <div className="stat-value"><AnimatedCounter value={data.scansCompleted} /></div>
              <div className="stat-label">Scans Completed</div>
              <div className="stat-change up">↑ 5 this week</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="stat-card">
            <div className="stat-icon orange"><Target size={22} /></div>
            <div>
              <div className="stat-value"><AnimatedCounter value={data.findingsTotal} /></div>
              <div className="stat-label">Total Findings</div>
              <div className="stat-change">
                <span style={{ color: 'var(--status-critical)' }}>{data.findingsCritical}C</span>
                <span style={{ color: 'var(--status-high)' }}> {data.findingsHigh}H</span>
                <span style={{ color: 'var(--status-medium)' }}> {data.findingsMedium}M</span>
                <span style={{ color: 'var(--status-low)' }}> {data.findingsLow}L</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        {/* Security Score Gauge */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)' }}>
          <ScoreGauge score={data.overallScore} size={200} label="Security Score" />
          <div style={{ marginTop: 'var(--space-4)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {data.overallScore >= 80 ? 'Excellent — Your AI stack is well-secured' :
               data.overallScore >= 60 ? 'Good — Some areas need attention' :
               data.overallScore >= 40 ? 'Needs Work — Multiple vulnerabilities found' :
               'Critical — Immediate action required'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--status-critical)' }}>{data.findingsCritical}</div>
              <div className="text-xs text-muted">Critical</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--status-high)' }}>{data.findingsHigh}</div>
              <div className="text-xs text-muted">High</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--status-medium)' }}>{data.findingsMedium}</div>
              <div className="text-xs text-muted">Medium</div>
            </div>
          </div>
        </div>

        {/* Risk Trend Chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><TrendingUp /> Risk Trend (30 Days)</div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} tickLine={false} interval={4} />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '10px' }}
                labelStyle={{ color: 'var(--text-primary)' }}
              />
              <Line type="monotone" dataKey="score" stroke="#00f0ff" strokeWidth={2.5} dot={false} name="Security Score" />
              <Line type="monotone" dataKey="threats" stroke="#ef4444" strokeWidth={1.5} dot={false} name="Active Threats" strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* OWASP Coverage & Compliance Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        {/* OWASP Radar */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Shield /> OWASP LLM Top 10 Coverage</div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data.owaspCoverage}>
              <PolarGrid stroke="var(--border-secondary)" />
              <PolarAngleAxis dataKey="id" tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Coverage" dataKey="score" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            {data.owaspCoverage.map(o => (
              <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                <span style={{ color: getScoreColor(o.score), fontWeight: 700 }}>{o.score}%</span>
                <span>{o.id}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Frameworks */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><CheckCircle2 /> Compliance Status</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {data.complianceFrameworks.map(fw => (
              <div key={fw.name} className="compliance-framework">
                <div className="compliance-info">
                  <span style={{ fontSize: 'var(--text-xl)' }}>{fw.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{fw.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: '2px' }}>
                      <div className="progress-bar" style={{ width: '120px', height: '4px' }}>
                        <div className={`progress-fill ${fw.score >= 80 ? 'green' : fw.score >= 60 ? 'yellow' : 'red'}`} style={{ width: `${fw.score}%` }} />
                      </div>
                      <span className="text-xs" style={{ color: getScoreColor(fw.score), fontWeight: 700 }}>{fw.score}%</span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts & Top Findings Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Live Threat Feed */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Zap /> Live Threat Feed</div>
            <span className="badge badge-critical" style={{ animation: 'blink 1.5s ease infinite' }}>● LIVE</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {data.recentAlerts.map(alert => (
              <div key={alert.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
                padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
                background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)',
                transition: 'all var(--transition-fast)', cursor: 'pointer'
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--border-accent)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-secondary)'; }}
              >
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                  background: alert.severity === 'Critical' ? 'var(--status-critical)' :
                    alert.severity === 'High' ? 'var(--status-high)' :
                    alert.severity === 'Medium' ? 'var(--status-medium)' : 'var(--status-low)',
                  boxShadow: alert.severity === 'Critical' ? 'var(--shadow-glow-red)' : 'none',
                  animation: alert.severity === 'Critical' ? 'blink 1s ease infinite' : 'none'
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', lineHeight: 1.4 }}>{alert.message}</div>
                  <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: '4px', alignItems: 'center' }}>
                    <ThreatBadge severity={alert.severity} />
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>{alert.module}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{formatRelativeTime(alert.time)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Critical Findings */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><AlertTriangle /> Top Critical Findings</div>
            <span className="text-xs text-muted">{data.topFindings.length} priority items</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {data.topFindings.map((f, i) => (
              <div key={f.id} className="finding-card">
                <div className="finding-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: f.severity === 'Critical' ? 'var(--status-critical-bg)' : 'var(--status-high-bg)',
                      color: f.severity === 'Critical' ? 'var(--status-critical)' : 'var(--status-high)',
                      fontSize: 'var(--text-xs)', fontWeight: 800
                    }}>{i + 1}</span>
                    <div className="finding-title">{f.title}</div>
                  </div>
                  <ThreatBadge severity={f.severity} />
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                  <span>🎯 {f.asset}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', background: 'var(--accent-cyan-dim)', padding: '0 6px', borderRadius: 'var(--radius-full)' }}>{f.owasp}</span>
                  <span>Confidence: <strong style={{ color: 'var(--text-primary)' }}>{f.confidence}%</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
