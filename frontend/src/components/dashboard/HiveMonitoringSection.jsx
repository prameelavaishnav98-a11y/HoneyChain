import React from 'react';

export default function HiveMonitoringSection({ hives }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div>
        <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF' }}>📡 Real-Time Hive Monitoring & Telemetry</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Environmental sensors tracking hive micro-climate, weight gains, and colony acoustics.</p>
      </div>

      <div className="grid-responsive">
        {hives.map((hive) => (
          <div key={hive.id} className="glass-panel" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>
                {hive.hive_code}
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '9999px', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
                🟢 Online
              </span>
            </div>

            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              {hive.location}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.85rem', borderRadius: '0.6rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Temperature</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.15rem' }}>{hive.temp_c || 34.8} °C</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.85rem', borderRadius: '0.6rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Humidity</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.15rem' }}>{hive.humidity_pct || 58} %</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.85rem', borderRadius: '0.6rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Scale Weight</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--honey-400)', marginTop: '0.15rem' }}>{hive.weight_kg || 24.5} kg</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.85rem', borderRadius: '0.6rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Acoustics</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#10B981', marginTop: '0.15rem' }}>182 Hz</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
