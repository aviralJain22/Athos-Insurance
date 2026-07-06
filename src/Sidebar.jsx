const NAV_ITEMS = [
  { label: 'Dashboard', icon: '▦', navigable: true },
  { label: 'Account', icon: '▤' },
  { label: 'Applications (Apply or Edit)', icon: '✎' },
  { label: 'Quote New Policy', icon: '➕' },
  { label: 'Add Policy (COI)', icon: '➕' },
  { label: 'General Liability Insurance', icon: '⚖' },
  { label: 'Policies', icon: '☷' },
  { label: 'Saved Quotes', icon: '☆' },
  { label: 'Customers', icon: '☷', navigable: true },
  { label: 'Advanced Admin', icon: '⚙' },
  { label: 'User Management', icon: '☷' },
]

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <nav className="sidebar">
      <ul>
        {NAV_ITEMS.map((item) => (
          <li
            key={item.label}
            className={[item.label === activePage ? 'active' : '', item.navigable ? '' : 'disabled'].join(' ')}
            onClick={() => item.navigable && onNavigate(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </li>
        ))}
      </ul>
    </nav>
  )
}
