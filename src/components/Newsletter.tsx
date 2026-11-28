import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useStore } from '@/store/context';
import { wait } from '@/utils/format';
import { SendIcon } from './Icons';

type State = { status: 'idle' | 'error' | 'success'; message?: string };

export function Newsletter() {
  const { notify } = useStore();

  // React 19: useActionState gestiona el envío, el estado y el "pending" del formulario.
  const [state, formAction] = useActionState<State, FormData>(
    async (_prev, formData) => {
      const email = String(formData.get('email') ?? '').trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return { status: 'error', message: 'Escribe un correo válido' };
      await wait(800);
      notify('¡Listo! Te avisaremos de los nuevos lanzamientos', 'success');
      return { status: 'success' };
    },
    { status: 'idle' },
  );

  return (
    <section className='newsletter'>
      <div className='container newsletter__inner'>
        <div>
          <h2>
            No te pierdas el <em>próximo número</em>
          </h2>
          <p>Lanzamientos, eventos y joyas de la colección cada semana.</p>
        </div>
        <form action={formAction} className='newsletter__form' noValidate>
          <input
            type='email'
            name='email'
            placeholder='tu@correo.com'
            aria-label='Correo electrónico'
            aria-invalid={state.status === 'error'}
            aria-describedby='newsletter-msg'
          />
          <SubmitButton />
          <p id='newsletter-msg' className='newsletter__msg' aria-live='polite'>
            {state.message}
          </p>
        </form>
      </div>
    </section>
  );
}

/** useFormStatus lee el estado del <form> padre sin pasar props. */
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type='submit' className='btn btn--primary' disabled={pending}>
      {pending ? 'Enviando…' : 'Suscribirme'} <SendIcon width={16} height={16} />
    </button>
  );
}
