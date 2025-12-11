

import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, X, Check, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_REQUESTS } from '../constants';
import { AuditStatus, Platform, AuditMethod } from '../types';

const CURRENT_USER = 'Alex.W'; // Simulated current system user

const REGIONS = ['全部', '澳洲', '欧洲', '亚洲', '美洲'];
const PLATFORMS = ['全部', 'MT4', 'MT5'];

const STATUS_OPTIONS = [
    { label: '全部', value: 'all' },
    { label: '待审核', value: AuditStatus.PENDING },
    { label: '已通过', value: AuditStatus.APPROVED },
    { label: '已拒绝', value: AuditStatus.REJECTED },
];

const METHOD_OPTIONS = [
    { label: '全部', value: 'all' },
    { label: '自动审核', value: AuditMethod.AUTO },
    { label: '人工审核', value: AuditMethod.MANUAL },
];

// --- Helper Components ---

const FilterSection = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="space-y-3">
    <div className="font-bold text-slate-800 text-sm">{title}</div>
    {children}
  </div>
);

const ToggleGroup = ({ options, value, onChange }: { options: {label: string, value: string}[], value: string, onChange: (val: string) => void }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((opt) => (
      <button
        key={opt.value}
        onClick={() => onChange(opt.value)}
        className={`px-3 py-1.5 text-xs rounded border transition-colors ${
          value === opt.value
            ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

const SearchableMultiSelectDropdown = ({ options, values, onChange, placeholder }: { options: string[], values: string[], onChange: (vals: string[]) => void, placeholder?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
      if (option === '全部') {
          onChange(['全部']);
          return;
      }

      let newValues = [...values];
      if (newValues.includes('全部')) {
          newValues = [];
      }

      if (newValues.includes(option)) {
          newValues = newValues.filter(v => v !== option);
      } else {
          newValues.push(option);
      }

      if (newValues.length === 0) {
          onChange(['全部']);
      } else {
          onChange(newValues);
      }
  };

  const displayValue = values.includes('全部') 
    ? '全部' 
    : values.length > 0 
        ? values.join(', ') 
        : (placeholder || '请选择');

  return (
    <div className="relative" ref={containerRef}>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-3 py-2 border border-slate-200 rounded text-sm bg-white flex items-center justify-between hover:border-blue-400 focus:border-blue-500 transition-colors"
        >
            <span className={`truncate mr-2 ${values.includes('全部') ? 'text-slate-600' : 'text-slate-800'}`}>
                {displayValue}
            </span>
            <ChevronDown size={14} className={`text-slate-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded shadow-lg z-20 max-h-60 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-100">
                <div className="p-2 border-b border-slate-100">
                    <div className="relative">
                        <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                            type="text"
                            placeholder="搜索..." 
                            className="w-full pl-7 pr-2 py-1.5 text-xs border border-slate-200 rounded bg-slate-50 focus:outline-none focus:border-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>
                <div className="overflow-y-auto flex-1 custom-scrollbar p-1">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((opt) => {
                            const isSelected = values.includes(opt);
                            return (
                                <button 
                                    key={opt}
                                    onClick={() => handleSelect(opt)}
                                    className={`w-full text-left px-3 py-2 text-sm rounded hover:bg-slate-50 transition-colors flex items-center justify-between ${isSelected ? 'text-blue-600 bg-blue-50 font-medium' : 'text-slate-600'}`}
                                >
                                    <span>{opt}</span>
                                    {isSelected && <Check size={14} />}
                                </button>
                            );
                        })
                    ) : (
                        <div className="p-3 text-xs text-slate-400 text-center">无匹配项</div>
                    )}
                </div>
            </div>
        )}
    </div>
  );
};

export const OpeningAuditList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>(AuditStatus.PENDING);
  const [auditMethodFilter, setAuditMethodFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string[]>(['全部']);
  const [platformFilter, setPlatformFilter] = useState<string[]>(['全部']);
  const [onlyMine, setOnlyMine] = useState(false);
  
  const filteredData = MOCK_REQUESTS.filter(item => {
    const matchesSearch = item.user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesMethod = auditMethodFilter === 'all' || item.auditMethod === auditMethodFilter;
    const matchesRegion = regionFilter.includes('全部') || regionFilter.includes(item.user.region);
    const matchesPlatform = platformFilter.includes('全部') || platformFilter.includes(item.platform);
    
    const matchesAssignee = !onlyMine || item.assignedTo === CURRENT_USER;

    return matchesSearch && matchesStatus && matchesMethod && matchesRegion && matchesPlatform && matchesAssignee;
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

  const handleReset = () => {
      setStatusFilter(AuditStatus.PENDING);
      setAuditMethodFilter('all');
      setRegionFilter(['全部']);
      setPlatformFilter(['全部']);
  };

  return (
    <div className="p-6 relative">
      <h1 className="text-xl font-bold text-slate-800 mb-6">开户审核</h1>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 mb-4 flex items-center gap-4">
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

        {/* Filter Trigger */}
        <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 hover:text-slate-800 text-sm transition-colors bg-white"
        >
            <Filter size={16} />
            筛选
        </button>

        <div className="ml-2 flex items-center h-8">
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
                        onClick={() => navigate(`/opening-audit/${item.id}`)}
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

      {/* Filter Drawer Overlay */}
      {isDrawerOpen && (
        <div 
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setIsDrawerOpen(false)}
        ></div>
      )}

      {/* Filter Drawer */}
      <div className={`fixed top-0 right-0 h-full w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
         <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-lg text-slate-800">高级筛选</h2>
            <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={20} />
            </button>
         </div>
            
         <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            <FilterSection title="区域">
                <SearchableMultiSelectDropdown 
                    options={REGIONS} 
                    values={regionFilter} 
                    onChange={setRegionFilter} 
                />
            </FilterSection>

            <FilterSection title="平台">
                <SearchableMultiSelectDropdown 
                    options={PLATFORMS} 
                    values={platformFilter} 
                    onChange={setPlatformFilter} 
                />
            </FilterSection>

            <FilterSection title="审核方式">
                <ToggleGroup 
                    options={METHOD_OPTIONS}
                    value={auditMethodFilter}
                    onChange={setAuditMethodFilter}
                />
            </FilterSection>

            <FilterSection title="审核状态">
                <ToggleGroup 
                    options={STATUS_OPTIONS}
                    value={statusFilter}
                    onChange={setStatusFilter}
                />
            </FilterSection>

         </div>

         {/* Drawer Footer */}
         <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex gap-4">
            <button 
                onClick={handleReset}
                className="flex-1 py-2 border border-slate-300 rounded text-slate-700 font-medium hover:bg-white transition-colors"
            >
                重置
            </button>
            <button 
                onClick={() => setIsDrawerOpen(false)}
                className="flex-1 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors"
            >
                确认筛选
            </button>
         </div>
      </div>

    </div>
  );
};