import React from 'react';

const techModules = [
  {
    title: 'Frontend UI',
    tech: 'React 18 + Vite',
    status: 'Active Foundation',
    statusType: 'active',
    desc: 'Ultra-fast single page interface with warm honey aesthetic and glassmorphic UI tokens.',
    icon: '⚡'
  },
  {
    title: 'Backend REST API',
    tech: 'Python FastAPI',
    status: 'Active Foundation',
    statusType: 'active',
    desc: 'High-performance asynchronous API service handling CORS, routing, and health checks.',
    icon: '🚀'
  },
  {
    title: 'Database Engine',
    tech: 'MySQL + SQLAlchemy',
    status: 'Configured',
    statusType: 'active',
    desc: 'Relational data layer for users, batch tracking metadata, and IoT telemetry records.',
    icon: '🛢️'
  },
  {
    title: 'Authentication & Security',
    tech: 'JWT + bcrypt',
    status: 'Configured',
    statusType: 'active',
    desc: 'Secure password hashing and stateless token authentication structure.',
    icon: '🔐'
  },
  {
    title: 'Blockchain Traceability',
    tech: 'Solidity + Hardhat',
    status: 'Planned Integration',
    statusType: 'pending',
    desc: 'Immutable batch lifecycle ledger for origin verification and tamper-proof audits.',
    icon: '⛓️'
  },
  {
    title: 'AI / Quality Analytics',
    tech: 'Python ML Engine',
    status: 'Planned Integration',
    statusType: 'pending',
    desc: 'Purity scoring and anomaly detection based on hive telemetry & lab analysis data.',
    icon: '🤖'
  },
  {
    title: 'Smart Beekeeping IoT',
    tech: 'ESP32 + MQTT',
    status: 'Planned Integration',
    statusType: 'pending',
    desc: 'Real-time beehive temperature, humidity, weight, and acoustic monitoring.',
    icon: '📡'
  }
];

export default function TechStackSection() {
  return (
    <section style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#FFFFFF' }}>
            System <span className="gradient-text">Architecture Stack</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Modular, scalable full-stack blueprint designed for high security and seamless hardware integration.
          </p>
        </div>

        <div className="tech-grid">
          {techModules.map((item, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    textTransform: 'uppercase',
                    backgroundColor: item.statusType === 'active' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.1)',
                    color: item.statusType === 'active' ? '#10B981' : 'var(--honey-400)',
                    border: item.statusType === 'active' ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(245, 158, 11, 0.2)'
                  }}>
                    {item.status}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>{item.title}</h3>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--honey-400)', marginBottom: '0.75rem' }}>
                  {item.tech}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
