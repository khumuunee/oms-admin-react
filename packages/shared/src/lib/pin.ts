export const PIN_LENGTH = 4

/** PIN солих форм: admin, buyer-т ижил. */
export const CHANGE_PIN_TEXT = {
  title: 'PIN солих',
  current: 'Одоогийн PIN код',
  currentHint: 'Таныг мөн эсэхийг баталгаажуулна',
  next: 'Шинэ PIN код',
  nextHint: 'Бусдад таагдахааргүй 4 оронтой тоо сонгоно уу',
  nextLabel: 'Шинэ код',
  confirm: 'Шинэ код давтах',
  submit: 'Хадгалах',
  submitting: 'Хадгалж байна...',
  success: 'PIN код амжилттай солигдлоо',
  incomplete: '4 оронтой PIN код оруулна уу.',
  same: 'Шинэ PIN код одоогийнхоос өөр байх ёстой.',
  mismatch: 'Шинэ PIN код таарахгүй байна.',
} as const
