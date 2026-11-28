import React from 'react';

export default function SkeletonCard() {
  return (
    <div className='card card--skeleton' aria-hidden>
      <div className='skeleton skeleton--media' />
      <div className='card__body'>
        <div className='skeleton skeleton--line' />
        <div className='skeleton skeleton--line skeleton--short' />
      </div>
    </div>
  );
}
