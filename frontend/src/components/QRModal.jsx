import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export default function QRModal({ batch, onClose }) {
  const canvasRef = useRef(null);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState(null);

  // Use VITE_LAN_URL if set (required for phone QR scanning over Wi-Fi).
  // Falls back to window.location.origin for production/direct-IP access.
  const baseUrl = import.meta.env.VITE_LAN_URL?.replace(/\/$/, '') || window.location.origin;
  const verifyUrl = `${baseUrl}${window.location.pathname}#/verify/${batch.batch_id}`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, verifyUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#0B0F19',
        light: '#FFFBEB'
      },
      errorCorrectionLevel: 'H'
    }, (err) => {
      if (err) {
        setError('QR generation failed');
      } else {
        setGenerated(true);
      }
    });
  }, [verifyUrl]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `HoneyChain-QR-${batch.batch_id}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  // Trap scroll behind modal
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ zIndex: 200 }}
    >
      <div style={{
        background: '#111827',
        border: '1px solid rgba(245, 158, 11, 0.3)',
        borderRadius: '1.25rem',
        padding: '2rem',
        maxWidth: '360px',
        width: '100%',
        boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(245,158,11,0.12)',
        textAlign: 'center',
        position: 'relative'
      }}>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            color: '#9CA3AF', borderRadius: '0.5rem', width: '2rem', height: '2rem',
            cursor: 'pointer', fontSize: '1rem', lineHeight: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >✕</button>

        {/* Header */}
        <div style={{ marginBottom: '1.25rem' }}>
          <span style={{
            fontSize: '0.75rem', fontWeight: 700, color: 'var(--honey-400)',
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)',
            borderRadius: '9999px', padding: '0.25rem 0.75rem',
            display: 'inline-block', marginBottom: '0.75rem', letterSpacing: '0.05em'
          }}>
            🔲 BATCH QR CODE
          </span>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', fontFamily: 'Outfit, sans-serif' }}>
            {batch.batch_id}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '0.2rem' }}>
            {batch.honey_type || 'Honey Batch'} · {batch.quantity_kg} kg
          </div>
        </div>

        {/* QR Canvas — white background card */}
        <div style={{
          display: 'inline-block',
          background: '#FFFBEB',
          borderRadius: '1rem',
          padding: '1rem',
          marginBottom: '1.25rem',
          boxShadow: '0 4px 20px rgba(245,158,11,0.2)'
        }}>
          <canvas ref={canvasRef} style={{ display: 'block', borderRadius: '0.5rem' }} />
        </div>

        {error && (
          <div style={{ color: '#F87171', fontSize: '0.85rem', marginBottom: '1rem' }}>
            ⚠️ {error}
          </div>
        )}

        {/* Scan label */}
        <div style={{
          fontSize: '0.82rem', color: '#9CA3AF', marginBottom: '1.25rem', lineHeight: 1.5
        }}>
          📱 Scan to verify honey authenticity<br />
          <span style={{ fontSize: '0.72rem', color: '#6B7280', wordBreak: 'break-all' }}>
            {verifyUrl}
          </span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button
            onClick={handleDownload}
            disabled={!generated}
            className="btn-primary"
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem', opacity: generated ? 1 : 0.5 }}
          >
            ⬇ Download QR
          </button>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
