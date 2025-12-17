'use client';
import { useState } from 'react';
import {
  Users,
  UserCheck,
  ClipboardCheck,
  Shield,
  TrendingDown,
  AlertTriangle,
  UserPlus,
  Star,
  TrendingUp,
  IndianRupee
} from 'lucide-react';
import { MetricTile } from './components/MetricTile';
import { WorkforceComposition } from './components/WorkforceComposition';
import { AttendanceDeployment } from './components/AttendanceDeployment';
import { ComplianceGovernance } from './components/ComplianceGovernance';
import { VendorPerformance } from './components/VendorPerformance';
import { SafetyWelfare } from './components/SafetyWelfare';
import { ProductivityEfficiency } from './components/ProductivityEfficiency';
import { CostBudget } from './components/CostBudget';
import { RiskAlerts } from './components/RiskAlerts';
import { PredictiveInsights } from './components/PredictiveInsights';
import { QuickActions } from './components/QuickActions';
import { FilterPanel, FilterState } from './components/FilterPanel';
import { DrillDownModal, DrillDownData, DrillDownLevel } from './components/DrillDownModal';
import { Sidebar } from './components/Sidebar';
import { EmployeeDashboard } from './components/EmployeeDashboard';
import { ManagerDashboard } from './components/ManagerDashboard';
import React from 'react';

