
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    X,
    History,
    User,
    FileCheck,
    Briefcase,
    Shield,
    UploadCloud,
    ZoomIn
} from 'lucide-react';
import { MOCK_AGENT_AUDITS } from '../constants';
import { AuditStatus } from '../types';

const FieldRow = ({ label, value }: { label: string, value: string | React.ReactNode }) => (
    <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="text-sm font-medium text-slate-800 break-words">{value}</span>
    </div>
);

// Mock data specific to the detail view content
const MOCK_DETAIL_CONTENT = {
    identity: {
        front: { url: 'https://via.placeholder.com/600x400?text=ID+Front', ocr: '一致' },
        back: { url: 'https://via.placeholder.com/600x400?text=ID+Back', ocr: '一致' }
    },
    business: {
        experience: '5年以上',
        projectedVolume: '1000 - 5000 Lots/Month',
        plan: 'Plan to recruit 50 active traders in the first quarter through social media marketing and offline seminars.',
        certificates: [
            { name: 'company_reg.pdf', url: 'https://via.placeholder.com/600x400?text=Company+Reg', label: '公司注册证明' },
            { name: 'performance.pdf', url: 'https://via.placeholder.com/600x400?text=Performance', label: '过往业绩证明' }
        ]
    },
    history: [
         { id: 1, time: '2024-11-29 10:00:00', type: '系统审核', auditor: 'System', result: 'Passed', remark: 'Basic info verified' },
         { id: 2, time: '2024-11-29 10:05:00', type: '人工审核', auditor: 'Alex.W', result: 'Pending', remark: 'Reviewing business plan' }
    ]
};

