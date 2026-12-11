interface ImagePlaceholderProps {
  ariaLabel: string;
  caption?: string;
  className?: string;
}

export function ImagePlaceholder({
  ariaLabel,
  caption,
  className = '',
}: ImagePlaceholderProps) {
  return (
    <div
      className={`img-placeholder ${className}`.trim()}
      role="img"
      aria-label={ariaLabel}
    >
      <svg
        className="img-placeholder__icon"
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span className="img-placeholder__label">[SUBSTITUIR COM IMAGEM]</span>
      {caption && <span className="img-placeholder__caption">{caption}</span>}
    </div>
  );
}
