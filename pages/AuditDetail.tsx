
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    Wallet, 
    Layers, 
    FileCheck, 
    UploadCloud, 
    X,
    History,
    ChevronUp,
    ChevronDown,
    CreditCard,
    ZoomIn
} from 'lucide-react';
import { MOCK_REQUESTS, MOCK_USER_TRADING_ACCOUNTS } from '../constants';
import { AuditStatus } from '../types';

const FieldRow = ({ label, value }: { label: string, value: string | React.ReactNode }) => (
    <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="text-sm font-medium text-slate-800 break-words">{value}</span>
    </div>
);

// Mock history data for demonstration
const MOCK_BINDING_HISTORY = [
    { id: 1, time: '2023-10-15 14:00:00', type: '系统审核', auditor: 'System', result: 'Passed', remark: 'Account verified' },
    { id: 2, time: '2023-10-15 14:05:00', type: '人工审核', auditor: 'Alex.W', result: 'Pending', remark: 'Checking leverage' }
];

const MOCK_HISTORICAL_SUBMISSIONS = [
    { 
        id: 1, 
        time: '2023/05/10 14:00', 
        action: '绑定申请', 
        account: '888001', 
        status: '已拒绝',
        details: {
            platform: 'MT4',
            accountNumber: '888001',
            serverName: 'Standard_USD',
            reason: '账户归属不一致'
        }
    }
];

