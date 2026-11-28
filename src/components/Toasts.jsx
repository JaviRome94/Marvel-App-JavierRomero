import React from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { CheckIcon, HeartIcon, BoltIcon } from './Icons.jsx';

const ICONS = { success: CheckIcon, love: HeartIcon, info: BoltIcon };

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className='toasts' role='status' aria-live='polite'>
      {toasts.map((t) => {
        const Icon = ICONS[t.tone] || BoltIcon;
        return (
          <div key={t.id} className={`toast toast--${t.tone}`}>
            <Icon width={16} height={16} filled={t.tone === 'love'} />
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}
