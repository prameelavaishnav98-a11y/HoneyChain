import React, { useState, useEffect } from 'react';
import QRModal from './QRModal';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const stagesList = [
  { id: 0, label: 'Harvested', icon: '🐝', desc: 'Raw harvest logged at apiary' },
  { id: 1, label: 'Processed', icon: '⚙️', desc: 'Moisture filtration & lab audit' },
  { id: 2, label: 'Packaged', icon: '📦', desc: 'Jar sealing & tamper QR label' },
  { id: 3, label: 'Distributed', icon: '🚚', desc: 'Climate-controlled supply transit' },
  { id: 4, label: 'Delivered', icon: '🛒', desc: 'Retail store / Consumer delivery' }
];

export default function ModulesView({ activeTab, onOpenVerify, onOpenLogin }) {
  // Batches state from API
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('HC-2026-MUSTARD-089');
  const [verificationData, setVerificationData] = useState(null);
  const [searchCode, setSearchCode] = useState('HC-2026-MUSTARD-089');
  const [searchedBatchData, setSearchedBatchData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updatingStage, setUpdatingStage] = useState(false);
  const [qrModalBatch, setQrModalBatch] = useState(null);

  // New batch creation state
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [regForm, setRegForm] = useState({
    batch_id: 'HC-2026-NEW-' + Math.floor(100 + Math.random() * 900),
    hive_id: 'HIVE-BHP-03',
    beekeeper: 'Sunil Verma (Certified Organic Beekeeper)',
    honey_type: 'Wild Multiflora Blossom',
    harvest_date: new Date().toISOString().split('T')[0],
    quantity_kg: 110
  });
  const [regMessage, setRegMessage] = useState(null);

  // Fetch batches from backend
  const loadBatches = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/blockchain/batches`);
      if (res.ok) {
        const data = await res.json();
        setBatches(data.batches || []);
        if (data.batches && data.batches.length > 0 && !selectedBatchId) {
          setSelectedBatchId(data.batches[0].batch_id);
        }
      }
    } catch (err) {
      console.warn("Backend batch list sync notice:", err.message);
    }
  };

  // Fetch single batch verification record
  const loadVerification = async (batchId) => {
    if (!batchId) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/blockchain/verify/${batchId}`);
      if (res.ok) {
        const data = await res.json();
        setVerificationData(data);
      }
    } catch (err) {
      console.warn("Verification API sync notice:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatches();
  }, []);

  useEffect(() => {
    if (activeTab === 'traceability') {
      loadVerification(selectedBatchId);
    }
  }, [selectedBatchId, activeTab]);

  const handleRegisterBatchSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setRegMessage(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/blockchain/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...regForm,
          quantity_kg: parseFloat(regForm.quantity_kg)
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRegMessage(`✅ Batch '${regForm.batch_id}' successfully registered on Hardhat Blockchain!`);
        await loadBatches();
        setSelectedBatchId(regForm.batch_id);
        setShowRegisterForm(false);
      } else {
        setRegMessage(`❌ Registration failed: ${data.detail || 'Error registering batch'}`);
      }
    } catch (err) {
      setRegMessage(`❌ API Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAdvanceStage = async (nextStageId) => {
    if (!selectedBatchId) return;
    setUpdatingStage(true);
    try {
      const stageObj = stagesList.find(s => s.id === nextStageId);
      await fetch(`${API_BASE_URL}/api/v1/blockchain/update-stage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batch_id: selectedBatchId,
          stage: nextStageId,
          details: `Stage updated to ${stageObj.label}: ${stageObj.desc}`,
          location: 'HoneyChain Regional Processing Facility'
        })
      });
      await loadVerification(selectedBatchId);
      await loadBatches();
    } catch (err) {
      console.warn("Stage update API notice:", err.message);
    } finally {
      setUpdatingStage(false);
    }
  };

  const handleSearchVerify = async (e) => {
    e.preventDefault();
    if (!searchCode.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/blockchain/verify/${searchCode.trim()}`);
      if (res.ok) {
        const data = await res.json();
        setSearchedBatchData(data);
      } else {
        setSearchedBatchData({ verified: false });
      }
    } catch (err) {
      setSearchedBatchData({ verified: false });
    } finally {
      setLoading(false);
    }
  };

  const currentVerification = verificationData?.data || {};
  const currentStage = currentVerification.current_stage !== undefined ? currentVerification.current_stage : 0;
  const historyList = currentVerification.history || [];

  return (
    <section style={{ padding: '2.5rem 0 4rem' }}>
      <div className="container">
        
        {/* Module Header Banner */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <span className="badge" style={{ marginBottom: '0.5rem' }}>
              ⚡ SIH 2026 Prototype Module
            </span>
            <h2 style={{ fontSize: '1.8rem', color: '#FFFFFF' }}>
              {activeTab === 'dashboard' && '🐝 Beekeeper Management Portal'}
              {activeTab === 'monitoring' && '📡 Smart Hive Environmental Sensors'}
              {activeTab === 'batches' && '🍯 Harvested Honey Batches'}
              {activeTab === 'traceability' && '⛓️ Farm-to-Jar Traceability Ledger'}
              {activeTab === 'ai' && '🤖 AI Honey Purity & Quality Analytics'}
              {activeTab === 'verify' && '🔍 Consumer Honey Verification Scanner'}
            </h2>
          </div>

          <div style={{
            fontSize: '0.8rem',
            padding: '0.35rem 0.85rem',
            borderRadius: '0.5rem',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            color: 'var(--honey-400)'
          }}>
            Blockchain Status: Connected (Hardhat Local Node)
          </div>
        </div>

        {/* Beekeeper Dashboard Summary View */}
        {activeTab === 'dashboard' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Active Apiaries</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.2rem' }}>14 Locations</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Registered Hives</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', marginTop: '0.2rem' }}>186 Hives</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Current Season Yield</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10B981', marginTop: '0.2rem' }}>2,450 kg</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Verified Purity Score</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--honey-400)', marginTop: '0.2rem' }}>99.2%</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Manage apiary logs, harvest schedules, and digital batch creation.
              </p>
              <button onClick={onOpenLogin} className="btn-primary">
                🔑 Launch Beekeeper Portal
              </button>
            </div>
          </div>
        )}

        {/* Hive Monitoring View */}
        {activeTab === 'monitoring' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '1rem' }}>
              📡 Live Hive Telemetry Stream (Simulated Overview)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hive Temperature</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.2rem' }}>34.8 °C (Normal)</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Internal Humidity</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.2rem' }}>58 % RH</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Honey Frame Weight</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--honey-400)', marginTop: '0.2rem' }}>24.2 kg</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Acoustic Frequency</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10B981', marginTop: '0.2rem' }}>180 Hz (Healthy)</div>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Smart sensors monitor environmental metrics every 15 minutes to prevent hive swarming and detect health stress early.
            </p>
          </div>
        )}

        {/* Honey Batches View */}
        {activeTab === 'batches' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>
                🍯 Registered Honey Harvest Batches ({batches.length})
              </h3>
              <button onClick={() => setShowRegisterForm(!showRegisterForm)} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                {showRegisterForm ? '✕ Close Form' : '+ Register Batch on Blockchain'}
              </button>
            </div>

            {regMessage && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                {regMessage}
              </div>
            )}

            {/* Registration Form Modal / Collapsible */}
            {showRegisterForm && (
              <form onSubmit={handleRegisterBatchSubmit} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-glass)', marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--honey-400)', marginBottom: '1rem' }}>⚡ Register New Honey Batch on Smart Contract</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Batch ID</label>
                    <input type="text" className="input-field" value={regForm.batch_id} onChange={e => setRegForm({...regForm, batch_id: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hive Cluster ID</label>
                    <input type="text" className="input-field" value={regForm.hive_id} onChange={e => setRegForm({...regForm, hive_id: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Beekeeper Name</label>
                    <input type="text" className="input-field" value={regForm.beekeeper} onChange={e => setRegForm({...regForm, beekeeper: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Floral Source (Honey Type)</label>
                    <input type="text" className="input-field" value={regForm.honey_type} onChange={e => setRegForm({...regForm, honey_type: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Harvest Date</label>
                    <input type="date" className="input-field" value={regForm.harvest_date} onChange={e => setRegForm({...regForm, harvest_date: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quantity (kg)</label>
                    <input type="number" step="0.1" className="input-field" value={regForm.quantity_kg} onChange={e => setRegForm({...regForm, quantity_kg: e.target.value})} required />
                  </div>
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.5rem 1.25rem' }}>
                  {loading ? 'Submitting Tx...' : '🔒 Submit Batch to Blockchain'}
                </button>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {batches.map((b, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '1.25rem',
                  borderRadius: '0.75rem',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}>
                  <div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--honey-400)' }}>{b.batch_id}</div>
                    <div style={{ fontSize: '0.875rem', color: '#FFFFFF', marginTop: '0.25rem' }}>
                      {b.honey_type} &bull; Hive: {b.hive_id} ({b.quantity_kg} kg)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      Harvested on {b.harvest_date} by {b.beekeeper}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                    <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.6rem', borderRadius: '9999px', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 600, display: 'inline-block' }}>
                      Stage: {b.current_stage_name || 'Harvested'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      Hash: {b.metadata_hash ? `${b.metadata_hash.substring(0, 10)}...` : '0x...'}
                    </span>
                    <button
                      onClick={() => setQrModalBatch(b)}
                      style={{
                        background: 'rgba(245,158,11,0.1)',
                        border: '1px solid rgba(245,158,11,0.3)',
                        color: 'var(--honey-400)',
                        borderRadius: '0.5rem',
                        padding: '0.3rem 0.7rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.2)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.1)'; }}
                    >
                      🔲 Generate QR
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QR Modal Overlay */}
        {qrModalBatch && (
          <QRModal batch={qrModalBatch} onClose={() => setQrModalBatch(null)} />
        )}

        {/* Traceability View */}
        {activeTab === 'traceability' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF' }}>
                  ⛓️ Farm-to-Jar Traceability Audit Trail
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                  Cryptographically verifiable batch lifecycle stages stored on local Hardhat Ethereum prototype contract.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <select 
                  className="input-field" 
                  value={selectedBatchId} 
                  onChange={(e) => setSelectedBatchId(e.target.value)}
                  style={{ background: '#1F2937', minWidth: '220px' }}
                >
                  {batches.map((b) => (
                    <option key={b.batch_id} value={b.batch_id}>{b.batch_id} — {b.honey_type}</option>
                  ))}
                </select>

                <button onClick={() => setShowRegisterForm(!showRegisterForm)} className="btn-primary" style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                  {showRegisterForm ? 'Close' : '+ New Batch'}
                </button>
                {selectedBatchId && batches.find(b => b.batch_id === selectedBatchId) && (
                  <button
                    onClick={() => setQrModalBatch(batches.find(b => b.batch_id === selectedBatchId))}
                    style={{
                      background: 'rgba(245,158,11,0.1)',
                      border: '1px solid rgba(245,158,11,0.3)',
                      color: 'var(--honey-400)',
                      borderRadius: '0.5rem',
                      padding: '0.5rem 0.85rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    🔲 QR Code
                  </button>
                )}
              </div>
            </div>

            {regMessage && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                {regMessage}
              </div>
            )}

            {/* Collapsible Register Batch Form */}
            {showRegisterForm && (
              <form onSubmit={handleRegisterBatchSubmit} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-glass)', marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--honey-400)', marginBottom: '1rem' }}>⚡ Register New Honey Batch on Smart Contract</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Batch ID</label>
                    <input type="text" className="input-field" value={regForm.batch_id} onChange={e => setRegForm({...regForm, batch_id: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hive Cluster ID</label>
                    <input type="text" className="input-field" value={regForm.hive_id} onChange={e => setRegForm({...regForm, hive_id: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Beekeeper Name</label>
                    <input type="text" className="input-field" value={regForm.beekeeper} onChange={e => setRegForm({...regForm, beekeeper: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Floral Source (Honey Type)</label>
                    <input type="text" className="input-field" value={regForm.honey_type} onChange={e => setRegForm({...regForm, honey_type: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Harvest Date</label>
                    <input type="date" className="input-field" value={regForm.harvest_date} onChange={e => setRegForm({...regForm, harvest_date: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quantity (kg)</label>
                    <input type="number" step="0.1" className="input-field" value={regForm.quantity_kg} onChange={e => setRegForm({...regForm, quantity_kg: e.target.value})} required />
                  </div>
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.5rem 1.25rem' }}>
                  {loading ? 'Submitting Tx...' : '🔒 Submit Batch to Blockchain'}
                </button>
              </form>
            )}

            {/* 5-Stage Stepper Component */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '0.75rem',
              marginBottom: '2rem',
              padding: '1.25rem',
              background: 'rgba(255, 255, 255, 0.02)',
              borderRadius: '1rem',
              border: '1px solid var(--border-subtle)'
            }}>
              {stagesList.map((st) => {
                const isCompleted = currentStage >= st.id;
                const isCurrent = currentStage === st.id;
                return (
                  <div 
                    key={st.id} 
                    style={{
                      padding: '0.85rem 0.6rem',
                      borderRadius: '0.75rem',
                      textAlign: 'center',
                      background: isCurrent ? 'rgba(245, 158, 11, 0.15)' : isCompleted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                      border: isCurrent ? '1px solid var(--honey-400)' : isCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent'
                    }}
                  >
                    <div style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{st.icon}</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isCompleted ? '#FFFFFF' : 'var(--text-muted)' }}>
                      {st.label}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: isCompleted ? '#10B981' : 'var(--text-subtle)', marginTop: '0.2rem' }}>
                      {isCompleted ? '✓ Verified' : 'Pending'}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* On-Chain Verification Card */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '1rem',
              padding: '1.5rem',
              border: '1px solid var(--border-glass)',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', color: '#FFFFFF' }}>
                  🔒 Active Batch Metadata & On-Chain Proof ({selectedBatchId})
                </h4>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10B981', background: 'rgba(16, 185, 129, 0.15)', padding: '0.25rem 0.65rem', borderRadius: '9999px' }}>
                  ✓ Cryptographically Sealed
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                <div><span style={{ color: 'var(--text-muted)' }}>Apiary Hive:</span> <div style={{ color: '#FFFFFF' }}>{currentVerification.hive_id || 'HIVE-BHP-01'}</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Beekeeper:</span> <div style={{ color: '#FFFFFF' }}>{currentVerification.beekeeper || 'Rajesh Kumar'}</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Floral Type:</span> <div style={{ color: '#FFFFFF' }}>{currentVerification.honey_type || 'Mustard Blossom'}</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Harvest Date:</span> <div style={{ color: '#FFFFFF' }}>{currentVerification.harvest_date || '2026-02-18'}</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Quantity:</span> <div style={{ color: '#10B981', fontWeight: 700 }}>{currentVerification.quantity_kg || 120.5} kg</div></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Current Stage:</span> <div style={{ color: 'var(--honey-400)', fontWeight: 700 }}>{stagesList.find(s => s.id === currentStage)?.label}</div></div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.75rem' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Smart Contract Address:</div>
                <div style={{ color: 'var(--honey-400)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                  {currentVerification.contract_address || '0x5FbDB2315678afecb367f032d93F642f64180aa3'}
                </div>
                <div style={{ color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '0.2rem' }}>SHA-256 Metadata Hash:</div>
                <div style={{ color: '#FFFFFF', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                  {currentVerification.metadata_hash || '0x8f9a2b7e...'}
                </div>
              </div>

              {/* Advance Stage Control */}
              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Supply Chain Progress: <strong>Stage {currentStage} / 4</strong>
                </span>

                {currentStage < 4 && (
                  <button 
                    onClick={() => handleAdvanceStage(currentStage + 1)}
                    className="btn-primary"
                    disabled={updatingStage}
                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    {updatingStage ? 'Recording Tx...' : `+ Advance to Stage ${currentStage + 1} (${stagesList[currentStage + 1]?.label})`}
                  </button>
                )}
              </div>
            </div>

            {/* Audit History Timeline */}
            <h4 style={{ fontSize: '1.1rem', color: '#FFFFFF', marginBottom: '1rem' }}>
              📜 Lifecycle Event Log
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {historyList.map((ev, idx) => (
                <div key={idx} style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '1.25rem',
                  borderRadius: '0.75rem',
                  borderLeft: '4px solid var(--honey-400)',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--honey-400)', textTransform: 'uppercase' }}>
                      Stage {ev.stage}: {ev.stage_name}
                    </span>
                    <div style={{ fontSize: '0.95rem', color: '#FFFFFF', marginTop: '0.2rem', fontWeight: 600 }}>
                      {ev.details}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Location: {ev.location}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>✓ Block Verified</span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {ev.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* AI Insights View */}
        {activeTab === 'ai' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '1rem' }}>
              🤖 AI Honey Purity & Adulteration Prevention Engine
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Machine learning models analyze spectral data, sugar ratios (Fructose/Glucose), and pollen microscopic imaging to identify synthetic rice/C4 sugar syrup adulteration.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Botanical Origin Accuracy</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--honey-400)', marginTop: '0.2rem' }}>99.1% Confidence</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>C4 Sugar Syrup Detection</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981', marginTop: '0.2rem' }}>0% Adulteration</div>
              </div>
            </div>
          </div>
        )}

        {/* Consumer Verification View */}
        {activeTab === 'verify' && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '1rem' }}>
              🔍 Consumer Honey Batch Verification
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Enter the batch code printed on your honey jar label to verify its on-chain origin, harvest date, and lab purity report.
            </p>

            <form onSubmit={handleSearchVerify} style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <input 
                type="text"
                className="input-field"
                style={{ flex: 1, minWidth: '260px' }}
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="e.g. HC-2026-MUSTARD-089"
              />
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Searching...' : 'Verify Batch'}
              </button>
            </form>

            {searchedBatchData && searchedBatchData.verified && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '1rem',
                padding: '1.5rem',
                border: '1px solid var(--border-glass)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--honey-400)' }}>
                    Batch: {searchedBatchData.data.batch_id}
                  </h4>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    color: '#10B981',
                    border: '1px solid rgba(16, 185, 129, 0.3)'
                  }}>
                    ✓ {searchedBatchData.verification_status}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.9rem' }}>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Hive Origin:</strong> <div style={{ color: '#FFFFFF' }}>{searchedBatchData.data.hive_id}</div></div>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Beekeeper:</strong> <div style={{ color: '#FFFFFF' }}>{searchedBatchData.data.beekeeper}</div></div>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Floral Source:</strong> <div style={{ color: '#FFFFFF' }}>{searchedBatchData.data.honey_type}</div></div>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Harvest Date:</strong> <div style={{ color: '#FFFFFF' }}>{searchedBatchData.data.harvest_date}</div></div>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Quantity:</strong> <div style={{ color: '#10B981', fontWeight: 700 }}>{searchedBatchData.data.quantity_kg} kg</div></div>
                  <div><strong style={{ color: 'var(--text-muted)' }}>Stage:</strong> <div style={{ color: 'var(--honey-400)', fontWeight: 700 }}>{searchedBatchData.data.current_stage_name}</div></div>
                </div>

                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.75rem' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Contract Address: <span style={{ color: 'var(--honey-400)', fontFamily: 'monospace' }}>{searchedBatchData.data.contract_address}</span></div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '0.35rem' }}>Tx Hash: <span style={{ color: '#FFFFFF', fontFamily: 'monospace' }}>{searchedBatchData.data.tx_hash}</span></div>
                </div>
              </div>
            )}

            {searchedBatchData && !searchedBatchData.verified && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#F87171', padding: '1rem', borderRadius: '0.75rem', fontSize: '0.9rem' }}>
                ❌ Batch code '{searchCode}' was not found on the blockchain ledger.
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
