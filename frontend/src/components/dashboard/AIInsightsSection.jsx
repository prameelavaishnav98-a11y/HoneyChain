import React from 'react';

export default function AIInsightsSection() {
  return (
    <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative' }}>
      <div style={{
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        color: 'var(--honey-400)',
        border: '1px solid rgba(245, 158, 11, 0.3)',
        marginBottom: '1rem'
      }}>
        🤖 Module Demo / Feature Placeholder
      </div>

      <h3 style={{ fontSize: '1.5rem', color: '#FFFFFF', marginBottom: '0.75rem' }}>
        AI Honey Quality & Swarm Risk Analytics
      </h3>

      <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, maxWidth: '750px', marginBottom: '2rem' }}>
        This module will integrate machine learning algorithms to predict honey yield forecasts, analyze hive acoustic frequencies to detect pre-swarming behavior, and evaluate spectral purity data to flag adulteration.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px dashed var(--border-glass)' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📊</div>
          <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '0.35rem' }}>Honey Adulteration Score</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>[Planned Integration] Spectral pattern recognition flagging C4 sugar syrup contamination.</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px dashed var(--border-glass)' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🐝</div>
          <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '0.35rem' }}>Swarm Risk Prediction</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>[Planned Integration] Acoustic frequency shift analysis alerting beekeepers 48h prior to swarming.</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px dashed var(--border-glass)' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📈</div>
          <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '0.35rem' }}>Seasonal Yield Forecasting</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>[Planned Integration] Multi-variable regression predicting honey harvest volume based on bloom cycles.</p>
        </div>
      </div>
    </div>
  );
}
