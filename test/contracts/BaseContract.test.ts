import { BaseContract } from '../../src/contracts/BaseContract'

describe('BaseContract', () => {
  let contract: BaseContract

  beforeEach(() => {
    contract = new BaseContract(256, 'Alex', true)
  })

  afterEach(() => {
    contract.deactivate()
    console.log('Contract deactivated after test')
  })

  test('fields should be saved correctly', () => {
    expect(contract.contractId).toBe(256)
    expect(contract.clientName).toBe('Alex')
    expect(contract.isActive).toBe(true)
  })

  test('activate should change status to true', () => {
    contract.activate()
    expect(contract.isActive).toBe(true)
  })

  test('deactivate should change status to false', () => {
    contract.deactivate()
    expect(contract.isActive).toBe(false)
  })
})
