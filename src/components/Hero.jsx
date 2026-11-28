import React, { useRef, useState } from 'react';
import video from '../assets/video/Marvel-Studios.mp4';
import Counter from './Counter.jsx';
import { ArrowRight, PlayIcon, PauseIcon, BoltIcon } from './Icons.jsx';

const TITLE = ['UN', 'UNIVERSO', 'DE', 'HÉROES'];

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  // Brillo que sigue al cursor.
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  let letterIndex = 0;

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
          {TITLE.map((word) => (
            <span className={`hero__word ${word === 'HÉROES' ? 'hero__word--accent' : ''}`} key={word} aria-hidden>
              {word.split('').map((ch) => {
                letterIndex += 1;
                return (
                  <span className='hero__letter' style={{ '--i': letterIndex }} key={`${word}-${letterIndex}`}>
                    {ch}
                  </span>
                );
              })}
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
          <div>
            <dt>Cómics</dt>
            <dd>
              <Counter to={56000} suffix='+' />
            </dd>
          </div>
          <div>
            <dt>Personajes</dt>
            <dd>
              <Counter to={1500} suffix='+' />
            </dd>
          </div>
          <div>
            <dt>Años de historia</dt>
            <dd>
              <Counter to={85} />
            </dd>
          </div>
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
