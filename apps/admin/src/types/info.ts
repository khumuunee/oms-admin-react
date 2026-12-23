export interface InfoSection {
  title: string
  body: string
}

export interface InfoPageContent {
  title: string
  /** Хоосон бол "Агуулга бэлтгэгдэж байна" гэж харагдана. */
  sections: InfoSection[]
}
