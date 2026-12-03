import { profile } from '../../data/profile';

export function Portrait({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute -inset-3 border border-accent opacity-40"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
        <picture className="block h-full w-full">
          <source srcSet={profile.portraitAvif} type="image/avif" />
          <source srcSet={profile.portraitWebp} type="image/webp" />
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={900}
            className="h-full w-full object-cover object-[center_22%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
