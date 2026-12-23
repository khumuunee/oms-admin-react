import { Printer } from 'lucide-react'
import { IconButton } from '@/components/atoms/IconButton'
import { ORDER_SLIP_TEXT } from '@/lib/orderSlip'

export interface PrintSlipButtonProps {
  onClick: () => void
}

/** Захиалгын картын "Падаан хэвлэх" товч. */
export function PrintSlipButton({ onClick }: PrintSlipButtonProps) {
  return (
    <IconButton
      icon={Printer}
      label={ORDER_SLIP_TEXT.printLabel}
      title={ORDER_SLIP_TEXT.printLabel}
      variant="outline"
      size="wide"
      onClick={onClick}
    />
  )
}
