import React from 'react';

const features = [
  {
    icon: '📡',
    title: 'Smart Beekeeping & Hive Telemetry',
    desc: 'Continuous real-time tracking of hive temperature, humidity, weight, and acoustics to ensure colony health and optimal honey production.'
  },
  {
    icon: '⛓️',
    title: 'Tamper-Proof Traceability Ledger',
    desc: 'Every harvest batch is registered with a unique cryptographic fingerprint, recording exact apiary location, harvest timestamp, and handler identity.'
  },
  {
    icon: '🔬',
    title: 'AI Quality & Purity Guard',
    desc: 'Automated analysis evaluating moisture content, pollen density, and chemical markers to prevent sugar-syrup adulteration and fake honey.'
  },
  {
    icon: '📱',
    title: 'Instant Consumer QR Verification',
    desc: 'Shoppers scan a simple QR code on the honey jar to view complete origin details, lab test certificates, and journey from hive to market.'
  },
  {
    icon: '👨‍🌾',
    title: 'Fair Pricing & Beekeeper Empowerment',
    desc: 'Eliminating predatory middlemen by proving premium quality, allowing ethical beekeepers to command fair market rates for authentic honey.'
  },
  {
    icon: '📜',
    title: 'Verified Lab Certification',
    desc: 'Digital integration with certified food testing laboratories ensuring full compliance with national and international quality standards.'
  }
];

export default function KeyFeatures({ onSelectModule }) {
  return (
    <section style={{ padding: '3.5rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '0.6rem', color: '#FFFFFF' }}>
            Why <span className="gradient-text">HoneyChain?</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem' }}>
            A comprehensive, technology-driven platform tackling honey adulteration, empowering rural beekeepers, and restoring consumer trust.
          </p>
        </div>

        <div className="grid-responsive">
          {features.map((feat, idx) => (
            <div 
              key={idx} 
              className="glass-panel" 
              style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div style={{
                  fontSize: '2.2rem',
                  marginBottom: '1rem',
                  width: '3.2rem',
                  height: '3.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  borderRadius: '0.75rem',
                  background: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.25)'
                }}>
                  {feat.icon}
                </div>

                <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
