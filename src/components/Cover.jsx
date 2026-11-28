import React, { useState } from 'react';
import { hashString } from '../utils/format.js';

const PALETTES = [
  ['#e62429', '#5b0a12', '#ffd23f'],
  ['#1f4fd8', '#0b1747', '#ff4d6d'],
  ['#7b2cbf', '#240046', '#ffbe0b'],
  ['#00a6a6', '#03303a', '#f72585'],
  ['#ff7b00', '#4a1600', '#4cc9f0'],
  ['#2b9348', '#0b2a16', '#ffea00'],
  ['#d00000', '#1a0000', '#fca311'],
  ['#3a0ca3', '#10002b', '#4cc9f0'],
];

function wrap(text, max) {
  const words = text.replace(/[#:]/g, (m) => (m === ':' ? '' : m)).split(/\s+/);
  const lines = [];
  let line = '';
  words.forEach((w) => {
    if (`${line} ${w}`.trim().length > max && line) {
      lines.push(line);
      line = w;
    } else line = `${line} ${w}`.trim();
  });
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

// Portada generativa estilo cómic, única para cada título.
function GeneratedCover({ item, bare }) {
  const seed = hashString(item.id + item.title);
  const [c1, c2, accent] = PALETTES[seed % PALETTES.length];
  const uid = `c${seed}`;
  const isChar = item.kind === 'character';
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a1 = (i / 18) * Math.PI * 2;
    const a2 = a1 + Math.PI / 36;
    const cx = 150;
    const cy = 200;
    return `M${cx} ${cy} L${cx + Math.cos(a1) * 520} ${cy + Math.sin(a1) * 520} L${cx + Math.cos(a2) * 520} ${cy + Math.sin(a2) * 520}Z`;
  }).join(' ');
  const initials = item.title
    .replace(/[^A-Za-zÀ-ÿ\s-]/g, '')
    .split(/[\s-]+/)
    .filter((w) => w && !/^(the|of|el|la|los|las)$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const lines = wrap(isChar ? item.title : item.title.replace(/#\d+.*$/, '').trim(), 13);
  const issue = item.issue ? `#${item.issue}` : '';

  return (
    <svg
      className='cover-svg'
      viewBox='0 0 300 450'
      preserveAspectRatio='xMidYMid slice'
      role='img'
      aria-label={item.title}
    >
      <defs>
        <linearGradient id={`${uid}g`} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor={c1} />
          <stop offset='1' stopColor={c2} />
        </linearGradient>
        <pattern id={`${uid}d`} width='8' height='8' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'>
          <circle cx='4' cy='4' r='1.4' fill='#000' opacity='.35' />
        </pattern>
        <radialGradient id={`${uid}v`} cx='.5' cy='.45' r='.75'>
          <stop offset='.55' stopColor='#000' stopOpacity='0' />
          <stop offset='1' stopColor='#000' stopOpacity='.65' />
        </radialGradient>
      </defs>
      <rect width='300' height='450' fill={`url(#${uid}g)`} />
      <path d={rays} fill='#fff' opacity='.07' />
      <rect width='300' height='450' fill={`url(#${uid}d)`} />
      {isChar ? (
        <g>
          <circle cx='150' cy='190' r='96' fill='none' stroke={accent} strokeWidth='3' opacity='.8' />
          <circle
            cx='150'
            cy='190'
            r='118'
            fill='none'
            stroke='#fff'
            strokeWidth='1'
            opacity='.25'
            strokeDasharray='4 8'
          />
        </g>
      ) : (
        <polygon
          points='150,70 178,160 270,165 196,220 222,310 150,258 78,310 104,220 30,165 122,160'
          fill={accent}
          opacity='.9'
        />
      )}
      <text
        x='150'
        y={isChar ? 228 : 236}
        textAnchor='middle'
        fontFamily='Bebas Neue, Impact, sans-serif'
        fontSize={isChar ? 110 : 96}
        fill={isChar ? '#fff' : c2}
        opacity={isChar ? 0.95 : 0.9}
      >
        {initials}
      </text>
      <rect width='300' height='450' fill={`url(#${uid}v)`} />
      {!isChar && !bare && (
        <g>
          <rect x='0' y='0' width='118' height='38' fill='#e62429' />
          <text x='12' y='29' fontFamily='Bebas Neue, Impact, sans-serif' fontSize='28' fill='#fff' letterSpacing='1'>
            COMICS
          </text>
          <text x='286' y='28' textAnchor='end' fontFamily='Bebas Neue, Impact, sans-serif' fontSize='26' fill='#fff'>
            {issue}
          </text>
        </g>
      )}
      {lines.map((l, i) => (
        <text
          key={l}
          x='18'
          y={450 - 22 - (lines.length - 1 - i) * 40}
          fontFamily='Bebas Neue, Impact, sans-serif'
          fontSize='44'
          fill='#fff'
          stroke='#000'
          strokeWidth='1.5'
          paintOrder='stroke'
          letterSpacing='.5'
        >
          {l.toUpperCase()}
        </text>
      ))}
      {item.year && !isChar && !bare && (
        <text
          x='286'
          y='60'
          textAnchor='end'
          fontFamily='Manrope, sans-serif'
          fontWeight='800'
          fontSize='13'
          fill='#fff'
          opacity='.85'
        >
          {item.year}
        </text>
      )}
    </svg>
  );
}

export default function Cover({ item, className = '', bare = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`cover ${className}`}>
      {item.image && !failed ? (
        <img src={item.image} alt={item.title} loading='lazy' decoding='async' onError={() => setFailed(true)} />
      ) : (
        <GeneratedCover item={item} bare={bare} />
      )}
    </div>
  );
}
