import React from 'react';

const Sidebar = ({ activePage, setActivePage, user, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'upload', label: 'Upload video' },
  ];

  return (
    <aside className="sidebar">
      <div>
        <h2 style={{ color: '#8c7ae6', marginBottom: '30px' }}>VideoSync</h2>
        {navItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              padding: '12px 15px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '8px',
              background: activePage === item.id ? '#251f4d' : 'transparent',
              color: activePage === item.id ? '#fff' : '#a09cb8',
            }}
          >
            {item.label}
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: '14px', marginBottom: '12px', color: '#a09cb8' }}>
          Logged in as <strong style={{ color: '#fff' }}>{user?.full_name}</strong>
        </div>
        <button className="btn-outline" style={{ width: '100%' }} onClick={onLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
