import { useMemo } from 'react';

/**
 * AnalogClock — precision-instrument style analog face.
 * Hands use sub-second interpolation (ms) for a smooth continuous
 * sweep rather than a discrete per-second jump.
 */
export default function AnalogClock({ date, size = 180, accent = '#e0a84f' }) {
  const { hourDeg, minuteDeg, secondDeg } = useMemo(() => {
    const h = date.getHours() % 12;
    const m = date.getMinutes();
    const s = date.getSeconds();
    const ms = date.getMilliseconds();

    const secondDeg = (s + ms / 1000) * 6;
    const minuteDeg = (m + s / 60) * 6;
    const hourDeg = (h + m / 60) * 30;

    return { hourDeg, minuteDeg, secondDeg };
  }, [date]);

  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="Analog clock face"
      style={{ overflow: 'visible' }}
    >
      <circle cx="100" cy="100" r="96" fill="#14110d" stroke="#2c2620" strokeWidth="2" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#3a3226" strokeWidth="1" />

      {ticks.map((i) => {
        const isMajor = i % 5 === 0;
        const angle = (i * 6 * Math.PI) / 180;
        const outerR = 86;
        const innerR = isMajor ? 74 : 80;
        const x1 = 100 + outerR * Math.sin(angle);
        const y1 = 100 - outerR * Math.cos(angle);
        const x2 = 100 + innerR * Math.sin(angle);
        const y2 = 100 - innerR * Math.cos(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isMajor ? '#c9a869' : '#4a4033'}
            strokeWidth={isMajor ? 2 : 1}
            strokeLinecap="round"
          />
        );
      })}

      {/* Hour hand */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="58"
        stroke="#e8e2d5"
        strokeWidth="4"
        strokeLinecap="round"
        transform={`rotate(${hourDeg} 100 100)`}
      />
      {/* Minute hand */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="36"
        stroke="#e8e2d5"
        strokeWidth="2.5"
        strokeLinecap="round"
        transform={`rotate(${minuteDeg} 100 100)`}
      />
      {/* Second hand */}
      <line
        x1="100"
        y1="112"
        x2="100"
        y2="30"
        stroke={accent}
        strokeWidth="1.25"
        strokeLinecap="round"
        transform={`rotate(${secondDeg} 100 100)`}
        style={{ transition: 'none' }}
      />
      <circle cx="100" cy="100" r="4.5" fill={accent} />
      <circle cx="100" cy="100" r="1.5" fill="#14110d" />
    </svg>
  );
}
