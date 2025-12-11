
import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_LEVERAGE_AUDITS } from '../constants';
import { AuditStatus, AuditMethod } from '../types';

export const LeverageAuditList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(AuditStatus.PENDING);
  const [auditMethodFilter, setAuditMethodFilter] = useState<string>('all');

  // Filter Logic
  const filteredData = MOCK_LEVERAGE_AUDITS.filter(item => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = item.requestId.toLowerCase().includes(term) || 
                          item.accountNumber.includes(term) ||
                          item.user.name.toLowerCase().includes(term);
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesMethod = auditMethodFilter === 'all' || item.auditMethod === auditMethodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  const getStatusBadge = (status: AuditStatus) => {
    switch(status) {
      case AuditStatus.PENDING:
        return <span className="px-2 py-1 rounded bg-orange-50 text-orange-600 border border-orange-100 text-xs font-medium">待审核</span>;
      case AuditStatus.APPROVED:
        return <span className="px-2 py-1 rounded bg-green-50 text-green-600 border border-green-100 text-xs font-medium">已通过</span>;
      case AuditStatus.REJECTED:
        return <span className="px-2 py-1 rounded bg-red-50 text-red-600 border border-red-100 text-xs font-medium">已拒绝</span>;
      default:
        return null;
    }
  };

  const getAuditMethodBadge = (method?: AuditMethod) => {
      if (method === AuditMethod.AUTO) {
          return <span className="px-2 py-1 rounded bg-blue-50 text-blue-600 border border-blue-100 text-xs font-medium">自动审核</span>;
      }
      return <span className="px-2 py-1 rounded bg-purple-50 text-purple-600 border border-purple-100 text-xs font-medium">人工审核</span>;
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-slate-800 mb-6">杠杆审核</h1>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 mb-4 flex items-center gap-4">
        <div className="flex items-center gap-2 w-[400px]">
          <div className="relative flex-1">
             <input 
                type="text" 
                placeholder="搜索MT4账号、用户名" 
                className="w-full px-4 py-2 border border-slate-200 rounded focus:outline-none focus:border-blue-500 text-sm bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
            <Search size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2">
            <select 
                className="px-3 py-2 border border-slate-200 rounded text-sm text-slate-600 focus:outline-none focus:border-blue-500 bg-white"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
            >
                <option value={AuditStatus.PENDING}>待审核</option>
                <option value={AuditStatus.APPROVED}>已通过</option>
                <option value={AuditStatus.REJECTED}>已拒绝</option>
                <option value="all">全部状态</option>
            </select>

            <select 
                className="px-3 py-2 border border-slate-200 rounded text-sm text-slate-600 focus:outline-none focus:border-blue-500 bg-white min-w-[100px]"
                value={auditMethodFilter}
                onChange={(e) => setAuditMethodFilter(e.target.value)}
            >
                <option value="all">全部方式</option>
                <option value={AuditMethod.AUTO}>自动审核</option>
                <option value={AuditMethod.MANUAL}>人工审核</option>
            </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">序号</th>
              <th className="px-6 py-4">用户信息</th>
              <th className="px-6 py-4">MT4/MT5账号</th>
              <th className="px-6 py-4">杠杆变更</th>
              <th className="px-6 py-4">申请时间</th>
              <th className="px-6 py-4">审核方式</th>
              <th className="px-6 py-4">状态</th>
              <th className="px-6 py-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
             {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-500">{index + 1}</td>
                        <td className="px-6 py-4">
                            <div className="flex flex-col">
                                <span className="font-medium text-slate-800">{item.user.name}</span>
                                <span className="text-xs text-slate-400">ID: {item.user.id}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.accountNumber}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 w-fit">
                                <span className="text-slate-400 text-sm">{item.oldLeverage}</span>
                                <ArrowRight size={14} className="text-blue-500" />
                                <span className="text-slate-800 font-bold text-sm">{item.newLeverage}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.applyTime}</td>
                        <td className="px-6 py-4">
                            {getAuditMethodBadge(item.auditMethod)}
                        </td>
                        <td className="px-6 py-4">
                            {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 text-right">
                            <button 
                                onClick={() => navigate(`/leverage-audit/${item.id}`)}
                                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                            >
                                审核详情
                            </button>
                        </td>
                    </tr>
                ))
             ) : (
                <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                        暂无符合条件的数据
                    </td>
                </tr>
             )}
          </tbody>
        </table>
         {/* Pagination - Reuse UI */}
         <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
            <div className="text-sm text-slate-500">显示 {filteredData.length} 条数据</div>
            <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>&lt;</button>
                <button className="w-8 h-8 flex items-center justify-center border border-blue-500 rounded bg-blue-50 text-blue-600 font-medium">1</button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50" disabled>&gt;</button>
            </div>
        </div>
      </div>
    </div>
  );
};
