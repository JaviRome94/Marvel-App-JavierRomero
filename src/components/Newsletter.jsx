import React, { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { SendIcon } from './Icons.jsx';

export default function Newsletter() {
  const { notify } = useStore();
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      notify('Escribe un correo válido', 'info');
      return;
    }
    setEmail('');
    notify('¡Listo! Te avisaremos de los nuevos lanzamientos', 'success');
  };

  return (
    <section className='newsletter'>
      <div className='container newsletter__inner'>
        <div>
          <h2>
            No te pierdas el <em>próximo número</em>
          </h2>
          <p>Lanzamientos, eventos y joyas de la colección cada semana.</p>
        </div>
        <form onSubmit={submit} className='newsletter__form'>
          <input
            type='email'
            placeholder='tu@correo.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label='Correo electrónico'
          />
          <button type='submit' className='btn btn--primary'>
            Suscribirme <SendIcon width={16} height={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
