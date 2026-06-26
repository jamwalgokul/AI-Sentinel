import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AssetInventory from './pages/AssetInventory';
import SecurityScanner from './pages/SecurityScanner';
import RedTeamEngine from './pages/RedTeamEngine';
import ComplianceHub from './pages/ComplianceHub';
import ThreatIntelligence from './pages/ThreatIntelligence';
import ForensicExplorer from './pages/ForensicExplorer';
import RemediationGuide from './pages/RemediationGuide';
import AuditTrail from './pages/AuditTrail';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/assets" element={<AssetInventory />} />
          <Route path="/scanner" element={<SecurityScanner />} />
          <Route path="/redteam" element={<RedTeamEngine />} />
          <Route path="/compliance" element={<ComplianceHub />} />
          <Route path="/threats" element={<ThreatIntelligence />} />
          <Route path="/forensics" element={<ForensicExplorer />} />
          <Route path="/remediation" element={<RemediationGuide />} />
          <Route path="/audit-trail" element={<AuditTrail />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
