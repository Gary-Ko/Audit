import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    History,
    ChevronDown,
    ChevronUp,
    FileText,
    Eye,
} from 'lucide-react';
import { MOCK_ACCOUNT_AUDITS, MOCK_KYC_DETAILS } from '../constants';
import { AuditStatus } from '../types';

export const AccountAuditDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [historyOpen, setHistoryOpen] = useState(false);
    const [expandedHistoryId, setExpandedHistoryId] = useState<number | null>(null);
    const [globalAuditAction, setGlobalAuditAction] = useState<'approve' | 'return' | 'reject'>('approve');
    const [globalAuditRemark, setGlobalAuditRemark] = useState('');
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const data = MOCK_ACCOUNT_AUDITS.find(r => r.id === id);
    const details = MOCK_KYC_DETAILS;

    if (!data) return <div className="p-10">Request not found</div>;

    const handleGlobalSubmit = () => {
        let actionText = '通过';
        if (globalAuditAction === 'return') actionText = '退回';
        if (globalAuditAction === 'reject') actionText = '拒绝';

        alert(`Audit Submitted: ${actionText}\nRemark: ${globalAuditRemark}`);
        navigate('/account-audit');
    };

    const toggleHistoryItem = (itemId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedHistoryId(prev => prev === itemId ? null : itemId);
    };

    return (
        <div className="p-6 max-w-[1600px] mx-auto min-h-screen">
             {/* Navigation */}
            <div className="mb-6 flex items-center justify-between">
                 <button 
                    onClick={() => navigate('/account-audit')}
                    className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft size={16} />
                    返回KYC审核列表
                </button>
            </div>

            <div className="flex gap-6 items-start">
                {/* LEFT COLUMN */}
                <div className="flex-1 min-w-0 flex flex-col gap-6">
                    
                    {/* Action Panel */}
                    {data.status === AuditStatus.PENDING && (
                        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm sticky top-20 z-10">
                             <div className="font-bold text-slate-800 text-sm mb-4">审核操作</div>
                            <div className="h-px bg-slate-100 mb-6"></div>
                            
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-10">
                                    <div className="font-bold text-slate-700 text-sm">审核状态</div>
                                    <div className="flex items-center gap-6">
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'approve' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                                {globalAuditAction === 'approve' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <input type="radio" className="hidden" checked={globalAuditAction === 'approve'} onChange={() => setGlobalAuditAction('approve')} />
                                            <span className="text-sm text-slate-700">通过</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                             <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'return' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                                {globalAuditAction === 'return' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <input type="radio" className="hidden" checked={globalAuditAction === 'return'} onChange={() => setGlobalAuditAction('return')} />
                                            <span className="text-sm text-slate-700">退回</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                             <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${globalAuditAction === 'reject' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                                {globalAuditAction === 'reject' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <input type="radio" className="hidden" checked={globalAuditAction === 'reject'} onChange={() => setGlobalAuditAction('reject')} />
                                            <span className="text-sm text-slate-700">拒绝</span>
                                        </label>
                                    </div>
                                </div>
                                <button onClick={handleGlobalSubmit} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-1.5 rounded text-sm font-medium transition-colors shadow-sm">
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

                    {/* Auto Audit Info */}
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                            <FileText size={18} className="text-blue-600" />
                            <span className="font-bold text-slate-800 text-sm">自动审核材料</span>
                        </div>
                        <div className="p-6 grid grid-cols-2 gap-6">
                            {details.autoAudit.documents.map((doc) => (
                                <div key={doc.id} className="border border-slate-200 rounded-lg p-4">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="font-bold text-slate-700 text-sm">{doc.type}</div>
                                        <div className="flex gap-2">
                                            {doc.ocrStatus && (
                                                 <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded border border-green-100">OCR: {doc.ocrStatus}</span>
                                            )}
                                            {doc.faceMatch && (
                                                 <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100">人脸: {doc.faceMatch}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="relative aspect-video bg-slate-100 rounded overflow-hidden group cursor-pointer" onClick={() => setPreviewImage(doc.url)}>
                                        <img src={doc.url} alt={doc.type} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Eye className="text-white" size={24} />
                                        </div>
                                    </div>
                                    <div className="mt-3 text-xs text-slate-500 flex justify-between">
                                        <span>{doc.name}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Supplementary Info */}
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                            <FileText size={18} className="text-purple-600" />
                            <span className="font-bold text-slate-800 text-sm">补充材料</span>
                        </div>
                        <div className="p-6 grid grid-cols-2 gap-6">
                            {details.supplementary.documents.map((doc) => (
                                <div key={doc.id} className="border border-slate-200 rounded-lg p-4">
                                    <div className="font-bold text-slate-700 text-sm mb-3">{doc.type}</div>
                                    <div className="relative aspect-video bg-slate-100 rounded overflow-hidden group cursor-pointer" onClick={() => setPreviewImage(doc.url)}>
                                        <img src={doc.url} alt={doc.type} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Eye className="text-white" size={24} />
                                        </div>
                                    </div>
                                    <div className="mt-3 text-xs text-slate-500">{doc.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                     {/* History */}
                    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                         <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                            <History size={16} className="text-blue-600" />
                            <span className="font-bold text-slate-800 text-sm">历史提交记录</span>
                        </div>
                         <div className="divide-y divide-slate-100">
                            {details.history.map(h => (
                                <div key={h.id}>
                                    <div 
                                        className="flex items-center justify-between px-6 py-3 cursor-pointer hover:bg-slate-50 transition-colors"
                                        onClick={(e) => toggleHistoryItem(h.id, e)}
                                    >
                                        <div className="flex items-center gap-6 text-sm">
                                            <span className="text-slate-600 w-40">{h.time}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded border w-fit text-red-600 bg-red-50 border-red-100`}>
                                                {h.result}
                                            </span>
                                            <span className="text-slate-500">备注: {h.remark}</span>
                                        </div>
                                        {expandedHistoryId === h.id ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
                                    </div>
                                    {expandedHistoryId === h.id && (
                                        <div className="bg-slate-50 p-4 border-t border-slate-100 px-6 flex gap-4 overflow-x-auto">
                                            {h.documents?.map((doc, idx) => (
                                                <div key={idx} className="w-32 shrink-0">
                                                    <div className="aspect-square bg-slate-200 rounded mb-1 overflow-hidden">
                                                        <img src={doc.url} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="text-[10px] text-slate-500 truncate">{doc.type}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN - User Profile Sidebar */}
                <div className="w-[320px] shrink-0">
                    <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm sticky top-20">
                        
                        <div className="flex justify-between items-start mb-4">
                             <h3 className="text-base font-bold text-slate-900">个人信息</h3>
                        </div>

                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xl shrink-0">
                                {data.user.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-slate-900 text-lg leading-tight mb-1">{data.user.name}</div>
                                <div className="text-xs text-slate-400 mb-2">账户ID: {data.user.id}</div>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100 my-4"></div>

                        <div className="mb-6">
                             <div className="flex items-center gap-2 mb-3">
                                <h4 className="font-bold text-slate-800 text-sm">系统信息</h4>
                            </div>
                            <div className="space-y-2 text-sm text-slate-600">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">注册时间 ：</span>
                                    <span className="font-medium text-slate-800">{data.user.registrationDate}</span>
                                </div>
                                 <div className="flex justify-between">
                                    <span className="text-slate-500">操作IP ：</span>
                                    <span className="font-medium text-slate-800">{data.user.lastIp}</span>
                                </div>
                            </div>
                        </div>
                         <div className="h-px bg-slate-100 my-4"></div>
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
                            </div>
                         </div>
                    </div>
                </div>
            </div>
             {/* Preview Image Modal */}
            {previewImage && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-10"
                    onClick={() => setPreviewImage(null)}
                >
                    <img src={previewImage} alt="Preview" className="max-w-full max-h-full object-contain" />
                    <button className="absolute top-5 right-5 text-white/70 hover:text-white">
                        <XCircle size={40} />
                    </button>
                </div>
            )}
        </div>
    );
};