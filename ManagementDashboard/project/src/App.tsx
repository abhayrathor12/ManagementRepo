import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/layout/Layout';
import { Page } from './components/layout/Sidebar';

import Dashboard from './pages/Dashboard';
import ManpowerPlanning from './pages/ManpowerPlanning';
import AbsenteeismAttrition from './pages/AbsenteeismAttrition';
import MultiSkilledManpower from './pages/MultiSkilledManpower';
import DefectTrend from './pages/DefectTrend';
import RejectionTrend from './pages/RejectionTrend';
import ManagementCause from './pages/ManagementCause';
import TrainingPlan from './pages/TrainingPlan';
import TrainTheTrainers from './pages/TrainTheTrainers';
import RefresherTrainings from './pages/RefresherTrainings';
import ActionPlan from './pages/ActionPlan';
import ImprovementActionPlan from './pages/ImprovementActionPlan';
import ProgressMonitoring from './pages/ProgressMonitoring';

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard Overview',
  manpower: 'Man Power Planning',
  absenteeism: 'Absenteeism & Attrition',
  multiskill: 'Multi Skilled Manpower',
  defect: 'Defect Trend & Cause Summary',
  rejection: 'Internal Rejection & Customer Defect Trend',
  'mgmt-cause': 'Management Cause Analysis',
  'training-plan': 'Training Plan vs Adherence',
  'train-trainers': 'Train the Trainers',
  refresher: 'Refresher Trainings',
  'action-plan': 'Action Plan (Strategy)',
  'improvement-plan': 'Improvement Action Plan',
  progress: 'Progress Monitoring',
};

function PageContent({ page }: { page: Page }) {
  switch (page) {
    case 'dashboard': return <Dashboard />;
    case 'manpower': return <ManpowerPlanning />;
    case 'absenteeism': return <AbsenteeismAttrition />;
    case 'multiskill': return <MultiSkilledManpower />;
    case 'defect': return <DefectTrend />;
    case 'rejection': return <RejectionTrend />;
    case 'mgmt-cause': return <ManagementCause />;
    case 'training-plan': return <TrainingPlan />;
    case 'train-trainers': return <TrainTheTrainers />;
    case 'refresher': return <RefresherTrainings />;
    case 'action-plan': return <ActionPlan />;
    case 'improvement-plan': return <ImprovementActionPlan />;
    case 'progress': return <ProgressMonitoring />;
    default: return <Dashboard />;
  }
}

function AppInner() {
  const [activePage, setActivePage] = useState<Page>('dashboard');

  return (
    <Layout
      activePage={activePage}
      onNavigate={setActivePage}
      title={pageTitles[activePage]}
    >
      <PageContent page={activePage} />
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
