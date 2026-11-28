import React, { useRef } from 'react';
import Cover from './Cover.jsx';
import useCatalog from '../hooks/useCatalog.js';
import useInView from '../hooks/useInView.js';
import { compact } from '../utils/format.js';
import { ArrowLeft, ArrowRight } from './Icons.jsx';

const TEAMS = [
  {
    name: 'Avengers',
    label: 'Vengadores',
    copy: 'Los héroes más poderosos de la Tierra.',
    query: 'Avengers',
    tone: 'red',
  },
  { name: 'X-Men', label: 'X-Men', copy: 'Mutantes que protegen un mundo que les teme.', query: 'X-Men', tone: 'gold' },
  {
    name: 'Guardians',
    label: 'Guardianes',
    copy: 'Inadaptados con una galaxia que salvar.',
    query: 'Guardians',
    tone: 'violet',
  },
  {
    name: 'Fantastic Four',
    label: 'Los 4 Fantásticos',
    copy: 'La primera familia de Marvel.',
    query: 'Fantastic Four',
    tone: 'blue',
  },
];

export default function Universe({ onOpen, onTeam }) {
  const { items, loading } = useCatalog('character', '');
  const railRef = useRef(null);
  const [ref, visible] = useInView();

  const scroll = (dir) => {
    const rail = railRef.current;
    rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section id='universo' className={`section universe ${visible ? 'is-visible' : ''}`} ref={ref}>
      <div className='container'>
        <div className='section__head'>
          <div>
            <p className='eyebrow eyebrow--red'>Universo</p>
            <h2 className='section__title'>
              Elige tu <em>bando</em>
            </h2>
          </div>
          <p className='section__lead'>Toca un equipo y filtraremos el catálogo por sus historias.</p>
        </div>

        <div className='bento'>
          {TEAMS.map((t, i) => (
            <button
              type='button'
              key={t.name}
              className={`team team--${t.tone}`}
              style={{ '--d': `${i * 90}ms` }}
              onClick={() => onTeam(t.query)}
            >
              <span className='team__index'>0{i + 1}</span>
              <span className='team__name'>{t.label}</span>
              <span className='team__copy'>{t.copy}</span>
              <span className='team__go'>
                Ver cómics <ArrowRight width={16} height={16} />
              </span>
              <span className='team__ghost' aria-hidden>
                {t.name}
              </span>
            </button>
          ))}
        </div>

        <div className='rail-head'>
          <h3>Personajes</h3>
          <div className='rail-head__nav'>
            <button type='button' className='round-btn' onClick={() => scroll(-1)} aria-label='Anterior'>
              <ArrowLeft />
            </button>
            <button type='button' className='round-btn' onClick={() => scroll(1)} aria-label='Siguiente'>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className='rail' ref={railRef}>
          {(loading ? Array.from({ length: 6 }, (_, i) => ({ id: `s${i}`, skeleton: true })) : items).map((c) =>
            c.skeleton ? (
              <div key={c.id} className='hero-card skeleton' />
            ) : (
              <button type='button' key={c.id} className='hero-card' onClick={() => onOpen(c)}>
                <Cover item={c} />
                <span className='hero-card__info'>
                  <strong>{c.title}</strong>
                  <small>{compact(c.comics)} cómics</small>
                </span>
              </button>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
