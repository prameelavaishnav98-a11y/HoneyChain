import React from 'react';

export default function Footer({ setActiveTab, onOpenVerify }) {
  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid var(--border-subtle)',
      padding: '2.5rem 0 2rem',
      backgroundColor: 'rgba(11, 15, 25, 0.95)',
      fontSize: '0.9rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🐝</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF' }}>
                Honey<span style={{ color: 'var(--honey-400)' }}>Chain</span>
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
              Blockchain-Based Honey Traceability & Smart Beekeeping Management System. Guaranteeing 100% pure honey from hive to consumer.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Navigation</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              <span onClick={() => setActiveTab('home')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>Home</span>
              <span onClick={() => setActiveTab('dashboard')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>Beekeeper Dashboard</span>
              <span onClick={() => setActiveTab('monitoring')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>Hive Monitoring</span>
              <span onClick={() => setActiveTab('traceability')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>Honey Traceability</span>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Consumer Tools</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              <span onClick={onOpenVerify} style={{ cursor: 'pointer', color: 'var(--honey-400)', fontWeight: 600 }}>🔍 Verify Honey Batch</span>
              <span onClick={() => setActiveTab('ai')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>AI Purity Analysis</span>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem'
        }}>
          <div>
            © 2026 HoneyChain &bull; Smart India Hackathon (SIH) Prototype
          </div>
          <div>
            Building Trust in Agriculture & Rural Apiculture
          </div>
        </div>
      </div>
    </footer>
  );
}
