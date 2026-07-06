import seedData from './customers.json'

const STORAGE_KEY = 'athos_customers_datasource'

export function loadCustomers() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      return JSON.parse(raw)
    } catch {
      // fall through to seed data on parse failure
    }
  }
  return structuredClone(seedData.customers)
}

export function saveCustomers(customers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers))
}

export function exportCustomersAsJson(customers) {
  return JSON.stringify({ source: seedData.source, customers }, null, 2)
}

export function resetToSeed() {
  localStorage.removeItem(STORAGE_KEY)
  return structuredClone(seedData.customers)
}

export function nextCustId(customers) {
  return customers.reduce((max, c) => Math.max(max, c.custId), 0) + 1
}
