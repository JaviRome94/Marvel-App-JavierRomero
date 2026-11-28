type Column = { title: string; links: [label: string, href: string][] };

const COLUMNS: Column[] = [
  {
    title: 'Explorar',
    links: [
      ['Inicio', '#inicio'],
      ['Destacados', '#destacados'],
      ['Catálogo', '#catalogo'],
      ['Universo', '#universo'],
    ],
  },
  {
    title: 'Marvel',
    links: [
      ['Marvel.com', 'https://www.marvel.com'],
      ['API de Marvel', 'https://developer.marvel.com'],
      ['Películas', 'https://www.marvel.com/movies'],
      ['Cómics', 'https://www.marvel.com/comics'],
    ],
  },
  {
    title: 'Ayuda',
    links: [
      ['Preguntas frecuentes', '#'],
      ['Envíos', '#'],
      ['Devoluciones', '#'],
      ['Métodos de pago', '#'],
    ],
  },
];

const SOCIAL = [
  {
    label: 'GitHub',
    href: 'https://github.com/JaviRome94',
    d: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/marvel',
    d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM17.5 5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/marvel',
    d: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z',
  },
];

export function Footer() {
  return (
    <footer className='footer'>
      <div className='container'>
        <div className='footer__top'>
          <div className='footer__brand'>
            <a href='#inicio' className='brand'>
              <span className='brand__block'>MARVEL</span>
              <span className='brand__sub'>
                Comics
                <br />
                Vault
              </span>
            </a>
            <p>Un proyecto de fans para explorar el universo Marvel, hecho con React y la API pública de Marvel.</p>
            <div className='social'>
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target='_blank' rel='noreferrer' aria-label={s.label}>
                  <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden>
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className='footer__col'>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className='footer__bottom'>
          <span>© {new Date().getFullYear()} Javier Romero · Proyecto educativo sin fines comerciales.</span>
          <span>Datos proporcionados por Marvel. © Marvel</span>
        </div>
      </div>
      <div className='footer__mega' aria-hidden>
        EXCELSIOR!
      </div>
    </footer>
  );
}
