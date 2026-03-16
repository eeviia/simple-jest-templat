import { BaseContract } from './BaseContract'

export class DepositContract extends BaseContract {
  amount: number
  interestRate: number

  constructor(
    contractId: number,
    clientName: string,
    isActive: boolean,
    amount: number,
    interestRate: number,
  ) {
    super(contractId, clientName, isActive)
    this.amount = amount
    this.interestRate = interestRate
  }
  calculateInterest() {
    if (this.interestRate <= 0 || this.amount <= 0) {
      return 0
    }
    return this.amount * this.interestRate
  }
}