export const AuditDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = MOCK_REQUESTS.find(r => r.id === id);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [expandedHistoryId, setExpandedHistoryId] = useState<number | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  if (!data) return <div className="p-10">Request not found</div>;

  const existingAccounts = MOCK_USER_TRADING_ACCOUNTS[data.user.id] || [];

  const handleApprove = () => {
    alert(`Request ${data.id} Approved successfully.`);
    navigate('/');
  };

  const handleReject = () => {
    // In a real app, this would submit to API
    alert(`Request ${data.id} Rejected. Reason: ${rejectReason}`);
    setRejectModalOpen(false);
    navigate('/');
  };

   const handleFileUpload = () => {
        if (uploadedFiles.length < 5) {
            setUploadedFiles(prev => [...prev, `Screenshot_${Date.now()}.png`]);
        }
    };

    const toggleHistoryItem = (itemId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedHistoryId(prev => prev === itemId ? null : itemId);
    };

    const getStatusColor = (status: AuditStatus) => {
        switch (status) {
            case AuditStatus.APPROVED: return 'text-green-600 bg-green-50 border-green-200';
            case AuditStatus.REJECTED: return 'text-red-600 bg-red-50 border-red-200';
            case AuditStatus.PENDING: return 'text-orange-600 bg-orange-50 border-orange-200';
            default: return 'text-slate-500 bg-slate-100 border-slate-200';
        }
    };

    const getStatusLabel = (status: AuditStatus) => {
        switch (status) {
            case AuditStatus.APPROVED: return '已通过';
            case AuditStatus.REJECTED: return '已拒绝';
            case AuditStatus.PENDING: return '待审核';
            default: return status;
        }
    };

  return (
    <div className="">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center gap-4">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded text-sm text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft size={16} />
          返回列表
        </button>
      </div>

      <div className="p-6 grid grid-cols-3 gap-6">
        
        {/* Left Column (Main Info) */}
        <div className="col-span-2 space-y-6">
          
          {/* Action Area */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400">
                申请ID: {data.id}
            </div>

            {data.status === AuditStatus.PENDING ? (
                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleApprove}
                        className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded shadow-sm transition-colors text-sm"
                    >
                        <CheckCircle size={16} />
                        审核通过
                    </button>
                    <button 
                        onClick={() => setRejectModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded shadow-sm transition-colors text-sm"
                    >
                        <XCircle size={16} />
                        审核不通过
                    </button>
                </div>
            ) : (
                <div className={`flex items-center gap-2 px-4 py-2 rounded border text-sm font-bold ${getStatusColor(data.status)}`}>
                    {data.status === AuditStatus.APPROVED ? <CheckCircle size={18}/> : <XCircle size={18}/>}
                    <span>此申请{getStatusLabel(data.status)}</span>
                </div>
            )}
          </div>

          {/* Module 1: Current Review Content (Binding Info) */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                 <span className="bg-blue-600 w-1 h-4 rounded-full"></span>
                 <h3 className="font-bold text-slate-800 text-sm">本次审核内容</h3>
             </div>
             
             <div className="grid grid-cols-3 gap-y-6 gap-x-8">
                <FieldRow label="交易平台" value={data.platform} />
                <FieldRow label="交易账号" value={data.accountNumber} />
                <FieldRow label="账户货币" value={data.currency} />
                <FieldRow label="杠杆比例" value={data.leverage} />
                <FieldRow label="服务器名称" value={
                    <span className="flex items-center gap-2">
                        {data.serverName}
                        <span className="text-green-500 text-[10px] border border-green-200 bg-green-50 px-1 rounded">Ping: 24ms</span>
                    </span>
                } />
                <FieldRow label="账号类型" value={data.brokerName.replace('_USD', '')} />
                <FieldRow label="申请提交时间" value={data.submitTime} />
                <FieldRow label="申请ID" value={data.id} />
             </div>
          </div>

          {/* Module 2: Existing Account Info */}
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                 <CreditCard size={18} className="text-blue-600" />
                 <span className="font-bold text-slate-800 text-sm">已有账号信息</span>
             </div>
             <div className="overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-3">账号信息</th>
                            <th className="px-6 py-3">服务器</th>
                            <th className="px-6 py-3">账号类型</th>
                            <th className="px-6 py-3">资金配置</th>
                            <th className="px-6 py-3">余额/净值</th>
                            <th className="px-6 py-3">状态</th>
                            <th className="px-6 py-3 text-right">创建时间</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {existingAccounts.length > 0 ? (
                            existingAccounts.map((account) => (
                                <tr key={account.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800 text-base">{account.accountNumber}</span>
                                            <span className="text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-1">{account.platform}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-xs">{account.serverName}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-slate-800 font-medium">{account.accountType}</span>
                                            <span className="text-xs text-slate-400">{account.brokerName.replace('_USD', '')}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-xs text-slate-600">
                                                <span className="text-slate-400 w-8">币种</span>
                                                <span className="font-medium bg-blue-50 text-blue-700 px-1.5 rounded">{account.currency}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-600">
                                                <span className="text-slate-400 w-8">杠杆</span>
                                                <span className="font-medium">{account.leverage}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-slate-800 font-medium">{account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                                            <span className="text-slate-400 text-xs">Eq: {account.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {account.status === 'Active' ? (
                                            <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs border border-green-100 font-medium">正常</span>
                                        ) : (
                                            <span className="text-slate-400 bg-slate-100 px-2 py-0.5 rounded text-xs border border-slate-200 font-medium">{account.status}</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-right text-xs font-mono">{account.createTime}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="px-6 py-8 text-center text-slate-400">暂无其他交易账号</td>
                            </tr>
                        )}
                    </tbody>
                </table>
             </div>
          </div>

          {/* Module 3: Audit Records & History */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                 <History size={16} className="text-blue-600" />
                 <span className="font-bold text-slate-800 text-sm">审核记录与历史</span>
             </div>
             
             {/* Audit Log Table */}
             <div className="p-0 border-b border-slate-100">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-4 py-2 font-medium">审核时间</th>
                            <th className="px-4 py-2 font-medium">审核类型</th>
                            <th className="px-4 py-2 font-medium">审核人</th>
                            <th className="px-4 py-2 font-medium">审核结果</th>
                            <th className="px-4 py-2 font-medium">备注/原因</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {MOCK_BINDING_HISTORY.map(record => (
                            <tr key={record.id}>
                                <td className="px-4 py-2 text-slate-600 text-xs">{record.time}</td>
                                <td className="px-4 py-2 text-slate-600">{record.type}</td>
                                <td className="px-4 py-2 text-slate-800">{record.auditor}</td>
                                <td className="px-4 py-2">
                                    <span className={`text-xs px-2 py-0.5 rounded border ${
                                        record.result === 'Passed' ? 'bg-green-50 text-green-600 border-green-200' : 
                                        record.result === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' :
                                        'bg-orange-50 text-orange-600 border-orange-200'
                                    }`}>
                                        {record.result}
                                    </span>
                                </td>
                                <td className="px-4 py-2 text-slate-500 text-xs">{record.remark}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>

             {/* Collapsible History */}
             <div 
                className="flex items-center justify-between px-6 py-3 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => setHistoryOpen(!historyOpen)}
            >
                <span className="font-bold text-slate-600 text-xs">查看历史提交内容</span>
                {historyOpen ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
            </div>

            {historyOpen && (
                <div className="border-t border-slate-100">
                    {MOCK_HISTORICAL_SUBMISSIONS.map(h => (
                        <div key={h.id} className="border-b border-slate-100 last:border-0">
                             <div 
                                className="flex items-center justify-between px-6 py-3 cursor-pointer hover:bg-slate-50 transition-colors"
                                onClick={(e) => toggleHistoryItem(h.id, e)}
                            >
                                <div className="flex items-center gap-6 text-sm">
                                    <span className="text-slate-600 w-40">{h.time}</span>
                                    <span className="text-slate-800 font-medium w-32">{h.action}</span>
                                    <span className="text-slate-600 w-32">账号: {h.account}</span>
                                     <span className={`text-xs px-2 py-0.5 rounded border w-fit text-red-600 bg-red-50 border-red-100`}>
                                        {h.status}
                                    </span>
                                </div>
                                {expandedHistoryId === h.id ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
                            </div>
                             {expandedHistoryId === h.id && (
                                <div className="bg-slate-50 p-4 border-t border-slate-100 px-6">
                                     <div className="text-xs text-slate-500 mb-2 italic">历史申请详情快照:</div>
                                     <div className="grid grid-cols-3 gap-6 opacity-80 pointer-events-none grayscale-[0.3]">
                                        <FieldRow label="交易平台" value={h.details.platform} />
                                        <FieldRow label="交易账号" value={h.details.accountNumber} />
                                        <FieldRow label="服务器名称" value={h.details.serverName} />
                                        <FieldRow label="拒绝原因" value={<span className="text-red-600">{h.details.reason}</span>} />
                                     </div>
                                </div>
                             )}
                        </div>
                    ))}
                </div>
            )}
          </div>

        </div>

        {/* Right Column (Sidebar Info) */}
        <div className="col-span-1 space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm sticky top-6">
                
                {/* Header: Avatar, Name, ID, Status */}
                <div className="flex items-start gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-xl shrink-0">
                        {data.user.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                        <div className="font-bold text-slate-900 text-lg leading-tight mb-1">{data.user.name}</div>
                        <div className="text-xs text-slate-500 mb-1">账户ID: {data.user.id}</div>
                        <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded border border-green-200">
                            启用
                        </span>
                    </div>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                {/* Last Login */}
                <div className="mb-6">
                    <h4 className="font-bold text-slate-800 text-sm mb-2">最近登录</h4>
                    <div className="text-xs text-slate-500 space-y-1">
                        <div>操作IP (地点) ： {data.user.lastIp} (中国 北京)</div>
                        <div>登录时间 ： 2024-11-28 14:30:00</div>
                    </div>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                {/* Info Details */}
                <div className="mb-6">
                    <h4 className="font-bold text-slate-800 text-sm mb-3">信息详情</h4>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-slate-500">手机号：</span>
                            <span className="text-slate-800 font-medium">{data.user.phone}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">邮箱：</span>
                            <span className="text-slate-800 font-medium truncate max-w-[150px]" title={data.user.email}>{data.user.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">分组：</span>
                            <span className="text-slate-800 font-medium">分组A</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">国家/地区：</span>
                            <span className="text-slate-800 font-medium">{data.user.country}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">CRM账户类型：</span>
                            <span className="text-slate-800 font-medium">{data.user.role === 'IB代理' ? '代理' : '用户'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">偏好语言：</span>
                            <span className="text-slate-800 font-medium">中文</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">注册时间：</span>
                            <span className="text-slate-800 font-medium">{data.user.registrationDate} 10:30:00</span>
                        </div>
                    </div>
                </div>

                {/* Tags */}
                <div>
                    <h4 className="font-bold text-slate-800 text-sm mb-3">标签</h4>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded font-medium">VIP</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded font-medium">活跃用户</span>
                    </div>
                </div>

            </div>
        </div>
      </div>

      {/* Reject Modal */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-[500px] overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 font-bold text-slate-800 flex justify-between items-center">
                    <span>审核不通过</span>
                    <button onClick={() => setRejectModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">
                            <span className="text-red-500 mr-1">*</span>审核不通过理由
                        </label>
                        <div className="relative">
                            <textarea 
                                className="w-full h-32 border border-slate-300 rounded p-3 text-sm focus:outline-none focus:border-blue-500 resize-none bg-white"
                                placeholder="请详细说明审核不通过的原因"
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value.slice(0, 500))}
                                maxLength={500}
                            ></textarea>
                            <div className="text-right text-xs text-slate-400 mt-1">
                                {rejectReason.length} / 500
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">佐证材料 (可选，最多5张)</label>
                        <div className="flex flex-wrap gap-3">
                            {uploadedFiles.map((file, idx) => (
                                <div key={idx} className="w-24 h-24 rounded border border-slate-200 bg-slate-50 flex flex-col items-center justify-center relative group">
                                    <FileCheck size={24} className="text-blue-500 mb-1" />
                                    <span className="text-[10px] text-slate-500 px-2 truncate w-full text-center">{file}</span>
                                    <button 
                                        onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== idx))}
                                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}
                            
                            {uploadedFiles.length < 5 && (
                                <div 
                                    className="w-24 h-24 border-2 border-dashed border-slate-300 rounded flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50/10 transition-colors cursor-pointer"
                                    onClick={handleFileUpload}
                                >
                                    <UploadCloud size={24} className="mb-1" />
                                    <span className="text-xs">选择图片</span>
                                </div>
                            )}
                        </div>
                        <div className="mt-2 text-xs text-slate-400">
                            支持上传图片，单张不超过5MB，最多5张
                        </div>
                    </div>
                </div>
                <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3">
                    <button 
                        onClick={() => setRejectModalOpen(false)}
                        className="px-6 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 text-sm font-medium bg-white"
                    >
                        取消
                    </button>
                    <button 
                        onClick={handleReject}
                        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium transition-colors"
                    >
                        确认提交
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
