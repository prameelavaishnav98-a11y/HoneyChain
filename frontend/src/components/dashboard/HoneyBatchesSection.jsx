import React, { useState } from 'react';

export default function HoneyBatchesSection({ batches, harvests, onCreateBatch }) {
  const [batchCode, setBatchCode] = useState(`HC-2026-FLORAL-${Math.floor(100 + Math.random() * 900)}`);
  const [floralSource, setFloralSource] = useState('Mustard Blossom');
  const [quantity, setQuantity] = useState('120.0');
  const [location, setLocation] = useState('Bharatpur Apiary');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateBatch({
      batch_id: batchCode.toUpperCase(),
      floral_source: floralSource,
      total_quantity_kg: parseFloat(quantity) || 100,
      harvest_ids: harvests.map(h => h.id),
      location: location
    });
    setBatchCode(`HC-2026-FLORAL-${Math.floor(100 + Math.random() * 900)}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>⚙️ Create New Honey Batch</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Combine raw harvests into a certified batch ready for lab testing and provenance sealing.</p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Batch Identifier</label>
            <input type="text" className="input-field" value={batchCode} onChange={(e) => setBatchCode(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Primary Floral Source</label>
            <input type="text" className="input-field" value={floralSource} onChange={(e) => setFloralSource(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Total Batch Quantity (kg)</label>
            <input type="number" step="0.1" className="input-field" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Processing Location</label>
            <input type="text" className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} required />
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              + Generate Batch Record
            </button>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>🍯 Active & Verified Honey Batches</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {batches.map((b) => (
            <div key={b.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--honey-400)' }}>{b.batch_id}</span>
                <div style={{ fontSize: '0.9rem', color: '#FFFFFF', marginTop: '0.2rem' }}>{b.floral_source} &bull; {b.total_quantity_kg} kg</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Origin: {b.location}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: '9999px', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
                  ✓ {b.status}
                </span>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Purity Rating: {b.purity_score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
