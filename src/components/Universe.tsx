import { Suspense, use, useRef, type CSSProperties } from 'react';
import { getCatalogPage } from '@/api/marvel';
import { useInView } from '@/hooks/useInView';
import type { CatalogItem } from '@/types';
import { ALIGNMENT_LABEL } from '@/utils/format';
import { Cover } from './Cover';
import { ArrowLeft, ArrowRight } from './Icons';

const TEAMS = [
  { name: 'Avengers', label: 'Vengadores', copy: 'Los héroes más poderosos de la Tierra.', tone: 'red' },
  { name: 'X-Men', label: 'X-Men', copy: 'Mutantes que protegen un mundo que les teme.', tone: 'gold' },
  { name: 'Guardians', label: 'Guardianes', copy: 'Inadaptados con una galaxia que salvar.', tone: 'violet' },
  { name: 'Fantastic Four', label: 'Los 4 Fantásticos', copy: 'La primera familia de Marvel.', tone: 'blue' },
] as const;

type UniverseProps = { onOpen: (item: CatalogItem) => void; onTeam: (query: string) => void };

export function Universe({ onOpen, onTeam }: UniverseProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [ref, visible] = useInView<HTMLElement>();

  const scroll = (dir: number) => {
    const rail = railRef.current;
    rail?.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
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
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
              onClick={() => onTeam(t.name)}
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
          <Suspense
            fallback={Array.from({ length: 6 }, (_, i) => (
              <div key={i} className='hero-card skeleton' />
            ))}
          >
            <CharacterRail onOpen={onOpen} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function CharacterRail({ onOpen }: Pick<UniverseProps, 'onOpen'>) {
  const { items } = use(getCatalogPage('character', ''));
  return items.map((c) => (
    <button type='button' key={c.id} className='hero-card' onClick={() => onOpen(c)}>
      <Cover item={c} />
      <span className='hero-card__info'>
        <strong>{c.title}</strong>
        {c.kind === 'character' && (
          <small>
            {ALIGNMENT_LABEL[c.alignment]} · {c.power} de poder
          </small>
        )}
      </span>
    </button>
  ));
}
