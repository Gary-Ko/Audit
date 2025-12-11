
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    X,
    FileText,
    ChevronDown,
    ChevronUp,
    AlertTriangle,
    CreditCard,
    History,
    UploadCloud,
    FileCheck
} from 'lucide-react';
import { MOCK_REQUESTS, MOCK_OPENING_DETAILS } from '../constants';
import { AuditStatus } from '../types';

const FieldRow = ({ label, value }: { label: string, value: string | React.ReactNode }) => (
    <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="text-sm font-medium text-slate-800 break-words">{value}</span>
    </div>
);

export const OpeningAuditDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // State
    const [activeTab, setActiveTab] = useState<'personal' | 'risk' | 'trading'>('personal');
    const [globalAuditAction, setGlobalAuditAction] = useState<'approve' | 'reject'>('approve');
    const [confirmApproveModalOpen, setConfirmApproveModalOpen] = useState(false);
    const [rejectModalOpen, setRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
    
    // Content state
    const [historyOpen, setHistoryOpen] = useState(false);
    const [expandedHistoryId, setExpandedHistoryId] = useState<number | null>(null);

    const data = MOCK_REQUESTS.find(r => r.id === id); // Reusing Binding Request just for main request info wrapper
    const details = MOCK_OPENING_DETAILS;

    if (!data) return <div className="p-10">Request not found</div>;

    const handleGlobalSubmit = () => {
        if (globalAuditAction === 'approve') {
            setConfirmApproveModalOpen(true);
        } else {
            setRejectModalOpen(true);
        }
    };

    const confirmApprove = () => {
        alert('Audit Approved');
        setConfirmApproveModalOpen(false);
        navigate('/opening-audit');
    };

    const confirmReject = () => {
        if (!rejectReason.trim()) {
            alert('Please enter a rejection reason.');
            return;
        }
        alert(`Audit Rejected. Reason: ${rejectReason}`);
        setRejectModalOpen(false);
        navigate('/opening-audit');
    };

    const handleFileUpload = () => {
        if (uploadedFiles.length < 5) {
            setUploadedFiles(prev => [...prev, `Evidence_${Date.now()}.png`]);
        }
    };

    const toggleHistoryItem = (itemId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedHistoryId(prev => prev === itemId ? null : itemId);
    };

    return (
        <div className="p-6 max-w-[1600px] mx-auto min-h-screen">
            {/* Top Navigation */}
            <div className="mb-6 flex items-center justify-between">
                 <button 
                    onClick={() => navigate('/opening-audit')}
                    className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft size={16} />
                    返回开户审核列表
                </button>
            </div>

            <div className="flex gap-6 items-start">
                
                {/* LEFT COLUMN - Main Content */}
                <div className="flex-1 min-w-0 flex flex-col gap-6">

                     {/* GLOBAL AUDIT MODULE */}
                     {data.status === AuditStatus.PENDING && (
                        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm sticky top-20 z-10">
                            <div className="font-bold text-slate-800 text-sm mb-4">审核操作</div>
                            <div className="h-px bg-slate-100 mb-6"></div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className="font-bold text-slate-700 text-sm">审核状态</div>
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'approve' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                            {globalAuditAction === 'approve' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                        </div>
                                        <input 
                                            type="radio" 
                                            className="hidden" 
                                            checked={globalAuditAction === 'approve'} 
                                            onChange={() => setGlobalAuditAction('approve')} 
                                        />
                                        <span className="text-sm text-slate-700">审核通过</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer group">
                                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'reject' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                            {globalAuditAction === 'reject' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                        </div>
                                        <input 
                                            type="radio" 
                                            className="hidden" 
                                            checked={globalAuditAction === 'reject'} 
                                            onChange={() => setGlobalAuditAction('reject')} 
                                        />
                                        <span className="text-sm text-slate-700">审核不通过</span>
                                    </label>
                                </div>
                                
                                <button 
                                    onClick={handleGlobalSubmit}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-1.5 rounded text-sm font-medium transition-colors shadow-sm"
                                >
                                    提交
                                </button>
                            </div>
                        </div>
                     )}

                    {/* TABS & CONTENT */}
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden min-h-[500px]">
                        {/* Tab Headers */}
                        <div className="flex border-b border-slate-200">
                            <button 
                                onClick={() => setActiveTab('personal')}
                                className={`flex-1 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'personal' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                            >
                                个人信息
                            </button>
                            <button 
                                onClick={() => setActiveTab('risk')}
                                className={`flex-1 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'risk' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                            >
                                风险评估
                            </button>
                            <button 
                                onClick={() => setActiveTab('trading')}
                                className={`flex-1 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'trading' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                            >
                                交易偏好
                            </button>
                        </div>

                        <div className="p-6">
                            {/* TAB 1: PERSONAL INFO */}
                            {activeTab === 'personal' && (
                                <div className="space-y-6">
                                     <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-blue-600 w-1 h-4 rounded-full"></span>
                                        <h3 className="font-bold text-slate-800 text-sm">用户填写信息</h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-8 p-4 bg-slate-50 rounded border border-slate-100">
                                        <FieldRow label="姓名" value={details.personalInfo.name} />
                                        <FieldRow label="国家/地区" value={details.personalInfo.country} />
                                        <FieldRow label="出生日期" value={details.personalInfo.dob} />
                                        <FieldRow label="邮箱" value={details.personalInfo.email} />
                                    </div>
                                </div>
                            )}

                            {/* TAB 2: RISK ASSESSMENT */}
                            {activeTab === 'risk' && (
                                <div className="space-y-6">
                                     {/* Summary Header */}
                                    <div className="flex items-center justify-between bg-slate-50 p-4 rounded border border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <span className="bg-blue-600 w-1 h-4 rounded-full"></span>
                                            <h3 className="font-bold text-slate-800 text-sm">本次评估结果</h3>
                                        </div>
                                        <div className="flex gap-6 text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-500">提交时间:</span>
                                                <span className="font-medium text-slate-800">{details.riskAssessment.submitTime}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-500">得分:</span>
                                                <span className="font-bold text-slate-800 text-lg">{details.riskAssessment.score}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-500">结果:</span>
                                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${details.riskAssessment.result === '未通过' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                                    {details.riskAssessment.result}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Modules */}
                                    <div className="space-y-4">
                                        {details.riskAssessment.modules.map((module: any) => (
                                            <div key={module.id} className="border border-slate-200 rounded-lg overflow-hidden">
                                                <div className="bg-slate-50 px-4 py-3 flex justify-between items-center">
                                                    <div className="font-bold text-slate-700 text-sm flex items-center gap-2">
                                                        <span className="bg-blue-500 text-white text-[10px] px-1.5 rounded">Module {module.id}</span>
                                                        {module.title}
                                                    </div>
                                                    <span className="text-xs text-slate-400">{module.count} 题</span>
                                                </div>
                                                {module.questions && (
                                                    <div className="divide-y divide-slate-100">
                                                        {module.questions.map((q: any) => (
                                                            <div key={q.id} className="p-4 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                                                                <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0">
                                                                    {q.id}
                                                                </div>
                                                                <div className="flex-1 space-y-1">
                                                                    <div className="text-sm font-medium text-slate-800">{q.text} <span className="text-slate-400 text-xs font-normal ml-1">[{q.type}]</span></div>
                                                                    <div className="text-sm text-slate-600">用户回答: <span className="font-medium text-slate-900">{q.answer}</span></div>
                                                                </div>
                                                                <div className="text-right">
                                                                    {q.isCorrect ? (
                                                                        <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                                                                            <CheckCircle size={14} /> 正确
                                                                        </div>
                                                                    ) : (
                                                                        <div className="flex items-center gap-1 text-red-600 text-xs font-bold">
                                                                            <XCircle size={14} /> 错误
                                                                        </div>
                                                                    )}
                                                                    <div className="text-slate-400 text-xs mt-1">{q.score}分</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    
                                     {/* History */}
                                     <div className="border-t border-slate-200 pt-4">
                                        <div 
                                            className="flex items-center justify-between px-4 py-2 bg-slate-50 rounded cursor-pointer hover:bg-slate-100 transition-colors"
                                            onClick={() => setHistoryOpen(!historyOpen)}
                                        >
                                            <div className="flex items-center gap-2 font-bold text-slate-600 text-xs">
                                                <History size={14} />
                                                查看历史答题记录
                                            </div>
                                            {historyOpen ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
                                        </div>

                                        {historyOpen && (
                                            <div className="mt-2 space-y-2">
                                                {details.riskAssessment.answerHistory.map((h: any) => (
                                                    <div key={h.id} className="border border-slate-100 rounded overflow-hidden">
                                                        <div 
                                                            className="flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 cursor-pointer"
                                                            onClick={(e) => toggleHistoryItem(h.id, e)}
                                                        >
                                                            <div className="flex gap-6 text-sm">
                                                                <span className="text-slate-600 font-mono text-xs">{h.submitTime}</span>
                                                                <span className="text-slate-800 font-medium">总分: {h.score}</span>
                                                                <span className={`text-xs px-2 py-0.5 rounded border ${h.result === '未通过' ? 'text-red-600 bg-red-50 border-red-100' : 'text-green-600 bg-green-50 border-green-100'}`}>
                                                                    {h.result}
                                                                </span>
                                                            </div>
                                                            {expandedHistoryId === h.id ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
                                                        </div>
                                                        {expandedHistoryId === h.id && (
                                                            <div className="p-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center italic">
                                                                (历史答题详情快照展示区)
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                     </div>
                                </div>
                            )}

                             {/* TAB 3: TRADING PREFERENCE */}
                             {activeTab === 'trading' && (
                                <div className="space-y-6">
                                     <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-blue-600 w-1 h-4 rounded-full"></span>
                                        <h3 className="font-bold text-slate-800 text-sm">本次申请账户设置</h3>
                                    </div>
                                    <div className="grid grid-cols-3 gap-6 p-6 bg-slate-50 rounded border border-slate-100">
                                        <FieldRow label="交易平台" value={details.tradingPreference.openingInfo.platform} />
                                        <FieldRow label="账户类型" value={details.tradingPreference.openingInfo.accountType} />
                                        <FieldRow label="账户货币" value={details.tradingPreference.openingInfo.currency} />
                                        <FieldRow label="杠杆比例" value={details.tradingPreference.openingInfo.leverage} />
                                        <FieldRow label="服务器" value={details.tradingPreference.openingInfo.server} />
                                        <FieldRow label="账户属性" value={details.tradingPreference.openingInfo.accountAttribute} />
                                    </div>

                                    <div className="flex items-center gap-2 mt-8 mb-4">
                                        <CreditCard size={18} className="text-blue-600" />
                                        <h3 className="font-bold text-slate-800 text-sm">已有账号信息</h3>
                                    </div>
                                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                                                <tr>
                                                    <th className="px-6 py-3">账号</th>
                                                    <th className="px-6 py-3">平台</th>
                                                    <th className="px-6 py-3">服务器</th>
                                                    <th className="px-6 py-3">账户属性</th>
                                                    <th className="px-6 py-3">杠杆</th>
                                                    <th className="px-6 py-3">余额</th>
                                                    <th className="px-6 py-3">状态</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {details.tradingPreference.existingAccounts.map((acc: any) => (
                                                    <tr key={acc.id} className="hover:bg-slate-50">
                                                        <td className="px-6 py-4 font-bold text-slate-800">{acc.account}</td>
                                                        <td className="px-6 py-4 text-slate-600">{acc.platform}</td>
                                                        <td className="px-6 py-4 text-slate-600 text-xs">{acc.server}</td>
                                                        <td className="px-6 py-4 text-slate-600">{acc.accountAttribute}</td>
                                                        <td className="px-6 py-4 text-slate-600">{acc.leverage}</td>
                                                        <td className="px-6 py-4 font-medium text-slate-800">{acc.balance} {acc.currency}</td>
                                                        <td className="px-6 py-4">
                                                             <span className={`px-2 py-0.5 rounded text-xs border ${acc.status === '正常' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-slate-100 text-slate-400 border-slate-200'}`}>
                                                                {acc.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                             )}

                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN - User Profile Sidebar */}
                <div className="w-[320px] shrink-0">
                    <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm sticky top-20">
                        
                        {/* Header: Title */}
                        <div className="flex justify-between items-start mb-4">
                             <h3 className="text-base font-bold text-slate-900">个人信息</h3>
                             {/* No edit button here */}
                        </div>

                        {/* Avatar, Name, ID, Status */}
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xl shrink-0">
                                {data.user.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-slate-900 text-lg leading-tight mb-1">{data.user.name}</div>
                                <div className="text-xs text-slate-400 mb-2">账户ID: {data.user.id} <span className="text-slate-300">(不可修改)</span></div>
                                <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded border border-green-200 font-medium">
                                    已认证
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100 my-4"></div>

                        {/* System Info */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <h4 className="font-bold text-slate-800 text-sm">系统信息</h4>
                                <span className="text-xs text-slate-400">(不可修改)</span>
                            </div>
                            <div className="space-y-2 text-sm text-slate-600">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">注册时间 ：</span>
                                    <span className="font-medium text-slate-800">{data.user.registrationDate} 10:30:00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">最近登录 ：</span>
                                    <span className="font-medium text-slate-800">2024-11-28 14:30:00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">操作IP ：</span>
                                    <span className="font-medium text-slate-800">{data.user.lastIp} (中国 北京)</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100 my-4"></div>

                        {/* Basic Details */}
                        <div className="mb-6">
                            <h4 className="font-bold text-slate-800 text-sm mb-3">基础详情</h4>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">手机号 ：</span>
                                    <span className="text-slate-800 font-medium">{data.user.phone}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">邮箱 ：</span>
                                    <span className="text-slate-800 font-medium truncate max-w-[150px]" title={data.user.email}>{data.user.email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">国家/地区 ：</span>
                                    <span className="text-slate-800 font-medium">{data.user.country}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">CRM账户类型 ：</span>
                                    <span className="text-slate-800 font-medium">{data.user.role === 'IB代理' ? '代理' : '用户'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">偏好语言 ：</span>
                                    <span className="text-slate-800 font-medium">中文</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">所属代理 ：</span>
                                    <span className="text-slate-800 font-medium">300139</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">归属销售 ：</span>
                                    <span className="text-slate-800 font-medium">-</span>
                                </div>
                                <div className="flex justify-between items-center cursor-pointer group">
                                    <span className="text-slate-500">交易账号数量 ：</span>
                                    <div className="flex items-center gap-1 text-slate-800 font-medium group-hover:text-blue-600">
                                        1 <ChevronDown size={14} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100 my-4"></div>

                        {/* Tags */}
                        <div>
                            <h4 className="font-bold text-slate-800 text-sm mb-3">标签</h4>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded font-medium">活跃</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* CONFIRM APPROVE MODAL */}
            {confirmApproveModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-lg shadow-xl w-[400px] p-6">
                         <h3 className="font-bold text-lg mb-4 text-slate-800">确认审核通过?</h3>
                         <p className="text-sm text-slate-600 mb-6">
                             提交后将批准该用户的开户申请。
                         </p>
                         <div className="flex justify-end gap-3">
                            <button 
                                onClick={() => setConfirmApproveModalOpen(false)}
                                className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 text-sm font-medium"
                            >
                                取消
                            </button>
                            <button 
                                onClick={confirmApprove}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
                            >
                                确认通过
                            </button>
                         </div>
                    </div>
                </div>
            )}

            {/* REJECT MODAL */}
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
                                onClick={confirmReject}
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
