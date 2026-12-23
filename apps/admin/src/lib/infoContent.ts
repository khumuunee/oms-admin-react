import type { EmptyStateContent } from '@oms/shared/types/common'
import type { InfoPageContent } from '@oms/shared/types/info'

// TODO: бодит агуулга ирэхэд `sections`-ийг бөглөнө.
export const PRIVACY_CONTENT: InfoPageContent = { title: 'Нууцлалын бодлого', sections: [] }
export const TERMS_CONTENT: InfoPageContent = { title: 'Үйлчилгээний нөхцөл', sections: [] }
export const HELP_CONTENT: InfoPageContent = { title: 'Тусламж', sections: [] }

export const INFO_PENDING: EmptyStateContent = {
  title: 'Агуулга бэлтгэгдэж байна',
  description: 'Энэ хуудасны мэдээлэл удахгүй нэмэгдэнэ.',
}
