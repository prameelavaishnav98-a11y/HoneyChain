import React, { useState } from 'react';

export default function LoginModal({ isOpen, onClose }) {
  const [role, setRole] = useState('beekeeper');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Welcome, ${username || 'Beekeeper'}! Accessing ${role} dashboard...`);
    setTimeout(() => {
      onClose();
      setMessage('');
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🔑 Beekeeper & Stakeholder Portal
          </h3>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
              Select Stakeholder Role
            </label>
            <select 
              className="input-field" 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              style={{ background: '#1F2937' }}
            >
              <option value="beekeeper">🐝 Certified Beekeeper</option>
              <option value="lab">🔬 Food Testing Laboratory</option>
              <option value="processor">🏭 Honey Processor & Packager</option>
              <option value="inspector">🛡️ Government Food Safety Inspector</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
              Username or Registered ID
            </label>
            <input 
              type="text" 
              className="input-field" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. rajesh.beekeeper" 
              required
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
              Password
            </label>
            <input 
              type="password" 
              className="input-field" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
            Sign In to Portal
          </button>
        </form>

        {message && (
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981', borderRadius: '0.5rem', fontSize: '0.85rem', textAlign: 'center' }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
