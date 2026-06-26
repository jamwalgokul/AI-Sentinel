import express from 'express';
import cors from 'cors';
import { demoData } from './data/demoData.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', name: 'AI-SENTINEL' });
});

// Dashboard summary
app.get('/api/dashboard', (req, res) => {
  res.json(demoData.dashboard);
});

// AI Assets
app.get('/api/assets', (req, res) => {
  res.json(demoData.assets);
});

// Scanner
app.get('/api/scanner/modules', (req, res) => {
  res.json(demoData.scannerModules);
});

app.post('/api/scanner/run', (req, res) => {
  res.json(demoData.scanResults);
});

app.get('/api/scanner/findings', (req, res) => {
  res.json(demoData.findings);
});

// Red Team
app.get('/api/redteam/playbooks', (req, res) => {
  res.json(demoData.redteamPlaybooks);
});

app.get('/api/redteam/results', (req, res) => {
  res.json(demoData.redteamResults);
});

// Compliance
app.get('/api/compliance', (req, res) => {
  res.json(demoData.compliance);
});

// Threat Intelligence
app.get('/api/threats', (req, res) => {
  res.json(demoData.threats);
});

// Forensics
app.get('/api/forensics/timeline', (req, res) => {
  res.json(demoData.forensicTimeline);
});

// Remediation
app.get('/api/remediation', (req, res) => {
  res.json(demoData.remediation);
});

// Audit Trail
app.get('/api/audit-trail', (req, res) => {
  res.json(demoData.auditTrail);
});

// Reports
app.get('/api/reports', (req, res) => {
  res.json(demoData.reports);
});

app.listen(PORT, () => {
  console.log(`\n🛡️  AI-SENTINEL API Server running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health\n`);
});
