import React from 'react';
import { GatewayProvider, useGateway } from './context/GatewayContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { NotificationToast } from './components/layout/NotificationToast';
import { KillSwitchModal } from './components/common/KillSwitchModal';
import { ArchitectureModal } from './components/architecture/ArchitectureModal';
import { PitchDeckModal } from './components/presentation/PitchDeckModal';
import { AgentTerminalModal } from './components/terminal/AgentTerminalModal';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { AgentSimulatorPage } from './pages/AgentSimulatorPage';
import { AttackSimulatorPage } from './pages/AttackSimulatorPage';
import { AgentsPage } from './pages/AgentsPage';
import { AgentDetailPage } from './pages/AgentDetailPage';
import { RequestsPage } from './pages/RequestsPage';
import { RiskCenterPage } from './pages/RiskCenterPage';
import { ApprovalsPage } from './pages/ApprovalsPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { SecurityAlertsPage } from './pages/SecurityAlertsPage';
import { BehaviorAnalysisPage } from './pages/BehaviorAnalysisPage';
import { AgentManagementPage } from './pages/AgentManagementPage';
import { SettingsPage } from './pages/SettingsPage';

const AppContent = () => {
  const {
    activeTab,
    pitchDeckModalOpen,
    setPitchDeckModalOpen,
    terminalModalOpen,
    setTerminalModalOpen,
  } = useGateway();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'agent-simulator':
        return <AgentSimulatorPage />;
      case 'attack-simulator':
        return <AttackSimulatorPage />;
      case 'agents':
        return <AgentsPage />;
      case 'agent-detail':
        return <AgentDetailPage />;
      case 'requests':
        return <RequestsPage />;
      case 'risk-center':
        return <RiskCenterPage />;
      case 'approvals':
        return <ApprovalsPage />;
      case 'audit-logs':
        return <AuditLogsPage />;
      case 'alerts':
        return <SecurityAlertsPage />;
      case 'behavior':
        return <BehaviorAnalysisPage />;
      case 'agent-mgmt':
        return <AgentManagementPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#070B14] text-slate-100 bg-mesh-radial">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderActivePage()}
          </div>
        </main>
      </div>

      {/* Modals & Overlays */}
      <KillSwitchModal />
      <ArchitectureModal />
      <PitchDeckModal
        open={pitchDeckModalOpen}
        onClose={() => setPitchDeckModalOpen(false)}
      />
      <AgentTerminalModal
        open={terminalModalOpen}
        onClose={() => setTerminalModalOpen(false)}
      />
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <GatewayProvider>
      <AppContent />
    </GatewayProvider>
  );
}
