import type { SyntheticEvent } from 'react';
import { profile } from '../../data/profile';

const preventAction = (event: SyntheticEvent) => {
  event.preventDefault();
};

export function Portrait({ className = '' }: { className?: string }) {
  return (
    <div
      className={`portrait-protected relative select-none ${className}`}
      onContextMenu={preventAction}
      onDragStart={preventAction}
      onCopy={preventAction}
    >
      <div
        className="absolute -inset-3 border border-accent opacity-40"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
        <picture className="pointer-events-none block h-full w-full select-none">
          <source srcSet={profile.portraitAvif} type="image/avif" />
          <source srcSet={profile.portraitWebp} type="image/webp" />
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={900}
            draggable={false}
            className="pointer-events-none h-full w-full select-none object-cover object-[center_22%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 select-none bg-transparent"
          onContextMenu={preventAction}
          onDragStart={preventAction}
        />
      </div>
    </div>
  );
}
