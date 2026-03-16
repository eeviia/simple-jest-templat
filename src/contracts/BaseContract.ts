export class BaseContract {
  contractId: number
  clientName: string
  isActive: boolean

  constructor(contactId: number, clientName: string, isActive: boolean) {
    this.contractId = contactId
    this.clientName = clientName
    this.isActive = isActive
  }
  activate() {
    this.isActive = true
  }
  deactivate() {
    this.isActive = false
  }
}
