import React from 'react';

type AnimePortraitProps = {
  name?: string;
  className?: string;
};

export const AnimePortrait: React.FC<AnimePortraitProps> = ({
  name = 'Moon Knight',
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-center rounded-lg bg-slate-800 text-slate-100 p-3 text-sm font-semibold ${className}`}
      aria-label={name}
    >
      {name}
    </div>
  );
};

export default AnimePortrait;
