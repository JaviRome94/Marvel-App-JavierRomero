import React from 'react';

const WORDS = [
  'Spider-Man',
  'Iron Man',
  'Black Panther',
  'Thor',
  'Wolverine',
  'Scarlet Witch',
  'Capitán América',
  'Doctor Strange',
  'Hulk',
  'Ms. Marvel',
  'Storm',
  'Black Widow',
];

// Cinta infinita con nombres de héroes.
export default function Marquee({ reverse = false }) {
  const row = [...WORDS, ...WORDS];
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden>
      <div className='marquee__track'>
        {row.map((w, i) => (
          <span key={`${w}-${i}`} className='marquee__item'>
            {w}
            <span className='marquee__star'>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
