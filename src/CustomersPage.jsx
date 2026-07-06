import { useEffect, useMemo, useState } from 'react'
import { loadCustomers, saveCustomers, exportCustomersAsJson, resetToSeed, nextCustId } from './data/storage'
import CustomerForm from './CustomerForm'
import Pagination from './Pagination'

export default function CustomersPage() {
  const [customers, setCustomers] = useState(loadCustomers)
  const [search, setSearch] = useState('')
  const [editingCustId, setEditingCustId] = useState(undefined)
  const [showAddForm, setShowAddForm] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(
      (c) =>
        c.contactName.toLowerCase().includes(q) ||
        c.policyHolder.toLowerCase().includes(q) ||
        String(c.custId).includes(q) ||
        c.policies.some((p) => p.policyNumber.toLowerCase().includes(q))
    )
  }, [customers, search])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))

  useEffect(() => {
    setPage(1)
  }, [search, pageSize])

  useEffect(() => {
    if (page > pageCount) setPage(pageCount)
  }, [pageCount, page])

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  function persist(next) {
    setCustomers(next)
    saveCustomers(next)
  }

  function handleAdd(customer) {
    const next = [...customers, { ...customer, custId: nextCustId(customers) }]
    persist(next)
    setShowAddForm(false)
  }

  function handleUpdate(customer) {
    const next = customers.map((c) => (c.custId === customer.custId ? customer : c))
    persist(next)
    setEditingCustId(undefined)
  }

  function handleDelete(custId) {
    if (!confirm('Delete this customer?')) return
    persist(customers.filter((c) => c.custId !== custId))
  }

  function handleReset() {
    if (!confirm('Reset all data back to the original seed data? This discards local changes.')) return
    setCustomers(resetToSeed())
  }

  function handleExport() {
    const blob = new Blob([exportCustomersAsJson(customers)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'customers.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const editingCustomer = customers.find((c) => c.custId === editingCustId)

  return (
    <main className="content">
      <h1>CUSTOMERS</h1>
      <div className="banner">
        Warning: You have been logged out of all customer accounts. This resets your "Ghosting" of customers.
      </div>

      {showAddForm && <CustomerForm onSave={handleAdd} onCancel={() => setShowAddForm(false)} />}

      {editingCustomer && (
        <CustomerForm
          initialCustomer={editingCustomer}
          onSave={handleUpdate}
          onCancel={() => setEditingCustId(undefined)}
        />
      )}

      <div className="controls-row">
        <div className="source-group">
          <label>Source:</label>
          <select defaultValue="Agape Media Group">
            <option>Agape Media Group</option>
          </select>
          <button className="primary-btn" onClick={() => setShowAddForm(true)}>
            Customer Policy Creation
          </button>
        </div>

        <div className="search-group">
          <label>Search :</label>
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Cust id</th>
              <th>Contact Name</th>
              <th>Contact Info</th>
              <th>Policy Dates</th>
              <th>PolicyHolder</th>
              <th>Policy Types</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((c) => (
              <tr key={c.custId}>
                <td>{c.custId}</td>
                <td className="link-cell">{c.contactName}</td>
                <td>
                  <div className="link-cell">{c.contactInfo.email}</div>
                  <div>{c.contactInfo.phone}</div>
                </td>
                <td>
                  {c.policies.map((p, i) => (
                    <div key={i}>
                      {p.startDate ?? '—'} - {p.endDate ?? '—'}
                    </div>
                  ))}
                </td>
                <td>{c.policyHolder}</td>
                <td>
                  {c.policies.map((p, i) => (
                    <div key={i}>{p.policyType}</div>
                  ))}
                </td>
                <td>
                  {c.policies.map((p, i) => (
                    <div key={i}>
                      Policy {p.policyNumber} - {p.status}
                      {p.statusDate ? ` [${p.statusDate}]` : ''}
                    </div>
                  ))}
                </td>
                <td className="actions">
                  <button onClick={() => setEditingCustId(c.custId)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(c.custId)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {pageItems.length === 0 && (
              <tr>
                <td colSpan={8} className="empty-row">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        totalItems={filtered.length}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />

      <div className="footer-actions">
        <button onClick={handleExport}>Export JSON</button>
        <button className="danger" onClick={handleReset}>
          Reset Data
        </button>
      </div>
    </main>
  )
}
