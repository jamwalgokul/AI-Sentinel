import crypto from 'crypto';

class AuditLogger {
  constructor() {
    this.chain = [];
    this.lastHash = '0'.repeat(64);
  }

  log(event) {
    const entry = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      previousHash: this.lastHash,
      event,
    };
    const content = JSON.stringify(entry);
    entry.hash = crypto.createHash('sha256').update(content).digest('hex');
    this.lastHash = entry.hash;
    this.chain.push(entry);
    return entry;
  }

  verifyChain() {
    for (let i = 1; i < this.chain.length; i++) {
      if (this.chain[i].previousHash !== this.chain[i - 1].hash) {
        return { valid: false, brokenAt: i, entry: this.chain[i] };
      }
    }
    return { valid: true, length: this.chain.length };
  }

  getChain() { return this.chain; }
  getLength() { return this.chain.length; }
}

export default new AuditLogger();
