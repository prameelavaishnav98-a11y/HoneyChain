import React, { useState } from 'react';

export default function HoneyProductionSection({ harvests, hives, onRecordHarvest }) {
  const [harvestDate, setHarvestDate] = useState(new Date().toISOString().split('T')[0]);
  const [honeyType, setHoneyType] = useState('Mustard Blossom');
  const [quantity, setQuantity] = useState('');
  const [hiveId, setHiveId] = useState(hives[0]?.hive_code || 'HIVE-BHP-01');
  const [location, setLocation] = useState('Bharatpur Apiary');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quantity || isNaN(quantity)) return;
    onRecordHarvest({
      harvest_date: harvestDate,
      honey_type: honeyType,
      quantity_kg: parseFloat(quantity),
      hive_id: hiveId,
      location: location
    });
    setQuantity('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>🍯 Record New Honey Harvest</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Log raw honey extraction parameters prior to lab testing and batch creation.</p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Harvest Date</label>
            <input type="date" className="input-field" value={harvestDate} onChange={(e) => setHarvestDate(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Honey Type / Floral Source</label>
            <select className="input-field" value={honeyType} onChange={(e) => setHoneyType(e.target.value)} style={{ background: '#1F2937' }}>
              <option value="Mustard Blossom">Mustard Blossom</option>
              <option value="White Acacia">White Acacia</option>
              <option value="Wild Multiflora">Wild Multiflora</option>
              <option value="Eucalyptus">Eucalyptus</option>
              <option value="Sidr / Ber">Sidr / Ber</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Quantity Harvested (kg)</label>
            <input type="number" step="0.1" className="input-field" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="e.g. 85.5" required />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Source Hive ID</label>
            <select className="input-field" value={hiveId} onChange={(e) => setHiveId(e.target.value)} style={{ background: '#1F2937' }}>
              {hives.map(h => (
                <option key={h.id} value={h.hive_code}>{h.hive_code} ({h.location})</option>
              ))}
            </select>
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              + Save Harvest Record
            </button>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>📋 Recorded Harvest History</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {harvests.map((h) => (
            <div key={h.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--honey-400)' }}>{h.honey_type}</span>
                <div style={{ fontSize: '0.875rem', color: '#FFFFFF', marginTop: '0.2rem' }}>Quantity: <strong>{h.quantity_kg} kg</strong> &bull; Hive: {h.hive_id}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date: {h.harvest_date}</span>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location: {h.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
