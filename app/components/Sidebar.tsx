import { LayoutDashboard, User, Menu, X, UserCog } from 'lucide-react';
import { useState } from 'react';
import React from 'react';

interface SidebarProps {
  activeView: 'chro' | 'employee' | 'manager';
  onViewChange: (view: 'chro' | 'employee' | 'manager') => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    {
      id: 'chro' as const,
      label: 'CHRO Dashboard',
      icon: LayoutDashboard,
      description: 'Executive workforce overview',
    },
    {
      id: 'manager' as const,
      label: 'Manager Dashboard',
      icon: UserCog,
      description: 'Operational management',
    },
    {
      id: 'employee' as const,
      label: 'Personal Dashboard',
      icon: User,
      description: 'Employee self-service',
    },
  ];

  return (
    <div
      className={`flex-shrink-0 h-screen bg-slate-900 text-white transition-all duration-300 sticky top-0 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div className="p-6 border-b border-slate-700 flex items-center justify-between">
        {!isCollapsed && (
          <div>
            <h1 className="text-xl font-bold">Workforce Portal</h1>
            <p className="text-xs text-slate-400 mt-1">Enterprise HRMS</p>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isCollapsed ? (
            <Menu className="w-5 h-5" />
          ) : (
            <X className="w-5 h-5" />
          )}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <div className={`${isActive ? 'scale-110' : ''} transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs opacity-75">{item.description}</p>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {!isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              AK
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-slate-400">CHRO Access</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
