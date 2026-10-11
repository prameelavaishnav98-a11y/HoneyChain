import React from 'react';

export default function Navbar({ activeTab, setActiveTab, onOpenVerify, onOpenLogin, isConnected }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Beekeeper Dashboard' },
    { id: 'monitoring', label: 'Hive Monitoring' },
    { id: 'batches', label: 'Honey Batches' },
    { id: 'traceability', label: 'Traceability' },
    { id: 'ai', label: 'AI Insights' },
    { id: 'verify', label: 'Consumer Verification' }
  ];

  return (
    <header style={{
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      backgroundColor: 'rgba(11, 15, 25, 0.92)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '0.85rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            fontSize: '1.8rem',
            lineHeight: '1',
            filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.5))'
          }}>
            🐝
          </div>
          <div>
            <span style={{ fontSize: '1.45rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#FFFFFF' }}>
              Honey<span style={{ color: 'var(--honey-400)' }}>Chain</span>
            </span>
            <span style={{
              display: 'inline-block',
              marginLeft: '0.6rem',
              padding: '0.15rem 0.5rem',
              borderRadius: '0.25rem',
              fontSize: '0.65rem',
              fontWeight: 700,
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              color: 'var(--honey-400)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              letterSpacing: '0.05em'
            }}>
              SIH 2026
            </span>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls & System Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.75rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)'
          }}>
            <span className={`pulse-dot ${isConnected ? 'online' : ''}`}></span>
            <span>{isConnected ? 'System Live' : 'Network Ready'}</span>
          </div>

          <button 
            onClick={onOpenVerify}
            className="btn-primary"
            style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
          >
            🔍 Verify Honey
          </button>

          <button 
            onClick={onOpenLogin}
            className="btn-secondary"
            style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
          >
            🔑 Beekeeper Portal
          </button>
        </div>
      </div>
    </header>
  );
}
