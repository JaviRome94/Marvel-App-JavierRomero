import { useState } from 'react';
import type { CatalogItem } from '@/types';
import { hashString, initials } from '@/utils/format';

const PALETTES = [
  ['#e62429', '#5b0a12', '#ffd23f'],
  ['#1f4fd8', '#0b1747', '#ff4d6d'],
  ['#7b2cbf', '#240046', '#ffbe0b'],
  ['#00a6a6', '#03303a', '#f72585'],
  ['#ff7b00', '#4a1600', '#4cc9f0'],
  ['#2b9348', '#0b2a16', '#ffea00'],
  ['#d00000', '#1a0000', '#fca311'],
  ['#3a0ca3', '#10002b', '#4cc9f0'],
] as const;

const DISPLAY = 'Bebas Neue, Impact, sans-serif';

/** Rayos de "explosión" estilo cómic, calculados una sola vez. */
const RAYS = Array.from({ length: 18 }, (_, i) => {
  const a1 = (i / 18) * Math.PI * 2;
  const a2 = a1 + Math.PI / 36;
  const p = (a: number) => `${150 + Math.cos(a) * 520} ${200 + Math.sin(a) * 520}`;
  return `M150 200 L${p(a1)} L${p(a2)}Z`;
}).join(' ');

function wrap(text: string, max: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.replace(/:/g, '').split(/\s+/)) {
    if (`${line} ${word}`.trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = `${line} ${word}`.trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

type CoverProps = { item: CatalogItem; className?: string; bare?: boolean; large?: boolean };

/** Portada generativa estilo cómic, única y estable para cada título. */
function GeneratedCover({ item, bare = false }: Omit<CoverProps, 'className' | 'large'>) {
  const seed = hashString(item.id + item.title);
  const [c1, c2, accent] = PALETTES[seed % PALETTES.length]!;
  const uid = `c${seed}`;
  const isChar = item.kind === 'character';
  const lines = wrap(isChar ? item.title : item.title.replace(/#\d+.*$/, '').trim(), 13);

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
      <path d={RAYS} fill='#fff' opacity='.07' />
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
        fontFamily={DISPLAY}
        fontSize={isChar ? 110 : 96}
        fill={isChar ? '#fff' : c2}
        opacity={isChar ? 0.95 : 0.9}
      >
        {initials(item.title)}
      </text>
      <rect width='300' height='450' fill={`url(#${uid}v)`} />
      {item.kind === 'comic' && !bare && (
        <g>
          <rect x='0' y='0' width='118' height='38' fill='#e62429' />
          <text x='12' y='29' fontFamily={DISPLAY} fontSize='28' fill='#fff' letterSpacing='1'>
            COMICS
          </text>
          {item.issue && (
            <text x='286' y='28' textAnchor='end' fontFamily={DISPLAY} fontSize='26' fill='#fff'>
              #{item.issue}
            </text>
          )}
          {item.year && (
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
        </g>
      )}
      {lines.map((line, i) => (
        <text
          key={line}
          x='18'
          y={450 - 22 - (lines.length - 1 - i) * 40}
          fontFamily={DISPLAY}
          fontSize='44'
          fill='#fff'
          stroke='#000'
          strokeWidth='1.5'
          paintOrder='stroke'
          letterSpacing='.5'
        >
          {line.toUpperCase()}
        </text>
      ))}
    </svg>
  );
}

export function Cover({ item, className = '', bare = false, large = false }: CoverProps) {
  const [failed, setFailed] = useState(false);
  const src = large && item.kind === 'character' ? (item.imageLarge ?? item.image) : item.image;
  return (
    <div className={`cover ${className}`}>
      {src && !failed ? (
        <img src={src} alt={item.title} loading='lazy' decoding='async' onError={() => setFailed(true)} />
      ) : (
        <GeneratedCover item={item} bare={bare} />
      )}
    </div>
  );
}