export const AgentAuditDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = MOCK_AGENT_AUDITS.find(r => r.id === id);
  
  const [auditAction, setAuditAction] = useState<'approve' | 'return' | 'reject'>('approve');
  const [remark, setRemark] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  if (!data) return <div className="p-10">Request not found</div>;

  const handleSubmit = () => {
    alert(`Audit Submitted: ${auditAction} \nRemark: ${remark}`);
    navigate('/agent-audit');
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
    <div className="p-6 max-w-[1600px] mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <button 
          onClick={() => navigate('/agent-audit')}
          className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={16} />
          返回代理审核列表
        </button>
      </div>

      <div className="flex gap-6 items-start">
        
        {/* Left Column (Main Info) */}
        <div className="flex-1 min-w-0 flex flex-col gap-6">
          
          {/* Action Area (Only show if Pending) */}
          {data.status === AuditStatus.PENDING ? (
            <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm sticky top-20 z-20">
                <div className="font-bold text-slate-800 text-sm mb-4">审核操作</div>
                <div className="h-px bg-slate-100 mb-6"></div>
                
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-10">
                        <div className="font-bold text-slate-700 text-sm">审核状态</div>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${auditAction === 'approve' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                    {auditAction === 'approve' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                </div>
                                <input type="radio" className="hidden" checked={auditAction === 'approve'} onChange={() => setAuditAction('approve')} />
                                <span className="text-sm text-slate-700">通过</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${auditAction === 'return' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                    {auditAction === 'return' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                </div>
                                <input type="radio" className="hidden" checked={auditAction === 'return'} onChange={() => setAuditAction('return')} />
                                <span className="text-sm text-slate-700">退回</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${auditAction === 'reject' ? 'border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                    {auditAction === 'reject' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                </div>
                                <input type="radio" className="hidden" checked={auditAction === 'reject'} onChange={() => setAuditAction('reject')} />
                                <span className="text-sm text-slate-700">拒绝</span>
                            </label>
                        </div>
                    </div>
                    <button 
                        onClick={handleSubmit}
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
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                    ></textarea>
                </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-slate-200 p-6 flex justify-between items-center">
                 <div className="text-sm text-slate-500">此申请已完成审核</div>
                 <div className={`flex items-center gap-2 px-4 py-2 rounded border text-sm font-bold ${getStatusColor(data.status)}`}>
                    {data.status === AuditStatus.APPROVED ? <CheckCircle size={18}/> : <XCircle size={18}/>}
                    <span>{getStatusLabel(data.status)}</span>
                </div>
            </div>
          )}

          {/* Module 1: Personal Info */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                 <User size={18} className="text-blue-600" />
                 <h3 className="font-bold text-slate-800 text-sm">个人信息</h3>
             </div>
             <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                <FieldRow label="姓名" value={data.user.name} />
                <FieldRow label="手机号" value={data.user.phone} />
                <FieldRow label="邮箱" value={data.user.email} />
                <FieldRow label="国家/地区" value={data.user.region + ' / ' + data.user.country} />
             </div>
          </div>

          {/* Module 2: Identity Info */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                 <Shield size={18} className="text-purple-600" />
                 <h3 className="font-bold text-slate-800 text-sm">身份证明信息</h3>
             </div>
             
             <div className="grid grid-cols-2 gap-6">
                {/* Front */}
                <div className="border border-slate-200 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                         <span className="text-xs font-bold text-slate-700">身份证/护照 (正面)</span>
                         <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded border border-green-100">OCR: {MOCK_DETAIL_CONTENT.identity.front.ocr}</span>
                    </div>
                    <div 
                        className="aspect-video bg-slate-100 rounded overflow-hidden relative group cursor-pointer"
                        onClick={() => setPreviewImage(MOCK_DETAIL_CONTENT.identity.front.url)}
                    >
                        <img src={MOCK_DETAIL_CONTENT.identity.front.url} className="w-full h-full object-cover" alt="ID Front" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ZoomIn className="text-white" size={24} />
                        </div>
                    </div>
                    <div className="mt-2 text-[10px] text-slate-400">id_front.jpg</div>
                </div>
                
                {/* Back */}
                 <div className="border border-slate-200 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                         <span className="text-xs font-bold text-slate-700">身份证/护照 (背面)</span>
                         <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded border border-green-100">OCR: {MOCK_DETAIL_CONTENT.identity.back.ocr}</span>
                    </div>
                    <div 
                        className="aspect-video bg-slate-100 rounded overflow-hidden relative group cursor-pointer"
                        onClick={() => setPreviewImage(MOCK_DETAIL_CONTENT.identity.back.url)}
                    >
                        <img src={MOCK_DETAIL_CONTENT.identity.back.url} className="w-full h-full object-cover" alt="ID Back" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ZoomIn className="text-white" size={24} />
                        </div>
                    </div>
                    <div className="mt-2 text-[10px] text-slate-400">id_back.jpg</div>
                </div>
             </div>
          </div>

          {/* Module 3: Business Capability */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                 <Briefcase size={18} className="text-orange-600" />
                 <h3 className="font-bold text-slate-800 text-sm">业务能力与资质信息</h3>
             </div>
             
             <div className="grid grid-cols-3 gap-6 mb-8">
                <FieldRow label="申请代理等级" value={<span className="font-bold text-blue-600">{data.applyLevel}</span>} />
                <FieldRow label="交易经验" value={MOCK_DETAIL_CONTENT.business.experience} />
                <FieldRow label="预计月交易量" value={MOCK_DETAIL_CONTENT.business.projectedVolume} />
             </div>

             <div className="mb-8">
                <div className="text-xs text-slate-500 mb-2">业务发展计划</div>
                <div className="p-4 bg-slate-50 rounded border border-slate-100 text-sm text-slate-700 leading-relaxed">
                    {MOCK_DETAIL_CONTENT.business.plan}
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                {MOCK_DETAIL_CONTENT.business.certificates.map((cert, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-lg p-3">
                        <div className="text-xs font-bold text-slate-700 mb-2">{cert.label}</div>
                        <div 
                            className="aspect-video bg-slate-100 rounded overflow-hidden relative group cursor-pointer"
                            onClick={() => setPreviewImage(cert.url)}
                        >
                            <img src={cert.url} className="w-full h-full object-cover" alt={cert.label} />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ZoomIn className="text-white" size={24} />
                            </div>
                        </div>
                        <div className="mt-2 text-[10px] text-slate-400">{cert.name}</div>
                    </div>
                ))}
             </div>
          </div>

          {/* Module 4: History */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                 <History size={16} className="text-blue-600" />
                 <span className="font-bold text-slate-800 text-sm">审核记录</span>
             </div>
             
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
                        {MOCK_DETAIL_CONTENT.history.map(record => (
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
        <div className="w-[320px] shrink-0">
            <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm sticky top-20">
                
                {/* Header: Avatar, Name, ID, Status */}
                <div className="flex items-start gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-xl shrink-0">
                        {data.user.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                        <div className="font-bold text-slate-900 text-lg leading-tight mb-1">{data.user.name}</div>
                        <div className="text-xs text-slate-500 mb-1">账户ID: {data.user.id} <span className="text-slate-300">(不可修改)</span></div>
                    </div>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                {/* System Info */}
                <div className="mb-6">
                    <h4 className="font-bold text-slate-800 text-sm mb-2">系统信息</h4>
                    <div className="text-xs text-slate-500 space-y-2">
                        <div className="flex justify-between">
                            <span>注册时间：</span>
                            <span className="text-slate-800">{data.user.registrationDate} 10:30:00</span>
                        </div>
                        <div className="flex justify-between">
                            <span>最近登录：</span>
                            <span className="text-slate-800">2024-11-28 14:30:00</span>
                        </div>
                         <div className="flex justify-between">
                            <span>操作IP：</span>
                            <span className="text-slate-800">{data.user.lastIp} (中国 北京)</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                {/* Info Details */}
                <div className="mb-6">
                    <h4 className="font-bold text-slate-800 text-sm mb-3">基础详情</h4>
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
                            <span className="text-slate-500">国家/地区：</span>
                            <span className="text-slate-800 font-medium">{data.user.country}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">CRM账户类型：</span>
                            <span className="text-slate-800 font-medium">{data.user.role}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">所属代理：</span>
                            <span className="text-slate-800 font-medium">300139</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">交易账号数量：</span>
                            <span className="text-slate-800 font-medium">{data.user.totalAccounts}</span>
                        </div>
                    </div>
                </div>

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
