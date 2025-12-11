


import React from 'react';
import { Menu, Search, Settings, Moon, Bell, User as UserIcon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export const Header = () => {
  const location = useLocation();
  
  // Breadcrumb logic
  const getBreadcrumbs = () => {
    if (location.pathname.startsWith('/detail')) {
      return (
        <>
          <span className="text-slate-400">审核任务</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-400">绑定审核</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-800 font-medium">详情</span>
        </>
      );
    }

    if (location.pathname.startsWith('/account-audit')) {
        // Check if it is the detail page
        if (location.pathname !== '/account-audit') {
            return (
                <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">KYC审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
                </>
            );
        }

      return (
        <>
          <span className="text-slate-400">Singularity Storm</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-400">审核任务</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-800 font-medium">KYC审核</span>
        </>
      );
    }

    if (location.pathname.startsWith('/opening-audit')) {
        if (location.pathname !== '/opening-audit') {
            return (
                <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">开户审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
                </>
            );
        }
      return (
        <>
          <span className="text-slate-400">Singularity Storm</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-400">审核任务</span>
          <span className="text-slate-300 mx-2">/</span>
          <span className="text-slate-800 font-medium">开户审核</span>
        </>
      );
    }

    if (location.pathname.startsWith('/questionnaire-audit')) {
        if (location.pathname !== '/questionnaire-audit') {
             return (
                <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">问卷审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
                </>
            );
        }
        return (
          <>
            <span className="text-slate-400">Singularity Storm</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-400">审核任务</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-800 font-medium">问卷审核</span>
          </>
        );
    }

    if (location.pathname.startsWith('/leverage-audit')) {
        if (location.pathname !== '/leverage-audit') {
             return (
              <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">杠杆审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
              </>
            );
        }
        return (
          <>
            <span className="text-slate-400">Singularity Storm</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-400">审核任务</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-800 font-medium">杠杆审核</span>
          </>
        );
    }

    if (location.pathname.startsWith('/agent-audit')) {
        if (location.pathname !== '/agent-audit') {
             return (
              <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">代理审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
              </>
            );
        }
        return (
          <>
            <span className="text-slate-400">Singularity Storm</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-400">审核任务</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-800 font-medium">代理审核</span>
          </>
        );
    }

    if (location.pathname.startsWith('/payment-audit')) {
        if (location.pathname !== '/payment-audit') {
             return (
              <>
                <span className="text-slate-400">Singularity Storm</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">审核任务</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-400">支付信息审核</span>
                <span className="text-slate-300 mx-2">/</span>
                <span className="text-slate-800 font-medium">详情</span>
              </>
            );
        }
        return (
          <>
            <span className="text-slate-400">Singularity Storm</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-400">审核任务</span>
            <span className="text-slate-300 mx-2">/</span>
            <span className="text-slate-800 font-medium">支付信息审核</span>
          </>
        );
    }

    return (
      <>
        <span className="text-slate-400">Singularity Storm</span>
        <span className="text-slate-300 mx-2">/</span>
        <span className="text-slate-400">审核任务</span>
        <span className="text-slate-300 mx-2">/</span>
        <span className="text-slate-800 font-medium">绑定审核</span>
      </>
    );
  };

  return (
    <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-10">
      <div className="flex items-center gap-4">
        <Menu className="text-slate-400 cursor-pointer hover:text-slate-600" size={20} />
        <div className="text-sm flex items-center">
          {getBreadcrumbs()}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="搜索 K" 
            className="pl-9 pr-4 py-1.5 rounded border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-3">
            <button className="text-slate-400 hover:text-slate-600">
                <Moon size={18} />
            </button>
            <button className="text-slate-400 hover:text-slate-600 relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">9</span>
            </button>
            <button className="text-slate-400 hover:text-slate-600">
                <Settings size={18} />
            </button>
            <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center text-green-700 font-medium text-xs cursor-pointer">
                U
            </div>
        </div>
      </div>
    </div>
  );
};