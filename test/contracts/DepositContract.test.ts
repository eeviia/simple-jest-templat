import { DepositContract } from '../../src/contracts/DepositContract'

describe('DepositContract', () => {
  let deposit: DepositContract

  beforeEach(() => {
    deposit = new DepositContract(256, 'Alex', true, 500, 0.05)
  })

  afterEach(() => {
    deposit.deactivate()
    console.log('DepositContract deactivated after test')
  })

  test('fields should be saved correctly', () => {
    expect(deposit.amount).toBe(500)
    expect(deposit.interestRate).toBe(0.05)
    expect(deposit.contractId).toBe(256)
    expect(deposit.clientName).toBe('Alex')
    expect(deposit.isActive).toBe(true)
  })

  test('interest should be calculated correctly', () => {
    expect(deposit.calculateInterest()).toBe(25)
  })

  test('should expect 0 with minus amount', () => {
    deposit = new DepositContract(256, 'Alex', true, -500, 0.05)
    expect(deposit.calculateInterest()).toBe(0)
  })
})
