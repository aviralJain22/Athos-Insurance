import { useState } from 'react'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import CustomersPage from './CustomersPage'
import './App.css'

export default function App() {
  const [activePage, setActivePage] = useState('Customers')

  return (
    <div className="shell">
      <div className="topbar">
        <div className="brand">
          <span className="brand-athos">ATHOS</span>
          <span className="brand-sub">Insurance Services</span>
        </div>
        <div className="topbar-phone">📞 626-716-9800</div>
      </div>

      <div className="body">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        {activePage === 'Dashboard' ? <Dashboard /> : <CustomersPage />}
      </div>
    </div>
  )
}
