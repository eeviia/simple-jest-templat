import { InsuranceContract } from '../../src/contracts/InsuranceContract'

describe('InsuranceContract', () => {
  let insurance: InsuranceContract

  beforeEach(() => {
    insurance = new InsuranceContract(256, 'Alex', true, 'health', 1000, 5)
  })

  afterEach(() => {
    insurance.deactivate()
    console.log('InsuranceContract deactivated after test')
  })

  test('calculateTotalPremium should return correct total premium', () => {
    const result = insurance.calculateTotalPremium()
    expect(result).toBe(5000)
  })

  test('fields should be saved correctly', () => {
    expect(insurance.contractId).toBe(256)
    expect(insurance.clientName).toBe('Alex')
    expect(insurance.isActive).toBe(true)
    expect(insurance.insuranceType).toBe('health')
    expect(insurance.premium).toBe(1000)
    expect(insurance.termYears).toBe(5)
  })
})
