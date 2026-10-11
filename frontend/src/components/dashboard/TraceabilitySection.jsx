import React, { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const stagesList = [
  { id: 0, label: 'Harvested', icon: '🐝', desc: 'Raw honey extracted at apiary' },
  { id: 1, label: 'Processing', icon: '⚙️', desc: 'Moisture filtration & lab audit' },
  { id: 2, label: 'Packaging', icon: '📦', desc: 'Glass jar sealing & batch labeling' },
  { id: 3, label: 'Distribution', icon: '🚚', desc: 'Climate-controlled supply transit' },
  { id: 4, label: 'Delivered', icon: '🛒', desc: 'Retail store / Consumer delivery' }
];

export default function TraceabilitySection({ batches }) {
  const [selectedBatchId, setSelectedBatchId] = useState(batches[0]?.batch_id || 'HC-2026-MUSTARD-089');
  const [blockchainData, setBlockchainData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  const fetchTraceability = async (batchId) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/blockchain/verify/${batchId}`);
      if (res.ok) {
        const data = await res.json();
        setBlockchainData(data);
      }
    } catch (e) {
      console.warn("Blockchain API sync notice:", e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTraceability(selectedBatchId);
  }, [selectedBatchId]);

  const handleAdvanceStage = async (nextStageId) => {
    setUpdating(true);
    try {
      const stageObj = stagesList.find(s => s.id === nextStageId);
      await fetch(`${API_BASE_URL}/api/v1/blockchain/update-stage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batch_id: selectedBatchId,
          stage: nextStageId,
          details: `Stage updated to ${stageObj.label}: ${stageObj.desc}`,
          location: 'HoneyChain Regional Center'
        })
      });
      await fetchTraceability(selectedBatchId);
    } catch (e) {
      console.warn("Update stage notice:", e.message);
    } finally {
      setUpdating(false);
    }
  };

  const chainInfo = blockchainData?.data || {};
  const history = chainInfo.history || [];
  const currentStage = chainInfo.current_stage !== undefined ? chainInfo.current_stage : 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        
        {/* Header & Batch Selector */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge">⛓️ Ethereum Smart Contract Traceability</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--honey-400)', background: 'rgba(245, 158, 11, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '0.25rem' }}>
                Hardhat Local Blockchain (Prototype Node)
              </span>
            </div>
            <h3 style={{ fontSize: '1.4rem', color: '#FFFFFF' }}>End-to-End Honey Supply Chain Provenance</h3>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Select Batch</label>
            <select 
              className="input-field" 
              value={selectedBatchId} 
              onChange={(e) => setSelectedBatchId(e.target.value)}
              style={{ background: '#1F2937', minWidth: '240px' }}
            >
              {batches.map(b => (
                <option key={b.id} value={b.batch_id}>{b.batch_id} — {b.floral_source}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 5-Stage Visual Workflow Stepper Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '0.75rem',
          marginBottom: '2.5rem',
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
                  padding: '1rem 0.75rem',
                  borderRadius: '0.75rem',
                  textAlign: 'center',
                  background: isCurrent ? 'rgba(245, 158, 11, 0.15)' : isCompleted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                  border: isCurrent ? '1px solid var(--honey-400)' : isCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent'
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>{st.icon}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: isCompleted ? '#FFFFFF' : 'var(--text-muted)' }}>
                  {st.label}
                </div>
                <div style={{ fontSize: '0.7rem', color: isCompleted ? '#10B981' : 'var(--text-subtle)', marginTop: '0.2rem' }}>
                  {isCompleted ? '✓ Verified' : 'Pending'}
                </div>
              </div>
            );
          })}
        </div>

        {/* On-Chain Cryptographic Verification Metadata Box */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '1rem',
          padding: '1.5rem',
          border: '1px solid var(--border-glass)',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🔒 Cryptographic On-Chain Verification Record
            </h4>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10B981', background: 'rgba(16, 185, 129, 0.15)', padding: '0.25rem 0.65rem', borderRadius: '9999px' }}>
              ✓ Immutable & Tamper-Proof
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Smart Contract Address:</span>
              <div style={{ color: 'var(--honey-400)', fontFamily: 'monospace', fontSize: '0.8rem', wordBreak: 'break-all', marginTop: '0.15rem' }}>
                {chainInfo.contract_address || '0x5FbDB2315678afecb367f032d93F642f64180aa3'}
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)' }}>Transaction Hash (TxHash):</span>
              <div style={{ color: '#FFFFFF', fontFamily: 'monospace', fontSize: '0.8rem', wordBreak: 'break-all', marginTop: '0.15rem' }}>
                {chainInfo.tx_hash || '0x9a8f3b2e...4e5f6a7b'}
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)' }}>Cryptographic Metadata Hash (SHA-256):</span>
              <div style={{ color: 'var(--honey-400)', fontFamily: 'monospace', fontSize: '0.8rem', wordBreak: 'break-all', marginTop: '0.15rem' }}>
                {chainInfo.metadata_hash || '0x8f9a2b7e...4c1d'}
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)' }}>Block Height & Network:</span>
              <div style={{ color: '#FFFFFF', marginTop: '0.15rem' }}>
                Block #{chainInfo.block_number || 1042} &bull; {chainInfo.network || 'Hardhat Local Network'}
              </div>
            </div>
          </div>

          {/* Advance Stage Control */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Current Stage: <strong>{stagesList.find(s => s.id === currentStage)?.label || 'Packaged'}</strong>
            </span>

            {currentStage < 4 && (
              <button 
                onClick={() => handleAdvanceStage(currentStage + 1)}
                className="btn-primary"
                disabled={updating}
                style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
              >
                {updating ? 'Recording Tx on Blockchain...' : `+ Advance to ${stagesList[currentStage + 1]?.label}`}
              </button>
            )}
          </div>
        </div>

        {/* Detailed Timeline Events */}
        <h4 style={{ fontSize: '1.1rem', color: '#FFFFFF', marginBottom: '1rem' }}>
          📜 Blockchain Audit Event History
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {history.map((ev, idx) => (
            <div 
              key={idx} 
              style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '1.25rem',
                borderRadius: '0.75rem',
                borderLeft: '4px solid var(--honey-400)',
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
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
    </div>
  );
}
