import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ExecutiveOverview from './pages/ExecutiveOverview';
import SystemArchitecture from './pages/SystemArchitecture';
import InfrastructureArchitecture from './pages/InfrastructureArchitecture';
import DigitalTwin from './pages/DigitalTwin';
import EnvironmentalIntelligence from './pages/EnvironmentalIntelligence';
import AIArchitecture from './pages/AIArchitecture';
import Cybersecurity from './pages/Cybersecurity';
import DataArchitecture from './pages/DataArchitecture';
import OperationsCenter from './pages/OperationsCenter';
import HardwareBOM from './pages/HardwareBOM';
import StaffingPlan from './pages/StaffingPlan';
import FinancialModel from './pages/FinancialModel';
import Roadmap from './pages/Roadmap';
import InvestorDeliverables from './pages/InvestorDeliverables';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ExecutiveOverview />} />
          <Route path="system-architecture" element={<SystemArchitecture />} />
          <Route path="infrastructure" element={<InfrastructureArchitecture />} />
          <Route path="digital-twin" element={<DigitalTwin />} />
          <Route path="environmental" element={<EnvironmentalIntelligence />} />
          <Route path="ai" element={<AIArchitecture />} />
          <Route path="cybersecurity" element={<Cybersecurity />} />
          <Route path="data" element={<DataArchitecture />} />
          <Route path="operations" element={<OperationsCenter />} />
          <Route path="hardware" element={<HardwareBOM />} />
          <Route path="staffing" element={<StaffingPlan />} />
          <Route path="financial" element={<FinancialModel />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="investor" element={<InvestorDeliverables />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
