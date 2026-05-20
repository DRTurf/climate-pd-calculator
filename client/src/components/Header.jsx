export default function Header({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'calculator', label: 'Calculator' },
    { id: 'sectors', label: 'Sector Explorer' },
    { id: 'methodology', label: 'Methodology' },
  ];

  return (
    <nav className="nav">
      <div className="nav-logo">
        <div className="nav-logo-icon">PD</div>
        <span className="nav-logo-text">Climate PD Calculator</span>
      </div>
      <div className="nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
