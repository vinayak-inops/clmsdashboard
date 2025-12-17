import React from 'react';
import { Award, TrendingUp, Shield, Users, AlertCircle, DollarSign } from 'lucide-react';

const vendorScores = [
  {
    vendor: 'ManpowerPro Solutions',
    overall: 88,
    attendance: 92,
    sla: 85,
    stability: 87,
    safety: 90,
    penalties: 2,
  },
  {
    vendor: 'TechStaff India',
    overall: 92,
    attendance: 94,
    sla: 91,
    stability: 90,
    safety: 93,
    penalties: 0,
  },
  {
    vendor: 'Global Workforce Ltd',
    overall: 79,
    attendance: 82,
    sla: 78,
    stability: 75,
    safety: 81,
    penalties: 4,
  },
  {
    vendor: 'Elite Contractors',
    overall: 85,
    attendance: 88,
    sla: 84,
    stability: 83,
    safety: 86,
    penalties: 1,
  },
  {
    vendor: 'Prime Staffing',
    overall: 81,
    attendance: 84,
    sla: 79,
    stability: 80,
    safety: 82,
    penalties: 3,
  },
];

const attendanceReliability = [
  { vendor: 'ManpowerPro Solutions', rate: 92, trend: 'up' },
  { vendor: 'TechStaff India', rate: 94, trend: 'up' },
  { vendor: 'Global Workforce Ltd', rate: 82, trend: 'down' },
  { vendor: 'Elite Contractors', rate: 88, trend: 'stable' },
  { vendor: 'Prime Staffing', rate: 84, trend: 'up' },
];

const slaCompliance = [
  { metric: 'Timely Deployment', value: 87 },
  { metric: 'Document Compliance', value: 91 },
  { metric: 'Training Completion', value: 85 },
  { metric: 'Safety Standards', value: 89 },
  { metric: 'Quality Standards', value: 88 },
];

const workforceStability = [
  { vendor: 'ManpowerPro Solutions', attrition: 12, rotation: 8, score: 87 },
  { vendor: 'TechStaff India', attrition: 9, rotation: 6, score: 90 },
  { vendor: 'Global Workforce Ltd', attrition: 18, rotation: 14, score: 75 },
  { vendor: 'Elite Contractors', attrition: 13, rotation: 9, score: 83 },
  { vendor: 'Prime Staffing', attrition: 15, rotation: 11, score: 80 },
];

export function VendorPerformance() {
  const maxScore = 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-orange-600 rounded-lg p-2.5">
          <Award className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Vendor / Contractor Performance Scorecard</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-slate-900">Overall Vendor Performance</h3>
          </div>
          <div className="space-y-4">
            {vendorScores.map((vendor) => (
              <div key={vendor.vendor}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex-1">
                    <span className="text-sm font-medium text-slate-700">{vendor.vendor}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500">
                        Penalties: {vendor.penalties}
                      </span>
                      {vendor.penalties > 3 && (
                        <AlertCircle className="w-3 h-3 text-red-500" />
                      )}
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">{vendor.overall}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      vendor.overall >= 90
                        ? 'bg-emerald-500'
                        : vendor.overall >= 80
                        ? 'bg-blue-500'
                        : vendor.overall >= 70
                        ? 'bg-orange-400'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${vendor.overall}%` }}
                  />
                </div>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Attend</p>
                    <p className="text-xs font-bold text-slate-900">{vendor.attendance}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">SLA</p>
                    <p className="text-xs font-bold text-slate-900">{vendor.sla}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Stable</p>
                    <p className="text-xs font-bold text-slate-900">{vendor.stability}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Safety</p>
                    <p className="text-xs font-bold text-slate-900">{vendor.safety}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Penalty</p>
                    <p className="text-xs font-bold text-red-600">{vendor.penalties}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Attendance Reliability</h3>
            </div>
            <div className="space-y-3">
              {attendanceReliability.map((item) => (
                <div key={item.vendor} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{item.vendor}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{item.rate}%</span>
                        {item.trend === 'up' && (
                          <TrendingUp className="w-4 h-4 text-emerald-600" />
                        )}
                        {item.trend === 'down' && (
                          <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                        )}
                        {item.trend === 'stable' && (
                          <div className="w-4 h-0.5 bg-slate-400"></div>
                        )}
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-500"
                        style={{ width: `${item.rate}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-semibold text-slate-900">SLA Compliance</h3>
            </div>
            <div className="space-y-3">
              {slaCompliance.map((item) => (
                <div key={item.metric}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-700">{item.metric}</span>
                    <span className="text-sm font-bold text-slate-900">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        item.value >= 90
                          ? 'bg-emerald-500'
                          : item.value >= 80
                          ? 'bg-blue-500'
                          : 'bg-orange-400'
                      }`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-slate-900">Workforce Stability Analysis</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {workforceStability.map((item) => (
            <div
              key={item.vendor}
              className="p-4 rounded-lg bg-gradient-to-br from-slate-50 to-white border border-gray-100"
            >
              <p className="text-sm font-semibold text-slate-900 mb-3">{item.vendor}</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-slate-500">Attrition Rate</p>
                  <p className="text-xl font-bold text-red-600">{item.attrition}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Rotation Rate</p>
                  <p className="text-xl font-bold text-orange-600">{item.rotation}%</p>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-slate-500">Stability Score</p>
                  <p className="text-2xl font-bold text-emerald-600">{item.score}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
