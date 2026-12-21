export interface LogoProps {
  className?: string
}

/** OMS лого (тунгалаг дэвсгэртэй, цагаан бичигтэй) — зөвхөн хар хөх дэвсгэр дээр ашиглана. */
export function Logo({ className = '' }: LogoProps) {
  return <img src="/images/oms-logo.webp" alt="OMS" width={408} height={544} className={`h-auto ${className}`} />
}
