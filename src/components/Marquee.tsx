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

/** Cinta infinita con nombres de héroes (la lista se duplica para el bucle). */
export function Marquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden>
      <div className='marquee__track'>
        {[...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className='marquee__item'>
            {w}
            <span className='marquee__star'>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
