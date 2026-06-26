import React from 'react';

export default function ThreatBadge({ severity, children }) {
  const cls = `badge badge-${(severity || 'info').toLowerCase()}`;
  return <span className={cls}>{children || severity}</span>;
}
