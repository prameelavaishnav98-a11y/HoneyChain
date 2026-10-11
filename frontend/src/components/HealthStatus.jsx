import React from 'react';

export default function HealthStatus({ healthData, isConnected, loading, error, onRefresh }) {
  return (
    <section style={{ padding: '2rem 0 3rem' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: '1rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🖥️ Backend Health Check API
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Target Endpoint: <code style={{ color: 'var(--honey-400)', background: 'rgba(0,0,0,0.3)', padding: '0.1rem 0.4rem', borderRadius: '0.25rem' }}>GET /api/v1/health</code>
              </p>
            </div>

            <button 
              onClick={onRefresh}
              className="btn-secondary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            >
              🔄 Refresh Status
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--honey-400)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⏳</div>
              Querying FastAPI Backend Health Check...
            </div>
          ) : isConnected && healthData ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>API Status</span>
                <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--status-online)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
                  <span className="pulse-dot online"></span> {healthData.status?.toUpperCase() || 'ONLINE'}
                </div>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>App Name</span>
                <div style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                  {healthData.app || 'HoneyChain API'}
                </div>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>MySQL Database</span>
                <div style={{
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: healthData.database?.connected ? 'var(--status-online)' : 'var(--honey-400)',
                  marginTop: '0.25rem'
                }}>
                  {healthData.database?.connected ? '🟢 Connected' : '🟡 Configured (Pending Mysql Service)'}
                </div>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>System Version</span>
                <div style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--honey-400)', marginTop: '0.25rem' }}>
                  v{healthData.version || '1.0.0'}
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '0.75rem',
              padding: '1.25rem',
              color: '#FCA5A5'
            }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#EF4444' }}>
                ⚠️ Backend Service Unreachable
              </h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                The React frontend is running, but cannot communicate with the FastAPI server at <code style={{ background: 'rgba(0,0,0,0.4)', padding: '0.1rem 0.4rem', borderRadius: '0.2rem' }}>http://localhost:8000</code>.
              </p>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <strong>To start backend:</strong> Run <code>cd backend && python -m uvicorn app.main:app --reload</code>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
