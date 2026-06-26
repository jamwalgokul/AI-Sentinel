import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Shield, Scan, Swords, ClipboardCheck,
  Newspaper, Search, Wrench, ScrollText, FileBarChart,
  Settings, Activity, Server, Radio
} from 'lucide-react';

const navSections = [
  {
    label: 'Overview',
    links: [
      { to: '/', icon: LayoutDashboard, label: 'Command Center' },
      { to: '/assets', icon: Server, label: 'AI Asset Inventory' },
    ]
  },
  {
    label: 'Security',
    links: [
      { to: '/scanner', icon: Scan, label: 'Security Scanner' },
      { to: '/redteam', icon: Swords, label: 'Red Team Engine' },
    ]
  },
  {
    label: 'Intelligence',
    links: [
      { to: '/threats', icon: Radio, label: 'Threat Intelligence' },
      { to: '/compliance', icon: ClipboardCheck, label: 'Compliance Hub' },
    ]
  },
  {
    label: 'Investigation',
    links: [
      { to: '/forensics', icon: Search, label: 'Forensic Explorer' },
      { to: '/remediation', icon: Wrench, label: 'Remediation Guide' },
      { to: '/audit-trail', icon: ScrollText, label: 'Audit Trail' },
    ]
  },
  {
    label: 'Reports',
    links: [
      { to: '/reports', icon: FileBarChart, label: 'Reports & Export' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ]
  }
];

export default function Sidebar() {
  const location = useLocation();

  const getThreatLevel = () => {
    return { level: 'Elevated', cls: 'warning', detail: '3 active threats detected' };
  };

  const threat = getThreatLevel();

  return (
    <nav className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Shield />
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">AI-SENTINEL</span>
          <span className="sidebar-brand-subtitle">Security Audit Platform</span>
        </div>
      </div>

      <div className="sidebar-nav">
        {navSections.map((section) => (
          <div className="sidebar-section" key={section.label}>
            <div className="sidebar-section-label">{section.label}</div>
            {section.links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <link.icon />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-threat-indicator">
          <div className={`threat-pulse ${threat.cls}`} />
          <div className="threat-pulse-text">
            <div className="threat-pulse-level" style={{ color: threat.cls === 'danger' ? 'var(--status-critical)' : threat.cls === 'warning' ? 'var(--status-medium)' : 'var(--status-low)' }}>
              {threat.level}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{threat.detail}</div>
          </div>
        </div>
      </div>
    </nav>
  );
}
