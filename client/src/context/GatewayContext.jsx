import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { gatewayApi } from '../api/gatewayApi';

const GatewayContext = createContext(null);

export const GatewayProvider = ({ children }) => {
  const [stats, setStats] = useState(null);
  const [agents, setAgents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedAgentId, setSelectedAgentId] = useState(null);
  
  // Modals
  const [killSwitchModal, setKillSwitchModal] = useState({ open: false, agent: null });
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [pitchDeckModalOpen, setPitchDeckModalOpen] = useState(false);
  const [terminalModalOpen, setTerminalModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(prev => (prev && prev.message === message ? null : prev));
    }, duration);
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const [statsData, agentsData, alertsData, approvalsData] = await Promise.all([
        gatewayApi.getDashboardStats().catch(() => null),
        gatewayApi.getAgents().catch(() => []),
        gatewayApi.getAlerts().catch(() => []),
        gatewayApi.getApprovals('PENDING').catch(() => []),
      ]);

      if (statsData) setStats(statsData);
      if (agentsData) setAgents(agentsData);
      if (alertsData) setAlerts(alertsData);
      if (approvalsData) setPendingApprovals(approvalsData);
    } catch (err) {
      console.error('Error refreshing gateway data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
    // Poll every 8 seconds for real-time live telemetry
    const interval = setInterval(refreshData, 8000);
    return () => clearInterval(interval);
  }, [refreshData]);

  const triggerKillSwitch = async (agentId, reason) => {
    try {
      const res = await gatewayApi.disableAgent(agentId, reason);
      showToast(`EMERGENCY STOP ENGAGED: Agent has been disabled!`, 'error');
      await refreshData();
      return res;
    } catch (err) {
      showToast(`Kill Switch Failed: ${err.message}`, 'error');
      throw err;
    }
  };

  const restoreAgent = async (agentId) => {
    try {
      const res = await gatewayApi.enableAgent(agentId);
      showToast(`Agent restored to ACTIVE status`, 'success');
      await refreshData();
      return res;
    } catch (err) {
      showToast(`Restore Failed: ${err.message}`, 'error');
      throw err;
    }
  };

  return (
    <GatewayContext.Provider
      value={{
        stats,
        agents,
        alerts,
        pendingApprovals,
        pendingApprovalsCount: pendingApprovals.length,
        loading,
        activeTab,
        setActiveTab,
        selectedAgentId,
        setSelectedAgentId,
        killSwitchModal,
        setKillSwitchModal,
        architectureModalOpen,
        setArchitectureModalOpen,
        pitchDeckModalOpen,
        setPitchDeckModalOpen,
        terminalModalOpen,
        setTerminalModalOpen,
        toast,
        showToast,
        refreshData,
        triggerKillSwitch,
        restoreAgent,
      }}
    >
      {children}
    </GatewayContext.Provider>
  );
};

export const useGateway = () => {
  const context = useContext(GatewayContext);
  if (!context) {
    throw new Error('useGateway must be used within a GatewayProvider');
  }
  return context;
};
