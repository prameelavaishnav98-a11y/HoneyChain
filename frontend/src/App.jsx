import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import KeyFeatures from './components/KeyFeatures';
import HowItWorks from './components/HowItWorks';
import ModulesView from './components/ModulesView';
import BeekeeperDashboard from './components/dashboard/BeekeeperDashboard';
import VerifyModal from './components/VerifyModal';
import LoginModal from './components/LoginModal';
import Footer from './components/Footer';
import ConsumerVerifyPage from './components/ConsumerVerifyPage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// Detect hash-based consumer verification route: #/verify/BATCH-ID
function getConsumerBatchId() {
  const hash = window.location.hash; // e.g. "#/verify/HC-2026-MUSTARD-089"
  const match = hash.match(/^#\/verify\/(.+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [consumerBatchId, setConsumerBatchId] = useState(() => getConsumerBatchId());

  // Backend health connection state (preserved)
  const [healthData, setHealthData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  // Listen for hash changes (QR scan navigation)
  useEffect(() => {
    const onHashChange = () => {
      setConsumerBatchId(getConsumerBatchId());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/health`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setHealthData(data);
      setIsConnected(true);
    } catch (err) {
      console.warn("Backend connection notice:", err.message);
      setIsConnected(false);
      setHealthData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  // If on consumer verify route, render the standalone page
  if (consumerBatchId) {
    return <ConsumerVerifyPage batchId={consumerBatchId} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        isConnected={isConnected}
      />

      <main style={{ flex: 1 }}>
        {activeTab === 'home' ? (
          <>
            <Hero 
              onOpenVerify={() => setIsVerifyOpen(true)}
              onOpenLogin={() => setIsLoginOpen(true)}
              onExploreModules={() => setActiveTab('traceability')}
            />
            <KeyFeatures onSelectModule={(tab) => setActiveTab(tab)} />
            <HowItWorks />
          </>
        ) : activeTab === 'dashboard' ? (
          <BeekeeperDashboard 
            onReturnHome={() => setActiveTab('home')} 
          />
        ) : (
          <ModulesView 
            activeTab={activeTab}
            onOpenVerify={() => setIsVerifyOpen(true)}
            onOpenLogin={() => setIsLoginOpen(true)}
          />
        )}
      </main>

      <VerifyModal 
        isOpen={isVerifyOpen} 
        onClose={() => setIsVerifyOpen(false)} 
      />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />

      <Footer 
        setActiveTab={setActiveTab}
        onOpenVerify={() => setIsVerifyOpen(true)}
      />
    </div>
  );
}
