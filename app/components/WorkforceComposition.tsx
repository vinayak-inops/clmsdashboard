import { Users, PieChart, BarChart3, TrendingUp } from 'lucide-react';

const departmentData = [
  { name: 'Production', onroll: 856, offroll: 425, total: 1281 },
  { name: 'Quality Assurance', onroll: 124, offroll: 38, total: 162 },
  { name: 'Maintenance', onroll: 98, offroll: 112, total: 210 },
  { name: 'Logistics', onroll: 215, offroll: 89, total: 304 },
  { name: 'Human Resources', onroll: 45, offroll: 5, total: 50 },
  { name: 'Finance', onroll: 52, offroll: 8, total: 60 },
  { name: 'Information Technology', onroll: 78, offroll: 12, total: 90 },
  { name: 'Sales & Marketing', onroll: 234, offroll: 13, total: 247 },
];

const siteData = [
  { name: 'Head Office', location: 'Mumbai', onroll: 324, offroll: 45, total: 369 },
  { name: 'Plant 1 - Pune', location: 'Pune', onroll: 978, offroll: 298, total: 1276 },
  { name: 'Plant 2 - Chennai', location: 'Chennai', onroll: 856, offroll: 245, total: 1101 },
  { name: 'Warehouse Delhi', location: 'Delhi', onroll: 412, offroll: 78, total: 490 },
  { name: 'Regional Office Bangalore', location: 'Bangalore', onroll: 277, offroll: 36, total: 313 },
];

const vendorData = [
  { name: 'ManpowerPro Solutions', count: 245, category: 'Staffing' },
  { name: 'TechStaff India', count: 156, category: 'Specialized' },
  { name: 'Global Workforce Ltd', count: 128, category: 'Staffing' },
  { name: 'Elite Contractors', count: 98, category: 'Contract' },
  { name: 'Prime Staffing', count: 75, category: 'Staffing' },
];

const diversityData = {
  gender: [
    { label: 'Male', value: 2156, percentage: 75.7 },
    { label: 'Female', value: 675, percentage: 23.7 },
    { label: 'Other', value: 16, percentage: 0.6 },
    { label: 'Handicapped', value: 8, percentage: 0.3 },
  ],
  age: [
    { label: 'Under 25', value: 387 },
    { label: '25-35', value: 1245 },
    { label: '36-45', value: 892 },
    { label: '46-55', value: 267 },
    { label: 'Above 55', value: 56 },
  ],
};

const trendData = [
  { month: 'Jan 2024', total: 2512, onroll: 1950, offroll: 562 },
  { month: 'Feb 2024', total: 2548, onroll: 1980, offroll: 568 },
  { month: 'Mar 2024', total: 2598, onroll: 2015, offroll: 583 },
  { month: 'Apr 2024', total: 2635, onroll: 2045, offroll: 590 },
  { month: 'May 2024', total: 2678, onroll: 2070, offroll: 608 },
  { month: 'Jun 2024', total: 2715, onroll: 2095, offroll: 620 },
  { month: 'Jul 2024', total: 2742, onroll: 2110, offroll: 632 },
  { month: 'Aug 2024', total: 2778, onroll: 2125, offroll: 653 },
  { month: 'Sep 2024', total: 2805, onroll: 2138, offroll: 667 },
  { month: 'Oct 2024', total: 2823, onroll: 2142, offroll: 681 },
  { month: 'Nov 2024', total: 2847, onroll: 2145, offroll: 702 },
];

export function WorkforceComposition() {
  const maxTrend = Math.max(...trendData.map((d) => d.total));
  const maxDept = Math.max(...departmentData.map((d) => d.total));
  const maxSite = Math.max(...siteData.map((d) => d.total));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-slate-600 rounded-lg p-2.5">
          <Users className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Workforce Composition</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">By Department</h3>
          </div>
          <div className="space-y-4">
            {departmentData.map((dept) => (
              <div key={dept.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-slate-700">{dept.name}</span>
                  <span className="text-sm font-bold text-slate-900">{dept.total}</span>
                </div>
                <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-500"
                    style={{ width: `${(dept.total / maxDept) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-semibold text-slate-900">By Site/Location</h3>
          </div>
          <div className="space-y-4">
            {siteData.map((site) => (
              <div key={site.name}>
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <span className="text-sm font-medium text-slate-700 block">{site.name}</span>
                    <span className="text-xs text-slate-500">{site.location}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{site.total}</span>
                </div>
                <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute h-full bg-gradient-to-r from-teal-500 to-teal-400 transition-all duration-500"
                    style={{ width: `${(site.total / maxSite) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-slate-900">By Contractor/Vendor</h3>
          </div>
          <div className="space-y-3">
            {vendorData.map((vendor, idx) => {
              const colors = [
                'bg-orange-500',
                'bg-orange-400',
                'bg-orange-300',
                'bg-orange-200',
                'bg-orange-100',
              ];
              return (
                <div
                  key={vendor.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-orange-50 to-transparent"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${colors[idx]}`} />
                    <div>
                      <span className="text-sm font-medium text-slate-700 block">
                        {vendor.name}
                      </span>
                      <span className="text-xs text-slate-500">{vendor.category}</span>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-slate-900">{vendor.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-slate-900">Diversity Metrics</h3>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-600 mb-4">Gender Distribution</h4>
              <div className="flex h-12 rounded-lg overflow-hidden mb-4">
                {diversityData.gender.map((item, idx) => {
                  const colors = ['bg-blue-500', 'bg-pink-500', 'bg-slate-400', 'bg-amber-500'];
                  return (
                    <div
                      key={item.label}
                      className={`${colors[idx]} transition-all duration-500 flex items-center justify-center`}
                      style={{ width: `${item.percentage}%` }}
                      title={`${item.label}: ${item.value}`}
                    >
                      {item.percentage > 10 && (
                        <span className="text-white text-xs font-medium">
                          {item.percentage}%
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {diversityData.gender.map((item, idx) => {
                  const colors = ['text-blue-600', 'text-pink-600', 'text-slate-600', 'text-amber-600'];
                  return (
                    <div key={item.label} className="text-center">
                      <p className={`text-2xl font-bold ${colors[idx]}`}>{item.value}</p>
                      <p className="text-xs text-slate-500">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-slate-600 mb-4">Age Distribution</h4>
              <div className="space-y-3">
                {diversityData.age.map((item) => {
                  const maxAge = Math.max(...diversityData.age.map((a) => a.value));
                  return (
                    <div key={item.label}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-700">{item.label}</span>
                        <span className="text-sm font-bold text-slate-900">{item.value}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all duration-500"
                          style={{ width: `${(item.value / maxAge) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">Workforce Trend (12 Months)</h3>
          </div>
          <div className="space-y-3">
            {trendData.map((trend, idx) => (
              <div key={trend.month} className="flex items-center gap-3">
                <span className="text-xs text-slate-500 w-20 flex-shrink-0">{trend.month}</span>
                <div className="flex-1 flex items-center gap-2">
                  <div className="flex-1 relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className="absolute h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                      style={{ width: `${(trend.total / maxTrend) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-900 w-12 text-right">
                    {trend.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
            <span className="text-slate-600">Growth:</span>
            <span className="text-emerald-600 font-bold">
              +{trendData[trendData.length - 1].total - trendData[0].total} (
              {(
                ((trendData[trendData.length - 1].total - trendData[0].total) /
                  trendData[0].total) *
                100
              ).toFixed(1)}
              %)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