export function DashboardPage() {
  const [activeView, setActiveView] = useState<'chro' | 'employee' | 'manager'>('chro');
  const [activeTab, setActiveTab] = useState('workforce');
  const [filters, setFilters] = useState<FilterState>({
    contractor: 'All Contractors',
    department: 'All Departments',
    site: 'All Sites',
    dateRange: { start: '', end: '' },
  });

  const [drillDownData, setDrillDownData] = useState<DrillDownData | null>(null);
  const [isDrillDownOpen, setIsDrillDownOpen] = useState(false);

  const mockData = {
    totalWorkforce: 2847,
    onrollCount: 2145,
    offrollCount: 702,
    contractWorkforce: 702,
    attendancePercentage: 94.77,
    presentCount: 2698,
    totalCount: 2847,
    complianceScore: 92.5,
    monthlyAttrition: 8.4,
    quarterlyAttrition: 11.2,
    safetyIncidents: 4,
    newJoinees: 24,
    exits: 12,
    vendorAvgScore: 87.6,
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleDrillDown = (level: DrillDownLevel, title: string, data?: any) => {
    setDrillDownData({ level, title, data });
    setIsDrillDownOpen(true);
  };

  const handleDrillDeeper = (nextLevel: DrillDownLevel, data: any) => {
    let title = '';
    switch (nextLevel) {
      case 'department':
        title = `Department: ${data.name}`;
        break;
      case 'contractor':
        title = `Contractor: ${data.name}`;
        break;
      case 'employee':
        title = `Employee: ${data.name}`;
        break;
      default:
        title = 'Organization Overview';
    }
    setDrillDownData({ level: nextLevel, title, data });
  };

  const hasActiveFilters =
    filters.contractor !== 'All Contractors' ||
    filters.department !== 'All Departments' ||
    filters.site !== 'All Sites' ||
    filters.dateRange.start ||
    filters.dateRange.end;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <div className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        {activeView === 'chro' ? (
          <>
            <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                CHRO Dashboard
              </h1>
              <p className="text-slate-600">
                Leadership overview of workforce metrics and compliance
              </p>
              {hasActiveFilters && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">
                    Filtered View Active
                  </span>
                  {filters.contractor !== 'All Contractors' && (
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                      {filters.contractor}
                    </span>
                  )}
                  {filters.department !== 'All Departments' && (
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                      {filters.department}
                    </span>
                  )}
                  {filters.site !== 'All Sites' && (
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                      {filters.site}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <FilterPanel onFilterChange={handleFilterChange} currentFilters={filters} />
              <button
                onClick={() => handleDrillDown('org', 'Organization Overview')}
                className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm"
              >
                Drill Down View
              </button>
              <div className="text-right">
                <p className="text-sm text-slate-500">Last updated</p>
                <p className="text-sm font-medium text-slate-700">
                  {new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricTile
            title="Total Workforce"
            value={mockData.totalWorkforce.toLocaleString()}
            subtitle={`${mockData.onrollCount} On-roll + ${mockData.offrollCount} Off-roll`}
            icon={Users}
            color="blue"
          />

          <MetricTile
            title="Contract Workforce"
            value={mockData.contractWorkforce.toLocaleString()}
            subtitle="Active contractors"
            icon={UserCheck}
            color="teal"
          />

          <MetricTile
            title="Attendance Today"
            value={`${mockData.attendancePercentage}%`}
            subtitle={`${mockData.presentCount} / ${mockData.totalCount} present`}
            icon={ClipboardCheck}
            color="green"
          />

          <MetricTile
            title="Overall Compliance"
            value={`${mockData.complianceScore}%`}
            subtitle="Statutory & policy compliance"
            icon={Shield}
            color="blue"
          />

          <MetricTile
            title="Attrition Rate"
            value={`${mockData.monthlyAttrition}%`}
            subtitle={`Month: ${mockData.monthlyAttrition}% | Quarter: ${mockData.quarterlyAttrition}%`}
            icon={TrendingDown}
            color="orange"
          />

          <MetricTile
            title="Safety Incidents"
            value={mockData.safetyIncidents}
            subtitle="Month to date"
            icon={AlertTriangle}
            color="red"
          />

          <MetricTile
            title="New Joinees & Exits"
            value={`${mockData.newJoinees} / ${mockData.exits}`}
            subtitle="Joinees / Exits"
            icon={UserPlus}
            color="green"
          />

          <MetricTile
            title="Vendor Performance"
            value={`${mockData.vendorAvgScore}%`}
            subtitle="Average score (recent 10)"
            icon={Star}
            color="purple"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap gap-2 p-2">
              {[
                { id: 'workforce', label: 'Workforce Composition', icon: Users },
                { id: 'attendance', label: 'Attendance & Deployment', icon: ClipboardCheck },
                { id: 'compliance', label: 'Compliance Governance', icon: Shield },
                { id: 'vendor', label: 'Vendor Performance', icon: Star },
                { id: 'safety', label: 'Safety & Welfare', icon: AlertTriangle },
                { id: 'productivity', label: 'Productivity & Efficiency', icon: TrendingUp },
                { id: 'cost', label: 'Cost & Budget', icon: IndianRupee },
                { id: 'risk', label: 'Risk & Alerts', icon: AlertTriangle },
                { id: 'insights', label: 'Predictive Insights', icon: TrendingUp },
                { id: 'actions', label: 'Quick Actions', icon: ClipboardCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'workforce' && <WorkforceComposition />}
            {activeTab === 'attendance' && <AttendanceDeployment />}
            {activeTab === 'compliance' && <ComplianceGovernance />}
            {activeTab === 'vendor' && <VendorPerformance />}
            {activeTab === 'safety' && <SafetyWelfare />}
            {activeTab === 'productivity' && <ProductivityEfficiency />}
            {activeTab === 'cost' && <CostBudget />}
            {activeTab === 'risk' && <RiskAlerts />}
            {activeTab === 'insights' && <PredictiveInsights />}
            {activeTab === 'actions' && <QuickActions />}
          </div>
        </div>

        <DrillDownModal
          isOpen={isDrillDownOpen}
          onClose={() => setIsDrillDownOpen(false)}
          drillDownData={drillDownData}
          onDrillDeeper={handleDrillDeeper}
        />
          </>
        ) : activeView === 'manager' ? (
          <>
            <ManagerDashboard onDrillDown={(section, data) => handleDrillDown('org', section, data)} />
            <DrillDownModal
              isOpen={isDrillDownOpen}
              onClose={() => setIsDrillDownOpen(false)}
              drillDownData={drillDownData}
              onDrillDeeper={handleDrillDeeper}
            />
          </>
        ) : (
          <>
            <header className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">
                    Personal Dashboard
                  </h1>
                  <p className="text-slate-600">
                    Your attendance, leave, performance, and self-service portal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Last updated</p>
                  <p className="text-sm font-medium text-slate-700">
                    {new Date().toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </header>

            <EmployeeDashboard />
          </>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
