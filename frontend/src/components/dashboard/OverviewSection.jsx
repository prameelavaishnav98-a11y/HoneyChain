import React from 'react';

export default function OverviewSection({ hives, harvests, batches, onNavigate }) {
  const totalQuantity = harvests.reduce((acc, curr) => acc + (Number(curr.quantity_kg) || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Active Hives</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.3rem' }}>{hives.length} Hives</div>
          <div style={{ fontSize: '0.75rem', color: '#10B981', marginTop: '0.5rem' }}>🟢 All Hives Telemetry Online</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Honey Production</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--honey-400)', marginTop: '0.3rem' }}>{totalQuantity.toFixed(1)} kg</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Recorded Harvest Season 2026</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Generated Batches</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.3rem' }}>{batches.length} Batches</div>
          <div style={{ fontSize: '0.75rem', color: '#10B981', marginTop: '0.5rem' }}>✓ Sealed & Lab Certified</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Average Hive Temp</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981', marginTop: '0.3rem' }}>34.6 °C</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Optimal Brood Temperature</div>
        </div>
      </div>

      {/* Quick Action Banner */}
      <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.3rem' }}>⚡ Quick Beekeeper Actions</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Record new harvests, add apiary hives, or seal new honey batches for lab analysis.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={() => onNavigate('hives')} className="btn-secondary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.875rem' }}>
            + Add New Hive
          </button>
          <button onClick={() => onNavigate('production')} className="btn-secondary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.875rem' }}>
            + Record Harvest
          </button>
          <button onClick={() => onNavigate('batches')} className="btn-primary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.875rem' }}>
            + Create Batch
          </button>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>📋 Recent Beekeeping Activity Log</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {harvests.map((h, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '0.65rem', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--honey-400)', fontWeight: 600 }}>Harvest Record #{h.id}</span>
                <div style={{ fontSize: '0.95rem', color: '#FFFFFF', marginTop: '0.15rem' }}>{h.honey_type} &bull; {h.quantity_kg} kg harvested from {h.hive_id}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{h.harvest_date} &bull; {h.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
