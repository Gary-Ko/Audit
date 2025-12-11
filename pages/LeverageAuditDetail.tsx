
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    X,
    History,
    FileText,
    ArrowRight,
    TrendingUp,
    Info
} from 'lucide-react';
import { MOCK_LEVERAGE_AUDITS, MOCK_USER_TRADING_ACCOUNTS, MOCK_LEVERAGE_HISTORY } from '../constants';
import { AuditStatus } from '../types';

const FieldRow = ({ label, value }: { label: string, value: string | React.ReactNode }) => (
    <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="text-sm font-medium text-slate-800 break-words">{value}</span>
    </div>
);

export const LeverageAuditDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = MOCK_LEVERAGE_AUDITS.find(r => r.id === id);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  if (!data) return <div className="p-10">Request not found</div>;

  // Find account details to show financial status
  const userAccounts = MOCK_USER_TRADING_ACCOUNTS[data.user.id] || [];
  const accountInfo = userAccounts.find(acc => acc.accountNumber === data.accountNumber);

  const handleApprove = () => {
    alert(`Leverage Request ${data.id} Approved successfully.`);
    navigate('/leverage-audit');
  };

  const handleReject = () => {
    alert(`Leverage Request ${data.id} Rejected. Reason: ${rejectReason}`);
    setRejectModalOpen(false);
    navigate('/leverage-audit');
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
          onClick={() => navigate('/leverage-audit')}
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
                申请单号: {data.requestId}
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

          {/* Module 1: Current Review Content */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                 <span className="bg-blue-600 w-1 h-4 rounded-full"></span>
                 <h3 className="font-bold text-slate-800 text-sm">本次审核内容</h3>
             </div>
             
             <div className="grid grid-cols-3 gap-y-6 gap-x-8">
                <FieldRow label="MT4/MT5账号" value={data.accountNumber} />
                <FieldRow label="原杠杆" value={data.oldLeverage} />
                <FieldRow label="新杠杆" value={
                    <div className="flex items-center gap-2 text-blue-600 font-bold">
                        {data.newLeverage}
                        <ArrowRight size={14} />
                    </div>
                } />
                <FieldRow label="申请时间" value={data.applyTime} />
                <FieldRow label="服务器" value={accountInfo?.serverName || 'Unknown'} />
                <FieldRow label="账户类型" value={accountInfo?.accountType || 'Standard'} />
             </div>
          </div>

          {/* Module 2: Financial Status */}
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                 <TrendingUp size={18} className="text-blue-600" />
                 <span className="font-bold text-slate-800 text-sm">已有账户财务情况</span>
             </div>
             
             {accountInfo ? (
                 <div className="p-6 grid grid-cols-3 gap-6">
                     <div className="p-4 bg-slate-50 rounded border border-slate-100 flex flex-col gap-1">
                         <span className="text-xs text-slate-500">余额 (Balance)</span>
                         <span className="text-lg font-bold text-slate-800">{accountInfo.balance.toLocaleString()} {accountInfo.currency}</span>
                     </div>
                     <div className="p-4 bg-slate-50 rounded border border-slate-100 flex flex-col gap-1">
                         <span className="text-xs text-slate-500">净值 (Equity)</span>
                         <span className="text-lg font-bold text-slate-800">{accountInfo.equity.toLocaleString()} {accountInfo.currency}</span>
                     </div>
                     {/* Mocked data for demo since not in base type */}
                     <div className="p-4 bg-slate-50 rounded border border-slate-100 flex flex-col gap-1">
                         <span className="text-xs text-slate-500">预付款比例 (Margin Level)</span>
                         <span className="text-lg font-bold text-green-600">450.00%</span>
                     </div>
                     <div className="p-4 bg-slate-50 rounded border border-slate-100 flex flex-col gap-1">
                         <span className="text-xs text-slate-500">持仓 (Open Lots)</span>
                         <span className="text-lg font-bold text-slate-800">2.50</span>
                     </div>
                     <div className="p-4 bg-slate-50 rounded border border-slate-100 flex flex-col gap-1">
                         <span className="text-xs text-slate-500">可用预付款 (Free Margin)</span>
                         <span className="text-lg font-bold text-slate-800">{(accountInfo.equity * 0.8).toLocaleString()} {accountInfo.currency}</span>
                     </div>
                 </div>
             ) : (
                <div className="p-8 text-center text-slate-400 flex flex-col items-center gap-2">
                    <Info size={24} />
                    <span>未找到该账户的详细财务信息</span>
                </div>
             )}
          </div>

          {/* Module 3: Audit Records & History */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                 <History size={16} className="text-blue-600" />
                 <span className="font-bold text-slate-800 text-sm">审核记录与历史</span>
             </div>
             
             {/* Audit Log Table */}
             <div className="p-0">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-6 py-3 font-medium">审核时间</th>
                            <th className="px-6 py-3 font-medium">审核类型</th>
                            <th className="px-6 py-3 font-medium">审核人</th>
                            <th className="px-6 py-3 font-medium">审核结果</th>
                            <th className="px-6 py-3 font-medium">备注/原因</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {MOCK_LEVERAGE_HISTORY.map(record => (
                            <tr key={record.id}>
                                <td className="px-6 py-3 text-slate-600 text-xs">{record.time}</td>
                                <td className="px-6 py-3 text-slate-600">{record.type}</td>
                                <td className="px-6 py-3 text-slate-800">{record.auditor}</td>
                                <td className="px-6 py-3">
                                    <span className={`text-xs px-2 py-0.5 rounded border ${
                                        record.result === 'Passed' ? 'bg-green-50 text-green-600 border-green-200' : 
                                        record.result === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' :
                                        'bg-orange-50 text-orange-600 border-orange-200'
                                    }`}>
                                        {record.result}
                                    </span>
                                </td>
                                <td className="px-6 py-3 text-slate-500 text-xs">{record.remark}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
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
