/** Утасны дугаар өөр харилцагч дээр бүртгэлтэй (сүлжээний алдаанаас ялгана). */
export class PhoneTakenError extends Error {
  constructor() {
    super('phone-taken')
    this.name = 'PhoneTakenError'
  }
}
