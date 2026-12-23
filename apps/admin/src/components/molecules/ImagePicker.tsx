import { Camera } from 'lucide-react'

export interface ImagePickerProps {
  id: string
  /** Одоогийн зураг. Хоосон бол "оруулах" төлөв харагдана. */
  imageUrl: string
  alt: string
  onSelect: (file: File) => void
  emptyLabel: string
  emptyHint: string
  changeLabel: string
  changeHint: string
  className?: string
}

export function ImagePicker({
  id,
  imageUrl,
  alt,
  onSelect,
  emptyLabel,
  emptyHint,
  changeLabel,
  changeHint,
  className = '',
}: ImagePickerProps) {
  const hasImage = imageUrl !== ''

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <label
        htmlFor={id}
        className={`relative flex size-30 cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-xl bg-white p-2 text-center transition-colors duration-150 ease-out hover:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600 ${
          hasImage ? 'border border-slate-200' : 'border-2 border-dashed border-slate-400 hover:bg-slate-100'
        }`}
      >
        <input
          id={id}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onSelect(file)
            e.target.value = ''
          }}
        />
        {hasImage ? (
          <>
            <img src={imageUrl} alt={alt} className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-slate-900/65 py-1 text-[11px] leading-[14px] font-medium text-white">
              {changeLabel}
            </span>
          </>
        ) : (
          <>
            <Camera size={24} aria-hidden="true" className="text-blue-600" />
            <span className="text-xs leading-tight font-medium text-slate-900">{emptyLabel}</span>
          </>
        )}
      </label>
      <p className="text-center text-xs text-slate-500">{hasImage ? changeHint : emptyHint}</p>
    </div>
  )
}
