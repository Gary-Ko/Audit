
import React, { useState } from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_REQUESTS } from '../constants';
import { AuditStatus, Platform, AuditMethod } from '../types';

const CURRENT_USER = 'Alex.W'; // Simulated current system user

export const AuditList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(AuditStatus.PENDING);
  const [onlyMine, setOnlyMine] = useState(false);
  
  // New filters based on screenshot
  const [regionFilter, setRegionFilter] = useState('全部区域');
  const [platformFilter, setPlatformFilter] = useState('全部平台');
  const [auditMethodFilter, setAuditMethodFilter] = useState<string>('all');

  const filteredData = MOCK_REQUESTS.filter(item => {
    const matchesSearch = item.user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    const matchesAssignee = !onlyMine || item.assignedTo === CURRENT_USER;

    // Basic logic for demo purposes for new filters
    const matchesRegion = regionFilter === '全部区域' || item.user.region === regionFilter;
    const matchesPlatform = platformFilter === '全部平台' || item.platform === platformFilter.replace('MT', 'MT'); // simplistic match
    const matchesMethod = auditMethodFilter === 'all' || item.auditMethod === auditMethodFilter;

    return matchesSearch && matchesStatus && matchesAssignee && matchesRegion && matchesPlatform && matchesMethod;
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
      <h1 className="text-xl font-bold text-slate-800 mb-6">绑定审核</h1>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 mb-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 w-[400px]">
          <div className="relative flex-1">
             <input 
                type="text" 
                placeholder="搜索用户ID、姓名、邮箱、手机号" 
                className="w-full pl-4 pr-10 py-2 border border-slate-200 rounded focus:outline-none focus:border-blue-500 text-sm bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition-colors flex items-center justify-center">
            <Search size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1">
            <select 
                className="px-3 py-2 border border-slate-200 rounded text-sm text-slate-600 focus:outline-none focus:border-blue-500 bg-white min-w-[100px]"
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
            
            <select 
                className="px-3 py-2 border border-slate-200 rounded text-sm text-slate-600 focus:outline-none focus:border-blue-500 bg-white min-w-[100px]"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
            >
                <option>全部区域</option>
                <option>亚洲</option>
                <option>欧洲</option>
                <option>美洲</option>
            </select>

             <select 
                className="px-3 py-2 border border-slate-200 rounded text-sm text-slate-600 focus:outline-none focus:border-blue-500 bg-white min-w-[100px]"
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
            >
                <option>全部平台</option>
                <option>MT4</option>
                <option>MT5</option>
            </select>

            <div className="ml-4 flex items-center border-l border-slate-200 pl-4 h-8">
                <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-slate-900 select-none">
                    <input 
                        type="checkbox" 
                        checked={onlyMine}
                        onChange={(e) => setOnlyMine(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors cursor-pointer accent-blue-600"
                    />
                    仅展示自己
                </label>
            </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">序号</th>
              <th className="px-6 py-4">用户信息</th>
              <th className="px-6 py-4">邮箱</th>
              <th className="px-6 py-4">手机号</th>
              <th className="px-6 py-4">国家</th>
              <th className="px-6 py-4">地区</th>
              <th className="px-6 py-4">绑定账号</th>
              <th className="px-6 py-4">审核方式</th>
              <th className="px-6 py-4">审核状态</th>
              <th className="px-6 py-4">分配人员</th>
              <th className="px-6 py-4">申请时间</th>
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
                    <td className="px-6 py-4 text-sm text-slate-600">{item.user.email}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.user.phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                        <span className="text-blue-500 text-xs">🌐</span>
                        {item.user.country}
                    </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.user.region}</td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-800">{item.platform} - {item.accountNumber}</span>
                            <span className="text-xs text-slate-400">{item.serverName}</span>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                         {getAuditMethodBadge(item.auditMethod)}
                    </td>
                    <td className="px-6 py-4">
                    {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                        {item.assignedTo || <span className="text-slate-300">-</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                        {item.submitTime.split(' ')[0]}
                        <div className="text-xs text-slate-400">{item.submitTime.split(' ')[1]}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                    <button 
                        onClick={() => navigate(`/detail/${item.id}`)}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                    >
                        审核详情
                    </button>
                    </td>
                </tr>
                ))
            ) : (
                <tr>
                    <td colSpan={12} className="px-6 py-12 text-center text-slate-400">
                        暂无符合条件的数据
                    </td>
                </tr>
            )}
          </tbody>
        </table>
        
        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
            <div className="text-sm text-slate-500">
                显示 {filteredData.length} 条数据
            </div>
            <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
                    &lt;
                </button>
                <button className="w-8 h-8 flex items-center justify-center border border-blue-500 rounded bg-blue-50 text-blue-600 font-medium">
                    1
                </button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50" disabled>
                    &gt;
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
