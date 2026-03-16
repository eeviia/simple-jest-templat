import { LoanContract } from '../../src/contracts/LoanContract'

describe('LoanContract', () => {
  let loan: LoanContract

  beforeEach(() => {
    loan = new LoanContract(256, 'Alex', true, 5000, 500, 10)
  })

  afterEach(() => {
    loan.deactivate()
    console.log('LoanContract deactivated after test')
  })

  test('calculateTotalPayment should return correct total payment', () => {
    const totalPayment = loan.calculateTotalPayment()
    expect(totalPayment).toBe(5000)
  })

  test('fields should be saved correctly', () => {
    expect(loan.contractId).toBe(256)
    expect(loan.clientName).toBe('Alex')
    expect(loan.isActive).toBe(true)
    expect(loan.loanAmount).toBe(5000)
    expect(loan.monthlyPayment).toBe(500)
    expect(loan.loanTermMonths).toBe(10)
  })
})
