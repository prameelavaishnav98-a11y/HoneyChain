import React from 'react';

export default function Hero({ onOpenVerify, onOpenLogin, onExploreModules }) {
  return (
    <section style={{ padding: '4.5rem 0 3.5rem', textAlign: 'center', position: 'relative' }}>
      <div className="container">
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="badge">
            <span style={{ fontSize: '1.1rem' }}>🍯</span> Farm-to-Jar Provenance & Quality Assurance
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          marginBottom: '1rem',
          color: '#FFFFFF'
        }}>
          Honey<span className="gradient-text">Chain</span>
        </h1>

        <h2 style={{
          fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
          fontWeight: 600,
          color: 'var(--honey-100)',
          maxWidth: '850px',
          margin: '0 auto 1.5rem',
          lineHeight: 1.35
        }}>
          Blockchain-Based Honey Traceability & Smart Beekeeping
        </h2>

        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-muted)',
          maxWidth: '720px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6
        }}>
          Empowering honest beekeepers, guaranteeing 100% pure unadulterated honey, and delivering transparent farm-to-jar traceability for every consumer through smart hive sensors and cryptographic batch verification.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <button 
            onClick={onOpenVerify} 
            className="btn-primary"
            style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}
          >
            🔍 Verify Honey Batch
          </button>
          
          <button 
            onClick={onOpenLogin} 
            className="btn-secondary"
            style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}
          >
            🐝 Beekeeper Login
          </button>
        </div>

        {/* Quick Highlights Counter Banner */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginTop: '4rem',
          padding: '1.75rem',
          background: 'rgba(17, 24, 39, 0.6)',
          borderRadius: '1.25rem',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(10px)'
        }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>100%</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Adulteration-Free Guarantee</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>Real-Time</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Smart Hive Telemetry</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>Immutable</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Cryptographic Provenance</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>Instant</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Consumer QR Verification</div>
          </div>
        </div>
      </div>
    </section>
  );
}
