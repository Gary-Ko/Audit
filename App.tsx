

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AuditList } from './pages/AuditList';
import { AuditDetail } from './pages/AuditDetail';
import { AccountAuditList } from './pages/AccountAuditList';
import { AccountAuditDetail } from './pages/AccountAuditDetail';
import { LeverageAuditList } from './pages/LeverageAuditList';
import { LeverageAuditDetail } from './pages/LeverageAuditDetail';
import { AgentAuditList } from './pages/AgentAuditList';
import { AgentAuditDetail } from './pages/AgentAuditDetail';
import { OpeningAuditList } from './pages/OpeningAuditList';
import { OpeningAuditDetail } from './pages/OpeningAuditDetail';
import { QuestionnaireAuditList } from './pages/QuestionnaireAuditList';
import { QuestionnaireAuditDetail } from './pages/QuestionnaireAuditDetail';
import { PaymentAuditList } from './pages/PaymentAuditList';
import { PaymentAuditDetail } from './pages/PaymentAuditDetail';

const App = () => {
  return (
    <Router>
      <div className="flex min-h-screen bg-[#f3f4f6]">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Header />
          <div className="mt-14">
             <Routes>
                <Route path="/" element={<AuditList />} />
                <Route path="/account-audit" element={<AccountAuditList />} />
                <Route path="/account-audit/:id" element={<AccountAuditDetail />} />
                <Route path="/opening-audit" element={<OpeningAuditList />} />
                <Route path="/opening-audit/:id" element={<OpeningAuditDetail />} />
                <Route path="/questionnaire-audit" element={<QuestionnaireAuditList />} />
                <Route path="/questionnaire-audit/:id" element={<QuestionnaireAuditDetail />} />
                <Route path="/leverage-audit" element={<LeverageAuditList />} />
                <Route path="/leverage-audit/:id" element={<LeverageAuditDetail />} />
                <Route path="/agent-audit" element={<AgentAuditList />} />
                <Route path="/agent-audit/:id" element={<AgentAuditDetail />} />
                <Route path="/payment-audit" element={<PaymentAuditList />} />
                <Route path="/payment-audit/:id" element={<PaymentAuditDetail />} />
                <Route path="/detail/:id" element={<AuditDetail />} />
             </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;