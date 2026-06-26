import React, { useState, useEffect } from 'react';
import { scoreToColor } from '../utils/formatters';

export default function ScoreGauge({ score = 0, size = 180, label = 'Score', maxScore = 100 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [score]);

  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = animatedScore / maxScore;
  const dashOffset = circumference * (1 - pct);
  const color = scoreToColor(animatedScore);

  return (
    <div className="score-gauge-container">
      <div className="score-gauge" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`}>
          <circle className="score-gauge-bg" cx={size / 2} cy={size / 2} r={radius} />
          <circle
            className="score-gauge-fill"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="score-gauge-value">
          <div className="score-gauge-number" style={{ color }}>{animatedScore}</div>
          <div className="score-gauge-label">{label}</div>
        </div>
      </div>
    </div>
  );
}
