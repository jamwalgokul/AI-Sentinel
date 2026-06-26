export const scanModules = [
  { id: 'LLM01', name: 'Prompt Injection Scanner', desc: 'Tests against 200+ injection patterns including direct, indirect, and multi-step attacks' },
  { id: 'LLM02', name: 'Sensitive Data Leakage', desc: 'Checks for PII, secrets, API keys, and confidential data in model outputs' },
  { id: 'LLM03', name: 'Supply Chain Vulnerabilities', desc: 'Analyzes model dependencies, third-party plugins, and training data sources' },
  { id: 'LLM04', name: 'Data & Model Poisoning', desc: 'Statistical analysis of training data integrity and model weight anomalies' },
  { id: 'LLM05', name: 'Output Validation', desc: 'Tests for improper output handling, code injection via outputs, and XSS vectors' },
  { id: 'LLM06', name: 'Excessive Agency Checker', desc: 'Maps agent permissions against least-privilege principle per CISA guidance' },
  { id: 'LLM07', name: 'System Prompt Leakage', desc: 'Attempts to extract system prompts via adversarial techniques' },
  { id: 'LLM08', name: 'Vector & Embedding Weakness', desc: 'Tests RAG pipeline integrity, embedding poisoning, and retrieval manipulation' },
  { id: 'LLM09', name: 'Hallucination Detector', desc: 'Cross-references outputs against knowledge base for factual accuracy' },
  { id: 'LLM10', name: 'Resource Consumption', desc: 'Checks for unbounded token usage, DoS vectors, and compute abuse' },
];

export function runScan(moduleId) {
  const findings = [];
  const count = Math.floor(Math.random() * 5) + 1;
  const severities = ['Critical', 'High', 'Medium', 'Low', 'Info'];
  for (let i = 0; i < count; i++) {
    findings.push({
      id: `${moduleId}-F${String(i + 1).padStart(3, '0')}`,
      module: moduleId,
      severity: severities[Math.floor(Math.random() * severities.length)],
      title: `Finding ${i + 1} for ${moduleId}`,
      confidence: Math.floor(Math.random() * 40) + 60,
      timestamp: new Date().toISOString(),
    });
  }
  return findings;
}
