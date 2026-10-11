import React from 'react';

const steps = [
  {
    step: '01',
    title: 'Smart Hive Harvest',
    desc: 'Beekeepers collect honey while smart sensors log hive temperature, location, and environmental metrics.'
  },
  {
    step: '02',
    title: 'Lab Quality Audit',
    desc: 'Samples undergo automated purity scoring and lab testing to verify floral source and zero adulteration.'
  },
  {
    step: '03',
    title: 'Cryptographic Ledger',
    desc: 'Verified batch records, lab reports, and processing logs are permanently sealed into the immutable ledger.'
  },
  {
    step: '04',
    title: 'Consumer QR Scan',
    desc: 'Consumers scan the unique QR code on the honey jar to view the full provenance story from hive to jar.'
  }
];

export default function HowItWorks() {
  return (
    <section style={{ padding: '3.5rem 0 4.5rem', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge" style={{ marginBottom: '0.75rem' }}>
            🔄 End-to-End Workflow
          </span>
          <h2 style={{ fontSize: '2.2rem', color: '#FFFFFF', marginTop: '0.5rem' }}>
            How <span className="gradient-text">HoneyChain Works</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0.5rem auto 0', fontSize: '1rem' }}>
            Four simple steps guaranteeing pure honey from local hives to consumer kitchen tables.
          </p>
        </div>

        <div className="grid-steps">
          {steps.map((st, idx) => (
            <div 
              key={idx} 
              className="glass-panel" 
              style={{
                padding: '2rem 1.5rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--honey-400)',
                  opacity: 0.8,
                  marginBottom: '1rem'
                }}>
                  {st.step}
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                  {st.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {st.desc}
                </p>
              </div>

              <div style={{
                marginTop: '1.5rem',
                height: '3px',
                width: '100%',
                background: 'linear-gradient(90deg, var(--honey-500) 0%, transparent 100%)',
                borderRadius: '2px'
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
