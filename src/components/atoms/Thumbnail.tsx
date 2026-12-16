export interface ThumbnailProps {
  src: string
  alt: string
  dimmed?: boolean
  className?: string
}

/** Хэмжээг `className`-аар өөрчилнө (ж: `size-[60px] md:size-20`). */
export function Thumbnail({ src, alt, dimmed = false, className = 'size-[60px]' }: ThumbnailProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`shrink-0 rounded-lg border border-slate-200 bg-slate-100 object-cover ${dimmed ? 'opacity-75' : ''} ${className}`}
    />
  )
}
