import React, { useState } from 'react';

export default function MyHivesSection({ hives, onAddHive }) {
  const [showModal, setShowModal] = useState(false);
  const [hiveCode, setHiveCode] = useState('');
  const [location, setLocation] = useState('');
  const [hiveType, setHiveType] = useState('Langstroth 10-Frame');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hiveCode || !location) return;
    onAddHive({
      hive_code: hiveCode.toUpperCase(),
      location: location,
      hive_type: hiveType,
      colony_status: 'Active & Healthy'
    });
    setHiveCode('');
    setLocation('');
    setShowModal(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF' }}>🐝 Apiary Hives Management</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Registered hives and real-time colony health status.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          + Add New Hive
        </button>
      </div>

      <div className="grid-responsive">
        {hives.map((hive) => (
          <div key={hive.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--honey-400)', fontFamily: 'var(--font-heading)' }}>
                  {hive.hive_code}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '9999px', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
                  ✓ {hive.colony_status}
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#FFFFFF', marginBottom: '0.25rem' }}>{hive.location}</div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Type: {hive.hive_type}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.8rem' }}>
                <div><span style={{ color: 'var(--text-muted)' }}>Temp</span><div style={{ color: '#FFFFFF', fontWeight: 600 }}>{hive.temp_c || 34.5} °C</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Humidity</span><div style={{ color: '#FFFFFF', fontWeight: 600 }}>{hive.humidity_pct || 58} %</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Weight</span><div style={{ color: 'var(--honey-400)', fontWeight: 600 }}>{hive.weight_kg || 24} kg</div></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>🐝 Register New Beehive</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Hive Code / Identifier</label>
                <input type="text" className="input-field" value={hiveCode} onChange={(e) => setHiveCode(e.target.value)} placeholder="e.g. HIVE-BHP-03" required />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Location / Apiary Sector</label>
                <input type="text" className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Bharatpur Apiary (Sector 5)" required />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Hive Type</label>
                <select className="input-field" value={hiveType} onChange={(e) => setHiveType(e.target.value)} style={{ background: '#1F2937' }}>
                  <option value="Langstroth 10-Frame">Langstroth 10-Frame</option>
                  <option value="Top Bar Hive">Top Bar Hive</option>
                  <option value="Warré Hive">Warré Hive</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>Save & Register Hive</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
