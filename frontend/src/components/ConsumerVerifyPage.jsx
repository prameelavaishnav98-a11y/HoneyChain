import React, { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const STAGE_NAMES = ['Harvested', 'Processed', 'Packaged', 'Distributed', 'Delivered'];
const STAGE_ICONS = ['🐝', '⚙️', '📦', '🚚', '🛒'];

export default function ConsumerVerifyPage({ batchId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!batchId) {
      setError('No batch ID provided.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    setData(null);
    fetch(`${API_BASE_URL}/api/v1/blockchain/verify/${encodeURIComponent(batchId)}`)
      .then(async (res) => {
        if (res.status === 404) throw new Error('NOT_FOUND');
        if (!res.ok) throw new Error('API_ERROR');
        return res.json();
      })
      .then((json) => {
        if (!json.verified) throw new Error('NOT_FOUND');
        setData(json);
      })
      .catch((err) => {
        setError(err.message === 'NOT_FOUND' ? 'NOT_FOUND' : 'API_ERROR');
      })
      .finally(() => setLoading(false));
  }, [batchId]);

  const batch = data?.data || {};
  const stage = typeof batch.current_stage === 'number' ? batch.current_stage : -1;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0B0F19 0%, #111827 60%, #0B0F19 100%)',
      backgroundImage: `
        radial-gradient(circle at 20% 10%, rgba(245,158,11,0.12) 0%, transparent 50%),
        radial-gradient(circle at 80% 90%, rgba(217,119,6,0.08) 0%, transparent 50%)
      `,
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: '0 0 3rem 0'
    }}>

      {/* Top Bar */}
      <div style={{
        background: 'rgba(11,15,25,0.9)',
        borderBottom: '1px solid rgba(245,158,11,0.15)',
        padding: '0.9rem 1.25rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        backdropFilter: 'blur(10px)',
        position: 'sticky', top: 0, zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.3rem' }}>🍯</span>
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: '#FBBF24', fontSize: '1rem' }}>
            HoneyChain
          </span>
        </div>
        <span style={{
          fontSize: '0.7rem', color: '#9CA3AF',
          background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.65rem',
          borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.08)'
        }}>
          Consumer Verification Portal
        </span>
      </div>

      <div style={{ maxWidth: '480px', margin: '0 auto', padding: '1.5rem 1rem' }}>

        {/* Page Title */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>🔍</div>
          <h1 style={{
            fontFamily: 'Outfit, sans-serif', fontSize: '1.5rem',
            fontWeight: 800, color: '#FFFFFF',
            background: 'linear-gradient(135deg, #FCD34D, #F59E0B)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            Honey Authenticity Check
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#9CA3AF', marginTop: '0.3rem' }}>
            Batch ID: <strong style={{ color: '#FBBF24', fontFamily: 'monospace' }}>{batchId}</strong>
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div style={{
            background: 'rgba(17,24,39,0.85)', border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: '1rem', padding: '2.5rem 1.5rem', textAlign: 'center'
          }}>
            <div style={{
              width: '44px', height: '44px', margin: '0 auto 1rem',
              border: '3px solid rgba(245,158,11,0.15)',
              borderTop: '3px solid #FBBF24',
              borderRadius: '50%',
              animation: 'hc-spin 0.9s linear infinite'
            }} />
            <style>{`@keyframes hc-spin { to { transform: rotate(360deg); } }`}</style>
            <div style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>
              Querying blockchain ledger…
            </div>
            <div style={{ color: '#6B7280', fontSize: '0.75rem', marginTop: '0.3rem' }}>
              Connecting to HoneyChain smart contract
            </div>
          </div>
        )}

        {/* Batch Not Found */}
        {!loading && error === 'NOT_FOUND' && (
          <div style={{
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: '1rem', padding: '2rem 1.5rem', textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🚫</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F87171', marginBottom: '0.5rem' }}>
              Batch Not Found
            </div>
            <div style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.6 }}>
              Batch ID <strong style={{ color: '#FBBF24', fontFamily: 'monospace' }}>{batchId}</strong> is not registered
              on the HoneyChain blockchain ledger. This product may be unverified or counterfeit.
            </div>
            <div style={{
              marginTop: '1.25rem', padding: '0.75rem 1rem',
              background: 'rgba(239,68,68,0.08)', borderRadius: '0.65rem',
              fontSize: '0.8rem', color: '#F87171',
              border: '1px solid rgba(239,68,68,0.15)'
            }}>
              ⚠️ Do not consume unverified honey. Contact the retailer.
            </div>
          </div>
        )}

        {/* API Error */}
        {!loading && error === 'API_ERROR' && (
          <div style={{
            background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: '1rem', padding: '2rem 1.5rem', textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⚠️</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#FBBF24', marginBottom: '0.5rem' }}>
              Verification Server Unavailable
            </div>
            <div style={{ color: '#9CA3AF', fontSize: '0.85rem' }}>
              Could not connect to the HoneyChain backend. Please try again or contact support.
            </div>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
              style={{ marginTop: '1.25rem', padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
            >
              🔄 Retry
            </button>
          </div>
        )}

        {/* ✅ Verified Batch Details */}
        {!loading && data && !error && (
          <>
            {/* Status Banner */}
            <div style={{
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '0.85rem', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              marginBottom: '1.25rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>✅</span>
              <div>
                <div style={{ fontWeight: 800, color: '#10B981', fontSize: '0.95rem' }}>
                  Blockchain Verified
                </div>
                <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
                  {data.verification_status}
                </div>
              </div>
            </div>

            {/* Core Info Card */}
            <div style={{
              background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '1rem', padding: '1.25rem', marginBottom: '1rem'
            }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700, color: '#FBBF24',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '0.85rem'
              }}>📋 Batch Information</div>

              <InfoRow label="Batch ID" value={batch.batch_id} mono />
              <InfoRow label="Floral Source" value={batch.honey_type} />
              <InfoRow label="Beekeeper" value={batch.beekeeper} />
              <InfoRow label="Hive Origin" value={batch.hive_id} mono />
              <InfoRow label="Harvest Date" value={batch.harvest_date} />
              <InfoRow label="Quantity" value={`${batch.quantity_kg} kg`} highlight />
            </div>

            {/* Lifecycle Stage */}
            <div style={{
              background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '1rem', padding: '1.25rem', marginBottom: '1rem'
            }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700, color: '#FBBF24',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '0.85rem'
              }}>🔄 Supply Chain Stage</div>

              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'space-between' }}>
                {STAGE_NAMES.map((name, i) => (
                  <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{
                      fontSize: '1.1rem', marginBottom: '0.2rem',
                      opacity: i <= stage ? 1 : 0.3
                    }}>{STAGE_ICONS[i]}</div>
                    <div style={{
                      fontSize: '0.6rem', fontWeight: 600,
                      color: i < stage ? '#10B981' : i === stage ? '#FBBF24' : '#6B7280',
                      lineHeight: 1.2
                    }}>{name}</div>
                    {i < stage && <div style={{ fontSize: '0.55rem', color: '#10B981' }}>✓</div>}
                    {i === stage && <div style={{ fontSize: '0.55rem', color: '#FBBF24' }}>▶</div>}
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: '0.85rem', padding: '0.5rem 0.85rem',
                background: 'rgba(245,158,11,0.08)', borderRadius: '0.5rem',
                fontSize: '0.8rem', color: '#FBBF24', textAlign: 'center', fontWeight: 600
              }}>
                Current Stage: {STAGE_ICONS[stage] || '📍'} {STAGE_NAMES[stage] || batch.current_stage_name || 'Unknown'}
              </div>
            </div>

            {/* Lab & Blockchain Badges */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '0.75rem', marginBottom: '1rem'
            }}>
              <div style={{
                background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
                borderRadius: '0.75rem', padding: '0.85rem', textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>🧪</div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10B981' }}>
                  Lab Verified
                </div>
                <div style={{ fontSize: '0.65rem', color: '#9CA3AF', marginTop: '0.15rem' }}>
                  FSSAI Certified
                </div>
              </div>
              <div style={{
                background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
                borderRadius: '0.75rem', padding: '0.85rem', textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>⛓️</div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10B981' }}>
                  On-Chain Sealed
                </div>
                <div style={{ fontSize: '0.65rem', color: '#9CA3AF', marginTop: '0.15rem' }}>
                  {data.network || 'Hardhat Prototype'}
                </div>
              </div>
            </div>

            {/* Cryptographic Proof */}
            <div style={{
              background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '1rem', padding: '1.25rem', marginBottom: '1rem'
            }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700, color: '#9CA3AF',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '0.85rem'
              }}>🔐 Cryptographic Provenance</div>

              <ProofRow label="Contract Address" value={batch.contract_address} />
              <ProofRow label="Tx Hash" value={batch.tx_hash} />
              <ProofRow label="Metadata Hash (SHA-256)" value={batch.metadata_hash} />
              <ProofRow label="Block #" value={batch.block_number?.toString()} />
            </div>

            {/* History timeline (collapsed preview) */}
            {batch.history && batch.history.length > 0 && (
              <div style={{
                background: 'rgba(17,24,39,0.9)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '1rem', padding: '1.25rem'
              }}>
                <div style={{
                  fontSize: '0.7rem', fontWeight: 700, color: '#9CA3AF',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  marginBottom: '0.85rem'
                }}>📜 Lifecycle Event Log</div>
                {batch.history.map((ev, i) => (
                  <div key={i} style={{
                    borderLeft: '3px solid rgba(245,158,11,0.4)',
                    paddingLeft: '0.85rem',
                    marginBottom: i < batch.history.length - 1 ? '0.85rem' : 0
                  }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FBBF24' }}>
                      {STAGE_ICONS[ev.stage] || '📍'} Stage {ev.stage}: {ev.stage_name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#FFFFFF', marginTop: '0.1rem' }}>
                      {ev.details}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#6B7280', marginTop: '0.1rem' }}>
                      {ev.location} · {ev.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer note */}
            <div style={{
              marginTop: '1.5rem', textAlign: 'center',
              fontSize: '0.75rem', color: '#6B7280', lineHeight: 1.6
            }}>
              Powered by <strong style={{ color: '#FBBF24' }}>HoneyChain</strong> · SIH 2026 Prototype<br />
              Blockchain data is cryptographically sealed and tamper-proof.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value, mono, highlight }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      padding: '0.5rem 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
      gap: '0.5rem'
    }}>
      <span style={{ fontSize: '0.78rem', color: '#9CA3AF', flexShrink: 0 }}>{label}</span>
      <span style={{
        fontSize: '0.82rem',
        fontFamily: mono ? 'monospace' : 'inherit',
        color: highlight ? '#10B981' : '#FFFFFF',
        fontWeight: highlight ? 700 : 500,
        textAlign: 'right', wordBreak: 'break-all'
      }}>{value || '—'}</span>
    </div>
  );
}

function ProofRow({ label, value }) {
  return (
    <div style={{ marginBottom: '0.65rem' }}>
      <div style={{ fontSize: '0.7rem', color: '#6B7280', marginBottom: '0.15rem' }}>{label}</div>
      <div style={{
        fontSize: '0.72rem', fontFamily: 'monospace', color: '#FBBF24',
        wordBreak: 'break-all', lineHeight: 1.4
      }}>{value || '—'}</div>
    </div>
  );
}
