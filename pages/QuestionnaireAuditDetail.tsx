
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    History,
    ChevronDown,
    ChevronUp,
    HelpCircle,
    FileText,
    AlertCircle
} from 'lucide-react';
import { MOCK_QUESTIONNAIRE_AUDITS, MOCK_QUESTIONNAIRE_FULL_DETAILS } from '../constants';
import { AuditStatus } from '../types';

export const QuestionnaireAuditDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // State
    const [historyOpen, setHistoryOpen] = useState(false);
    const [expandedHistoryId, setExpandedHistoryId] = useState<number | null>(null);
    
    // Global Audit State
    const [globalAuditAction, setGlobalAuditAction] = useState<'approve' | 'return' | 'reject'>('approve');
    const [globalAuditRemark, setGlobalAuditRemark] = useState('');

    const data = MOCK_QUESTIONNAIRE_AUDITS.find(r => r.id === id);
    const details = MOCK_QUESTIONNAIRE_FULL_DETAILS;

    if (!data) return <div className="p-10">Request not found</div>;

    const handleGlobalSubmit = () => {
        let actionText = '通过';
        if (globalAuditAction === 'return') actionText = '退回';
        if (globalAuditAction === 'reject') actionText = '拒绝';

        alert(`Audit Submitted: ${actionText}\nRemark: ${globalAuditRemark}`);
        navigate('/questionnaire-audit');
    };

    const toggleHistoryItem = (itemId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedHistoryId(prev => prev === itemId ? null : itemId);
    };

    // Helper to render Audit History Table
    const renderAuditTable = () => (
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
                {details.history.length > 0 ? (
                    details.history.map(record => (
                        <tr key={record.id}>
                            <td className="px-4 py-2 text-slate-600 text-xs">{record.time}</td>
                            <td className="px-4 py-2 text-slate-600">{record.type}</td>
                            <td className="px-4 py-2 text-slate-800">{record.auditor}</td>
                            <td className="px-4 py-2">
                                <span className={`text-xs px-2 py-0.5 rounded border ${
                                    record.result === 'Passed' ? 'bg-green-50 text-green-600 border-green-200' : 
                                    record.result === 'Rejected' || record.result === 'High Risk' ? 'bg-red-50 text-red-600 border-red-200' :
                                    'bg-orange-50 text-orange-600 border-orange-200'
                                }`}>
                                    {record.result}
                                </span>
                            </td>
                            <td className="px-4 py-2 text-slate-500 text-xs">{record.remark}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={5} className="px-4 py-6 text-center text-slate-400 text-xs">
                            暂无审核记录
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );

    return (
        <div className="p-6 max-w-[1600px] mx-auto min-h-screen">
            {/* Top Navigation */}
            <div className="mb-6 flex items-center justify-between">
                 <button 
                    onClick={() => navigate('/questionnaire-audit')}
                    className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft size={16} />
                    返回问卷审核列表
                </button>
            </div>

            <div className="flex gap-6 items-start">
                
                {/* LEFT COLUMN - Main Content */}
                <div className="flex-1 min-w-0 flex flex-col gap-6">

                     {/* GLOBAL AUDIT MODULE - Display only when Pending */}
                     {data.status === AuditStatus.PENDING && (
                        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm sticky top-20 z-10">
                            <div className="font-bold text-slate-800 text-sm mb-4">审核操作</div>
                            <div className="h-px bg-slate-100 mb-6"></div>
                            
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-10">
                                    <div className="flex items-center gap-2 relative group">
                                        <span className="font-bold text-slate-700 text-sm cursor-help">审核状态</span>
                                        <HelpCircle size={14} className="text-slate-400 cursor-help" />
                                        
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full left-0 mb-2 w-72 p-3 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                            <div className="space-y-1">
                                                <p><span className="font-bold text-blue-300">通过：</span>问卷通过，允许开户/交易</p>
                                                <p><span className="font-bold text-orange-300">退回：</span>需要用户重新填写问卷</p>
                                                <p><span className="font-bold text-red-300">拒绝：</span>不符合风险准入要求</p>
                                            </div>
                                            <div className="absolute top-full left-6 -ml-1 border-4 border-transparent border-t-slate-800"></div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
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
                                            <span className="text-sm text-slate-700">通过</span>
                                        </label>

                                        <label className="flex items-center gap-2 cursor-pointer group">
                                             <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'return' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                                {globalAuditAction === 'return' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <input 
                                                type="radio" 
                                                className="hidden" 
                                                checked={globalAuditAction === 'return'} 
                                                onChange={() => setGlobalAuditAction('return')} 
                                            />
                                            <span className="text-sm text-slate-700">退回</span>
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
                                            <span className="text-sm text-slate-700">拒绝</span>
                                        </label>
                                    </div>
                                </div>
                                
                                <button 
                                    onClick={handleGlobalSubmit}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-1.5 rounded text-sm font-medium transition-colors shadow-sm"
                                >
                                    提交
                                </button>
                            </div>

                            <div className="space-y-2">
                                <div className="font-bold text-slate-700 text-sm">备注</div>
                                <textarea 
                                    className="w-full h-24 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:border-blue-500 resize-none bg-white placeholder:text-slate-300"
                                    placeholder="请填写审核备注..."
                                    value={globalAuditRemark}
                                    onChange={(e) => setGlobalAuditRemark(e.target.value)}
                                ></textarea>
                            </div>
                        </div>
                     )}

                    {/* Module 1: Questionnaire Content */}
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <FileText size={18} className="text-blue-600" />
                                <span className="font-bold text-slate-800 text-sm">问卷内容详情</span>
                            </div>
                            <div className="flex items-center gap-4 text-xs">
                                <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                                    <span className="text-slate-500">总分:</span>
                                    <span className="font-bold text-slate-800">{details.totalScore}</span>
                                </div>
                                <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                                    <span className="text-slate-500">及格分:</span>
                                    <span className="font-bold text-slate-800">{details.passingScore}</span>
                                </div>
                                <div className={`flex items-center gap-1 px-2 py-1 rounded border ${details.result === '未通过' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                                    <span className="font-bold">{details.result}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {details.modules.map((mod) => (
                                <div key={mod.id} className="border border-slate-100 rounded-lg overflow-hidden">
                                    <div className="bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 border-b border-slate-100">
                                        {mod.title}
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        {mod.questions.map((q) => (
                                            <div key={q.id} className="p-4 flex justify-between items-start gap-4">
                                                <div className="flex-1">
                                                    <div className="text-sm text-slate-800 mb-1">{q.text}</div>
                                                    <div className="text-xs text-slate-500">回答: <span className="text-slate-700 font-medium">{q.answer}</span></div>
                                                </div>
                                                <div className="shrink-0 text-xs font-mono font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">
                                                    {q.score} 分
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Module 2: Audit Records & History */}
                    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                                <History size={16} className="text-blue-600" />
                                <span className="font-bold text-slate-800 text-sm">审核记录及历史提交记录</span>
                            </div>
                            
                            {/* Audit Log Table */}
                            <div className="p-0 border-b border-slate-100">
                                {renderAuditTable()}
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
                                {details.submissionHistory.map(h => (
                                    <div key={h.id} className="border-b border-slate-100 last:border-0">
                                            <div 
                                            className="flex items-center justify-between px-6 py-3 cursor-pointer hover:bg-slate-50 transition-colors"
                                            onClick={(e) => toggleHistoryItem(h.id, e)}
                                        >
                                            <div className="flex items-center gap-6 text-sm">
                                                <span className="text-slate-600 w-40">{h.submitTime}</span>
                                                <span className="text-slate-800 font-medium">得分: {h.score}</span>
                                                <span className={`text-xs px-2 py-0.5 rounded border w-fit ${h.result === '未通过' ? 'text-red-600 bg-red-50 border-red-100' : 'text-green-600 bg-green-50 border-green-100'}`}>
                                                    {h.result}
                                                </span>
                                            </div>
                                            {expandedHistoryId === h.id ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
                                        </div>
                                            {expandedHistoryId === h.id && (
                                            <div className="bg-slate-50 p-4 border-t border-slate-100 px-6">
                                                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                                                        <AlertCircle size={14} />
                                                        <span>历史详情查看功能暂未实装，此处仅演示历史记录列表结构。</span>
                                                    </div>
                                            </div>
                                            )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT COLUMN - User Profile Sidebar */}
                <div className="w-[320px] shrink-0">
                    <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm sticky top-20">
                        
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
        </div>
    );
};
