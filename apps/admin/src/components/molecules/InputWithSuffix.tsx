import { Input, type InputProps } from '@/components/atoms/Input'

export interface InputWithSuffixProps extends InputProps {
  /** Баруун талд харагдах нэгж (ж: "₮", "ш") */
  suffix: string
}

export function InputWithSuffix({ suffix, className = '', ...props }: InputWithSuffixProps) {
  return (
    <div className="relative flex w-full items-center">
      <Input className={`pr-10 text-[15px] font-semibold tabular-nums ${className}`} {...props} />
      <span aria-hidden="true" className="pointer-events-none absolute right-3 text-sm text-slate-500">
        {suffix}
      </span>
    </div>
  )
}
