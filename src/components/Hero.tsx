import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import video from '@/assets/video/Marvel-Studios.mp4';
import { Counter } from './Counter';
import { ArrowRight, BoltIcon, PauseIcon, PlayIcon } from './Icons';

// Índice global de cada letra para escalonar la animación (calculado una vez).
const TITLE = ['UN', 'UNIVERSO', 'DE', 'HÉROES'].reduce<{ word: string; start: number }[]>((acc, word) => {
  const prev = acc.at(-1);
  return [...acc, { word, start: prev ? prev.start + prev.word.length : 0 }];
}, []);

const STATS = [
  { label: 'Cómics', to: 56000, suffix: '+' },
  { label: 'Personajes', to: 1500, suffix: '+' },
  { label: 'Años de historia', to: 85, suffix: '' },
];

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
    setPlaying(!v.paused);
  };

  // Brillo que sigue al cursor mediante variables CSS (sin re-renderizar).
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section id='inicio' className='hero' onMouseMove={onMove}>
      <video ref={videoRef} className='hero__video' src={video} autoPlay loop muted playsInline />
      <div className='hero__shade' />
      <div className='hero__glow' />
      <div className='hero__grain' />

      <div className='hero__content'>
        <p className='eyebrow'>
          <BoltIcon width={14} height={14} /> Más de 80 años de historias
        </p>
        <h1 className='hero__title' aria-label='Un universo de héroes'>
          {TITLE.map(({ word, start }) => (
            <span className={`hero__word ${word === 'HÉROES' ? 'hero__word--accent' : ''}`} key={word} aria-hidden>
              {[...word].map((ch, i) => (
                <span className='hero__letter' style={{ '--i': start + i + 1 } as CSSProperties} key={i}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className='hero__lead'>
          Descubre cómics legendarios, conoce a los personajes que los protagonizan y arma tu propia colección. Guarda
          tus favoritos y llévalos al carrito en un clic.
        </p>
        <div className='hero__cta'>
          <a href='#catalogo' className='btn btn--primary'>
            Explorar cómics <ArrowRight width={18} height={18} />
          </a>
          <a href='#universo' className='btn btn--ghost'>
            Conocer personajes
          </a>
        </div>

        <dl className='hero__stats'>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <Counter to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <button
        type='button'
        className='hero__play'
        onClick={toggle}
        aria-label={playing ? 'Pausar video' : 'Reproducir video'}
      >
        {playing ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
      </button>
      <a href='#destacados' className='hero__scroll' aria-label='Bajar'>
        <span />
      </a>
    </section>
  );
}
