import { Calendar, Users, AlertCircle, Clock } from 'lucide-react';
import React from 'react';

const attendanceHeatmap = [
  {
    site: 'Head Office',
    mon: 96,
    tue: 94,
    wed: 95,
    thu: 92,
    fri: 91,
    sat: 88,
  },
  {
    site: 'Plant 1 - Pune',
    mon: 94,
    tue: 93,
    wed: 95,
    thu: 94,
    fri: 92,
    sat: 90,
  },
  {
    site: 'Plant 2 - Chennai',
    mon: 91,
    tue: 89,
    wed: 90,
    thu: 88,
    fri: 87,
    sat: 85,
  },
  {
    site: 'Warehouse Delhi',
    mon: 95,
    tue: 96,
    wed: 94,
    thu: 95,
    fri: 93,
    sat: 91,
  },
  {
    site: 'RO Bangalore',
    mon: 97,
    tue: 96,
    wed: 98,
    thu: 95,
    fri: 94,
    sat: 92,
  },
];

const deploymentData = [
  { department: 'Production', planned: 1300, actual: 1281, variance: -19 },
  { department: 'Quality Assurance', planned: 170, actual: 162, variance: -8 },
  { department: 'Maintenance', planned: 200, actual: 210, variance: 10 },
  { department: 'Logistics', planned: 310, actual: 304, variance: -6 },
  { department: 'HR', planned: 50, actual: 50, variance: 0 },
  { department: 'Finance', planned: 65, actual: 60, variance: -5 },
  { department: 'IT', planned: 85, actual: 90, variance: 5 },
  { department: 'Sales & Marketing', planned: 250, actual: 247, variance: -3 },
];

const highAbsenteeismSites = [
  { site: 'Plant 2 - Chennai', avgAbsenteeism: 11.2, alert: 'high' },
  { site: 'Head Office', avgAbsenteeism: 7.8, alert: 'medium' },
  { site: 'Warehouse Delhi', avgAbsenteeism: 5.4, alert: 'low' },
];

const otTrendData = [
  { month: 'Jan', hours: 12500, percentage: 8.2 },
  { month: 'Feb', hours: 13200, percentage: 8.5 },
  { month: 'Mar', hours: 14100, percentage: 9.1 },
  { month: 'Apr', hours: 13800, percentage: 8.8 },
  { month: 'May', hours: 15200, percentage: 9.8 },
  { month: 'Jun', hours: 14500, percentage: 9.3 },
  { month: 'Jul', hours: 13900, percentage: 8.9 },
  { month: 'Aug', hours: 14800, percentage: 9.5 },
  { month: 'Sep', hours: 14200, percentage: 9.1 },
  { month: 'Oct', hours: 15600, percentage: 10.1 },
  { month: 'Nov', hours: 16200, percentage: 10.5 },
];

function getHeatmapColor(value: number): string {
  if (value >= 95) return 'bg-emerald-500';
  if (value >= 90) return 'bg-emerald-400';
  if (value >= 85) return 'bg-yellow-400';
  if (value >= 80) return 'bg-orange-400';
  return 'bg-red-400';
}

export function AttendanceDeployment() {
  const maxOT = Math.max(...otTrendData.map((d) => d.hours));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-emerald-600 rounded-lg p-2.5">
          <Calendar className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Attendance & Deployment Summary</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Attendance Heatmap by Site
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-xs font-medium text-slate-500 pb-3">Site</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Mon</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Tue</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Wed</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Thu</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Fri</th>
                  <th className="text-center text-xs font-medium text-slate-500 pb-3">Sat</th>
                </tr>
              </thead>
              <tbody>
                {attendanceHeatmap.map((row) => (
                  <tr key={row.site}>
                    <td className="py-2 text-sm font-medium text-slate-700">{row.site}</td>
                    {['mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map((day) => {
                      const value = row[day as keyof typeof row] as number;
                      return (
                        <td key={day} className="text-center px-2">
                          <div
                            className={`${getHeatmapColor(
                              value
                            )} rounded-lg py-2 px-3 text-white text-sm font-bold transition-all duration-300 hover:scale-105`}
                          >
                            {value}%
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
            <span className="text-xs text-slate-600">Legend:</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-emerald-500 rounded"></div>
              <span className="text-xs text-slate-600">95%+</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-emerald-400 rounded"></div>
              <span className="text-xs text-slate-600">90-94%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-yellow-400 rounded"></div>
              <span className="text-xs text-slate-600">85-89%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-orange-400 rounded"></div>
              <span className="text-xs text-slate-600">80-84%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-red-400 rounded"></div>
              <span className="text-xs text-slate-600">&lt;80%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-slate-900">High Absenteeism Sites</h3>
          </div>
          <div className="space-y-4">
            {highAbsenteeismSites.map((site) => (
              <div
                key={site.site}
                className={`p-4 rounded-lg border-l-4 ${
                  site.alert === 'high'
                    ? 'bg-red-50 border-red-500'
                    : site.alert === 'medium'
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-yellow-50 border-yellow-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-semibold text-slate-900">{site.site}</span>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      site.alert === 'high'
                        ? 'bg-red-200 text-red-800'
                        : site.alert === 'medium'
                        ? 'bg-orange-200 text-orange-800'
                        : 'bg-yellow-200 text-yellow-800'
                    }`}
                  >
                    {site.alert.toUpperCase()}
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{site.avgAbsenteeism}%</p>
                <p className="text-xs text-slate-600 mt-1">Avg. Absenteeism (Weekly)</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Planned vs Actual Deployment
            </h3>
          </div>
          <div className="space-y-4">
            {deploymentData.map((dept) => (
              <div key={dept.department}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">{dept.department}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">P: {dept.planned}</span>
                    <span className="text-xs text-slate-500">A: {dept.actual}</span>
                    <span
                      className={`text-xs font-bold ${
                        dept.variance > 0
                          ? 'text-emerald-600'
                          : dept.variance < 0
                          ? 'text-red-600'
                          : 'text-slate-600'
                      }`}
                    >
                      {dept.variance > 0 ? '+' : ''}
                      {dept.variance}
                    </span>
                  </div>
                </div>
                <div className="relative h-6 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute h-full bg-blue-200 transition-all duration-500"
                    style={{ width: `${(dept.planned / 1300) * 100}%` }}
                  />
                  <div
                    className="absolute h-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${(dept.actual / 1300) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-200 rounded"></div>
              <span className="text-xs text-slate-600">Planned</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-xs text-slate-600">Actual</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-slate-900">OT Utilization Trend</h3>
          </div>
          <div className="space-y-2">
            {otTrendData.map((data) => (
              <div key={data.month} className="flex items-center gap-3">
                <span className="text-xs text-slate-500 w-12 flex-shrink-0">{data.month}</span>
                <div className="flex-1 relative">
                  <div className="h-10 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all duration-500 flex items-center justify-end pr-3"
                      style={{ width: `${(data.hours / maxOT) * 100}%` }}
                    >
                      <span className="text-white text-xs font-bold">{data.hours}h</span>
                    </div>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-900 w-12 text-right">
                  {data.percentage}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Total OT Hours (Nov):</span>
              <span className="font-bold text-slate-900">
                {otTrendData[otTrendData.length - 1].hours.toLocaleString()}h
              </span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-slate-600">As % of Total Hours:</span>
              <span className="font-bold text-purple-600">
                {otTrendData[otTrendData.length - 1].percentage}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
