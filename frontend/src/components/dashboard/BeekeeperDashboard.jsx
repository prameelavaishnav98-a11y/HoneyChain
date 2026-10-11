import React, { useState, useEffect } from 'react';
import OverviewSection from './OverviewSection';
import MyHivesSection from './MyHivesSection';
import HoneyProductionSection from './HoneyProductionSection';
import HoneyBatchesSection from './HoneyBatchesSection';
import HiveMonitoringSection from './HiveMonitoringSection';
import AIInsightsSection from './AIInsightsSection';
import TraceabilitySection from './TraceabilitySection';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const initialHives = [
  { id: 1, hive_code: "HIVE-BHP-01", location: "Bharatpur Apiary (Sector 4)", hive_type: "Langstroth 10-Frame", colony_status: "Active & Healthy", temp_c: 34.8, humidity_pct: 58.0, weight_kg: 24.5 },
  { id: 2, hive_code: "HIVE-BHP-02", location: "Bharatpur Apiary (Sector 4)", hive_type: "Langstroth 10-Frame", colony_status: "Active & Healthy", temp_c: 35.1, humidity_pct: 56.5, weight_kg: 26.2 },
  { id: 3, hive_code: "HIVE-KSM-12", location: "Kashmir Valley (Forest Site B)", hive_type: "Top Bar Hive", colony_status: "Active", temp_c: 33.9, humidity_pct: 62.0, weight_kg: 21.8 }
];

const initialHarvests = [
  { id: 101, harvest_date: "2026-02-18", honey_type: "Mustard Blossom", quantity_kg: 120.5, hive_id: "HIVE-BHP-01", location: "Bharatpur Apiary" },
  { id: 102, harvest_date: "2026-03-04", honey_type: "White Acacia", quantity_kg: 95.0, hive_id: "HIVE-KSM-12", location: "Kashmir Valley" }
];

const initialBatches = [
  { id: 1, batch_id: "HC-2026-MUSTARD-089", floral_source: "Mustard Blossom", total_quantity_kg: 120.5, location: "Bharatpur Apiary", status: "Lab Certified & Sealed", purity_score: "99.4%" },
  { id: 2, batch_id: "HC-2026-ACACIA-104", floral_source: "White Acacia", total_quantity_kg: 95.0, location: "Kashmir Valley", status: "Lab Certified & Sealed", purity_score: "98.9%" }
];

export default function BeekeeperDashboard({ onReturnHome }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [hives, setHives] = useState(initialHives);
  const [harvests, setHarvests] = useState(initialHarvests);
  const [batches, setBatches] = useState(initialBatches);

  // Fetch from FastAPI Backend if connected
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hRes, harvRes, bRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/v1/hives`),
          fetch(`${API_BASE_URL}/api/v1/harvests`),
          fetch(`${API_BASE_URL}/api/v1/batches`)
        ]);
        if (hRes.ok) {
          const hData = await hRes.json();
          if (hData && hData.length > 0) setHives(hData);
        }
        if (harvRes.ok) {
          const harvData = await harvRes.json();
          if (harvData && harvData.length > 0) setHarvests(harvData);
        }
        if (bRes.ok) {
          const bData = await bRes.json();
          if (bData && bData.length > 0) setBatches(bData);
        }
      } catch (err) {
        console.warn("Backend API sync notice:", err.message);
      }
    };
    fetchData();
  }, []);

  const handleAddHive = async (newHiveData) => {
    const newHiveObj = { ...newHiveData, id: hives.length + 1 };
    setHives(prev => [...prev, newHiveObj]);
    try {
      await fetch(`${API_BASE_URL}/api/v1/hives`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newHiveData)
      });
    } catch (e) {
      console.warn("Posting hive to API notice:", e.message);
    }
  };

  const handleRecordHarvest = async (newHarvestData) => {
    const newHarvestObj = { ...newHarvestData, id: 100 + harvests.length + 1 };
    setHarvests(prev => [newHarvestObj, ...prev]);
    try {
      await fetch(`${API_BASE_URL}/api/v1/harvests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newHarvestData)
      });
    } catch (e) {
      console.warn("Posting harvest to API notice:", e.message);
    }
  };

  const handleCreateBatch = async (newBatchData) => {
    const newBatchObj = {
      ...newBatchData,
      id: batches.length + 1,
      status: "Harvested & Registered",
      purity_score: "Pending Lab Audit"
    };
    setBatches(prev => [newBatchObj, ...prev]);
    try {
      await fetch(`${API_BASE_URL}/api/v1/batches`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBatchData)
      });
    } catch (e) {
      console.warn("Posting batch to API notice:", e.message);
    }
  };

  const navTabs = [
    { id: 'overview', label: '📊 Dashboard Overview' },
    { id: 'hives', label: '🐝 My Hives' },
    { id: 'production', label: '🍯 Honey Production' },
    { id: 'batches', label: '📦 Honey Batches' },
    { id: 'monitoring', label: '📡 Hive Monitoring' },
    { id: 'ai', label: '🤖 AI Insights [Demo]' },
    { id: 'traceability', label: '⛓️ Traceability' }
  ];

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        {/* Dashboard Top Navigation & Title Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
              <span className="badge">🐝 Beekeeper Portal</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>[Demo Data Pre-loaded]</span>
            </div>
            <h1 style={{ fontSize: '2rem', color: '#FFFFFF' }}>Beekeeper Management Dashboard</h1>
          </div>

          <button onClick={onReturnHome} className="btn-secondary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
            ← Back to Homepage
          </button>
        </div>

        {/* Horizontal Tab Sub-Navigation */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '0.75rem',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {navTabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`nav-link ${activeTab === t.id ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', padding: '0.6rem 1rem' }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content Renderer */}
        {activeTab === 'overview' && (
          <OverviewSection hives={hives} harvests={harvests} batches={batches} onNavigate={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === 'hives' && (
          <MyHivesSection hives={hives} onAddHive={handleAddHive} />
        )}
        {activeTab === 'production' && (
          <HoneyProductionSection harvests={harvests} hives={hives} onRecordHarvest={handleRecordHarvest} />
        )}
        {activeTab === 'batches' && (
          <HoneyBatchesSection batches={batches} harvests={harvests} onCreateBatch={handleCreateBatch} />
        )}
        {activeTab === 'monitoring' && (
          <HiveMonitoringSection hives={hives} />
        )}
        {activeTab === 'ai' && (
          <AIInsightsSection />
        )}
        {activeTab === 'traceability' && (
          <TraceabilitySection batches={batches} />
        )}
      </div>
    </div>
  );
}
