import { profile } from '../../data/profile';

export function Portrait({ className = '' }: { className?: string }) {
  const preventImageSaveMenu = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
  };

  const preventImageDrag = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute -inset-3 border border-accent opacity-40"
        aria-hidden="true"
      />
      <div
        className="relative aspect-[4/5] overflow-hidden border border-line bg-surface"
        onContextMenu={preventImageSaveMenu}
        onDragStart={preventImageDrag}
      >
        <picture className="block h-full w-full">
          <source srcSet={profile.portraitAvif} type="image/avif" />
          <source srcSet={profile.portraitWebp} type="image/webp" />
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={900}
            className="portrait-image-protected h-full w-full object-cover object-[center_22%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            onContextMenu={preventImageSaveMenu}
            onDragStart={preventImageDrag}
          />
        </picture>
      </div>
    </div>
  );
}
