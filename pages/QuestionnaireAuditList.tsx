
import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, X, Check, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_QUESTIONNAIRE_AUDITS } from '../constants';
import { AuditStatus, AuditMethod } from '../types';

const REGIONS = ['全部', '澳洲', '欧洲', '亚洲'];
const COUNTRIES = ['全部', '英国', '澳大利亚', '日本', '中国'];

const STATUS_OPTIONS = [
    { label: '全部', value: 'all' },
    { label: '待审核', value: AuditStatus.PENDING },
    { label: '已退回', value: AuditStatus.RETURNED },
    { label: '已拒绝', value: AuditStatus.REJECTED },
];

const METHOD_OPTIONS = [
    { label: '全部', value: 'all' },
    { label: '自动审核', value: AuditMethod.AUTO },
    { label: '人工审核', value: AuditMethod.MANUAL },
];

const CURRENT_USER = 'Alex.W';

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

// --- Main Component ---

export const QuestionnaireAuditList = () => {
  const navigate = useNavigate();
  const [mainSearchTerm, setMainSearchTerm] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Filter States
  const [regionFilter, setRegionFilter] = useState<string[]>(['全部']);
  const [countryFilter, setCountryFilter] = useState<string[]>(['全部']);
  const [salesSearch, setSalesSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(AuditStatus.PENDING);
  const [auditMethodFilter, setAuditMethodFilter] = useState<string>('all');
  const [assigneeSearch, setAssigneeSearch] = useState('');
  const [auditorSearch, setAuditorSearch] = useState('');
  const [onlyMine, setOnlyMine] = useState(false);

  const getStatusBadge = (status: AuditStatus) => {
    switch(status) {
      case AuditStatus.PENDING:
        return <span className="px-2 py-1 rounded bg-orange-50 text-orange-600 border border-orange-100 text-xs font-medium">待审核</span>;
      case AuditStatus.APPROVED:
        return <span className="px-2 py-1 rounded bg-green-50 text-green-600 border border-green-100 text-xs font-medium">已通过</span>;
      case AuditStatus.REJECTED:
        return <span className="px-2 py-1 rounded bg-red-50 text-red-600 border border-red-100 text-xs font-medium">已拒绝</span>;
      case AuditStatus.RETURNED:
        return <span className="px-2 py-1 rounded bg-blue-50 text-blue-600 border border-blue-100 text-xs font-medium">已退回</span>;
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

  // Filter Logic
  const filteredData = MOCK_QUESTIONNAIRE_AUDITS.filter(item => {
    // 1. Search (Name/ID)
    const matchesSearch = item.user.name.toLowerCase().includes(mainSearchTerm.toLowerCase()) || 
                          item.user.id.toLowerCase().includes(mainSearchTerm.toLowerCase());
    
    // 2. Region & Country (Multi-select)
    const matchesRegion = regionFilter.includes('全部') || regionFilter.includes(item.user.region);
    const matchesCountry = countryFilter.includes('全部') || countryFilter.includes(item.user.country);

    // 3. Status & Method
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesMethod = auditMethodFilter === 'all' || item.auditMethod === auditMethodFilter;

    // 4. Sales
    const matchesSales = salesSearch === '' || 
                         item.salesName.toLowerCase().includes(salesSearch.toLowerCase()) || 
                         item.salesCode.toLowerCase().includes(salesSearch.toLowerCase());

    // 5. Personnel
    const matchesAssigneeSearch = assigneeSearch === '' || (item.assignedTo && item.assignedTo.toLowerCase().includes(assigneeSearch.toLowerCase()));
    const matchesAuditorSearch = auditorSearch === '' || (item.auditor && item.auditor.toLowerCase().includes(auditorSearch.toLowerCase()));

    // 6. Only Mine
    const matchesOnlyMine = !onlyMine || item.assignedTo === CURRENT_USER;

    return matchesSearch && matchesRegion && matchesCountry && matchesStatus && matchesMethod && matchesSales && matchesAssigneeSearch && matchesAuditorSearch && matchesOnlyMine;
  });

  const handleReset = () => {
    setRegionFilter(['全部']);
    setCountryFilter(['全部']);
    setSalesSearch('');
    setStatusFilter(AuditStatus.PENDING);
    setAuditMethodFilter('all');
    setAssigneeSearch('');
    setAuditorSearch('');
  };

  return (
    <div className="p-6 relative">
      <h1 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        问卷审核
      </h1>

      {/* Top Search & Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 mb-4 flex items-center gap-4">
        
        {/* Search Input */}
        <div className="flex items-center gap-2 w-[400px]">
          <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <input 
                type="text" 
                placeholder="搜索用户名、ID" 
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded focus:outline-none focus:border-blue-500 text-sm bg-white"
                value={mainSearchTerm}
                onChange={(e) => setMainSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm">
            搜索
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

        {/* Only Mine Checkbox */}
        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-slate-900 select-none ml-2">
            <input 
                type="checkbox" 
                checked={onlyMine}
                onChange={(e) => setOnlyMine(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors cursor-pointer"
            />
            仅展示自己
        </label>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">序号</th>
              <th className="px-6 py-4">用户信息</th>
              <th className="px-6 py-4">区域</th>
              <th className="px-6 py-4">国家</th>
              <th className="px-6 py-4">归属销售</th>
              <th className="px-6 py-4">审核方式</th>
              <th className="px-6 py-4">审核状态</th>
              <th className="px-6 py-4">指派人</th>
              <th className="px-6 py-4">审核人</th>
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
                        <td className="px-6 py-4 text-sm text-slate-600">{item.user.region}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.user.country}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                            {item.salesName}
                            <div className="text-xs text-slate-400">{item.salesCode}</div>
                        </td>
                        <td className="px-6 py-4">{getAuditMethodBadge(item.auditMethod)}</td>
                        <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.assignedTo || '-'}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.auditor || '-'}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                            {item.submitTime.split(' ')[0]}
                            <div className="text-xs text-slate-400">{item.submitTime.split(' ')[1]}</div>
                        </td>
                        <td className="px-6 py-4 text-right">
                            <button 
                                onClick={() => navigate(`/questionnaire-audit/${item.id}`)}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                                审核详情
                            </button>
                        </td>
                    </tr>
                ))
             ) : (
                <tr>
                    <td colSpan={11} className="px-6 py-12 text-center text-slate-400">
                        暂无符合条件的数据
                    </td>
                </tr>
             )}
          </tbody>
        </table>
         {/* Pagination */}
         <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
            <div className="text-sm text-slate-500">显示 {filteredData.length} 条数据</div>
            <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>&lt;</button>
                <button className="w-8 h-8 flex items-center justify-center border border-blue-500 rounded bg-blue-50 text-blue-600 font-medium">1</button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50" disabled>&gt;</button>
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

            <FilterSection title="国家">
                <SearchableMultiSelectDropdown 
                    options={COUNTRIES} 
                    values={countryFilter} 
                    onChange={setCountryFilter} 
                />
            </FilterSection>

            <FilterSection title="销售">
                 <input 
                    type="text"
                    placeholder="搜索销售名或Code"
                    className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
                    value={salesSearch}
                    onChange={(e) => setSalesSearch(e.target.value)}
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

            <div className="grid grid-cols-2 gap-4">
                <FilterSection title="指派人">
                     <input 
                        type="text"
                        placeholder="搜索姓名/ID"
                        className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
                        value={assigneeSearch}
                        onChange={(e) => setAssigneeSearch(e.target.value)}
                    />
                </FilterSection>
                <FilterSection title="审核人">
                     <input 
                        type="text"
                        placeholder="搜索姓名/ID"
                        className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
                        value={auditorSearch}
                        onChange={(e) => setAuditorSearch(e.target.value)}
                    />
                </FilterSection>
            </div>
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
