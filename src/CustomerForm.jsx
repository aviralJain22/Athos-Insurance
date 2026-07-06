import { useState } from 'react'

const emptyPolicy = () => ({
  policyNumber: '',
  policyType: 'IM',
  status: 'NEW BUSINESS',
  startDate: '',
  endDate: '',
})

export default function CustomerForm({ initialCustomer, onSave, onCancel }) {
  const [customer, setCustomer] = useState(
    initialCustomer ?? {
      custId: null,
      contactName: '',
      contactInfo: { email: '', phone: '' },
      policyHolder: '',
      policies: [emptyPolicy()],
    }
  )

  function updateField(field, value) {
    setCustomer((c) => ({ ...c, [field]: value }))
  }

  function updateContactInfo(field, value) {
    setCustomer((c) => ({ ...c, contactInfo: { ...c.contactInfo, [field]: value } }))
  }

  function updatePolicy(index, field, value) {
    setCustomer((c) => {
      const policies = [...c.policies]
      policies[index] = { ...policies[index], [field]: value }
      return { ...c, policies }
    })
  }

  function addPolicy() {
    setCustomer((c) => ({ ...c, policies: [...c.policies, emptyPolicy()] }))
  }

  function removePolicy(index) {
    setCustomer((c) => ({ ...c, policies: c.policies.filter((_, i) => i !== index) }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave(customer)
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <h2>{initialCustomer ? 'Edit Customer' : 'Add Customer'}</h2>

      <label>
        Contact Name
        <input
          required
          value={customer.contactName}
          onChange={(e) => updateField('contactName', e.target.value)}
        />
      </label>

      <label>
        Policy Holder
        <input
          required
          value={customer.policyHolder}
          onChange={(e) => updateField('policyHolder', e.target.value)}
        />
      </label>

      <div className="row">
        <label>
          Email
          <input
            type="email"
            value={customer.contactInfo.email}
            onChange={(e) => updateContactInfo('email', e.target.value)}
          />
        </label>
        <label>
          Phone
          <input
            value={customer.contactInfo.phone}
            onChange={(e) => updateContactInfo('phone', e.target.value)}
          />
        </label>
      </div>

      <h3>Policies</h3>
      {customer.policies.map((p, i) => (
        <div className="policy-row" key={i}>
          <input
            placeholder="Policy #"
            value={p.policyNumber}
            onChange={(e) => updatePolicy(i, 'policyNumber', e.target.value)}
          />
          <input
            placeholder="Type"
            value={p.policyType}
            onChange={(e) => updatePolicy(i, 'policyType', e.target.value)}
          />
          <select value={p.status} onChange={(e) => updatePolicy(i, 'status', e.target.value)}>
            <option>NEW BUSINESS</option>
            <option>RENEWAL</option>
            <option>NEW-QUOTED</option>
            <option>RENEWAL-QUOTED</option>
          </select>
          <input
            placeholder="Start Date"
            value={p.startDate ?? ''}
            onChange={(e) => updatePolicy(i, 'startDate', e.target.value)}
          />
          <input
            placeholder="End Date"
            value={p.endDate ?? ''}
            onChange={(e) => updatePolicy(i, 'endDate', e.target.value)}
          />
          <button type="button" className="danger" onClick={() => removePolicy(i)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={addPolicy}>
        + Add Policy
      </button>

      <div className="form-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
