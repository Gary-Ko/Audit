

import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MOCK_LEVERAGE_AUDITS, MOCK_AGENT_AUDITS, MOCK_PAYMENT_AUDITS } from '../constants';
import { AuditStatus } from '../types';

const MenuItem = ({ icon: Icon, label, active, hasSub, onClick, expanded }: any) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between px-4 py-3 cursor-pointer text-sm font-medium transition-colors ${
      active ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon size={18} />
      <span>{label}</span>
    </div>
    {hasSub && (
      expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
    )}
  </div>
);

const SubMenuItem = ({ label, active, onClick, badge }: any) => (
  <div 
    onClick={onClick}
    className={`pl-12 pr-4 py-2 text-sm cursor-pointer transition-colors flex items-center justify-between ${
      active ? 'text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-800'
    }`}
  >
    <span>{label}</span>
    {badge}
  </div>
);

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuditActive = true; // Always expanded for this demo
  
  // Calculate pending counts
  const leverageAuditPendingCount = MOCK_LEVERAGE_AUDITS.filter(item => item.status === AuditStatus.PENDING).length;
  const agentAuditPendingCount = MOCK_AGENT_AUDITS.filter(item => item.status === AuditStatus.PENDING).length;
  const paymentAuditPendingCount = MOCK_PAYMENT_AUDITS.filter(item => item.status === AuditStatus.PENDING).length;
  // Assuming opening audit uses same mock requests for now, pending count logic:
  const openingAuditPendingCount = 0; // Placeholder

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-20">
      <div className="h-14 flex items-center px-6 border-b border-slate-100">
        <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs">S</div>
          Singularity Storm
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        <MenuItem icon={LayoutDashboard} label="总概览" />
        
        <MenuItem 
          icon={ClipboardCheck} 
          label="审核任务" 
          active={true} 
          hasSub={true} 
          expanded={true}
        />
        {/* Expanded Submenu */}
        <div className="mb-2">
            <SubMenuItem 
              label="开户审核" 
              active={location.pathname === '/opening-audit' || location.pathname.startsWith('/opening-audit/')}
              onClick={() => navigate('/opening-audit')}
            />
            <SubMenuItem 
              label="绑定审核" 
              active={location.pathname === '/' || location.pathname.startsWith('/detail')} 
              onClick={() => navigate('/')}
            />
            <SubMenuItem 
              label="杠杆审核" 
              active={location.pathname === '/leverage-audit' || location.pathname.startsWith('/leverage-audit/')}
              onClick={() => navigate('/leverage-audit')}
              badge={leverageAuditPendingCount > 0 ? (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {leverageAuditPendingCount}
                </span>
              ) : null}
            />
            <SubMenuItem 
                label="代理审核" 
                active={location.pathname === '/agent-audit' || location.pathname.startsWith('/agent-audit/')}
                onClick={() => navigate('/agent-audit')}
                badge={agentAuditPendingCount > 0 ? (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {agentAuditPendingCount}
                    </span>
                  ) : null}
            />
             <SubMenuItem 
                label="支付信息审核" 
                active={location.pathname === '/payment-audit' || location.pathname.startsWith('/payment-audit/')}
                onClick={() => navigate('/payment-audit')}
                badge={paymentAuditPendingCount > 0 ? (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {paymentAuditPendingCount}
                    </span>
                  ) : null}
            />
        </div>
      </div>

      <div className="p-4 border-t border-slate-100">
         <div className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
         </div>
      </div>
    </div>
  );
};