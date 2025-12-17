import { Shield, FileText, AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react';
import React from 'react';

const contractorLicenses = [
  { vendor: 'ManpowerPro Solutions', license: 'CLRA/MH/2024/12345', status: 'valid', expiry: '2025-06-15' },
  { vendor: 'TechStaff India', license: 'CLRA/KA/2024/67890', status: 'valid', expiry: '2025-08-22' },
  { vendor: 'Global Workforce Ltd', license: 'CLRA/TN/2024/11223', status: 'expiring', expiry: '2025-01-10' },
  { vendor: 'Elite Contractors', license: 'CLRA/DL/2024/44556', status: 'valid', expiry: '2025-09-30' },
  { vendor: 'Prime Staffing', license: 'CLRA/MH/2024/78901', status: 'expired', expiry: '2024-11-05' },
];

const pfEsiCompliance = [
  { metric: 'PF Remittance Status', status: 'compliant', value: '100%', lastUpdated: '15 Nov 2024' },
  { metric: 'ESI Remittance Status', status: 'compliant', value: '100%', lastUpdated: '15 Nov 2024' },
  { metric: 'PF Return Filing', status: 'compliant', value: 'On-time', lastUpdated: '10 Nov 2024' },
  { metric: 'ESI Return Filing', status: 'pending', value: 'Due 25 Nov', lastUpdated: '20 Nov 2024' },
  { metric: 'Wage Register Updates', status: 'compliant', value: 'Current', lastUpdated: '22 Nov 2024' },
];

const documentExpiry = [
  { category: 'ID Proofs', total: 2847, expiring: 45, expired: 8 },
  { category: 'Medical Certificates', total: 2847, expiring: 128, expired: 23 },
  { category: 'Police Verification', total: 2847, expiring: 67, expired: 12 },
  { category: 'Training Certificates', total: 2847, expiring: 92, expired: 34 },
  { category: 'Safety Induction', total: 2847, expiring: 156, expired: 41 },
];

const contractExpiry = [
  { vendor: 'ManpowerPro Solutions', contract: 'CNT-2024-001', expiry: '2025-03-31', daysLeft: 129, alert: 'medium' },
  { vendor: 'TechStaff India', contract: 'CNT-2024-002', expiry: '2025-06-30', daysLeft: 220, alert: 'low' },
  { vendor: 'Global Workforce Ltd', contract: 'CNT-2024-003', expiry: '2024-12-31', daysLeft: 39, alert: 'high' },
  { vendor: 'Elite Contractors', contract: 'CNT-2024-004', expiry: '2025-09-30', daysLeft: 312, alert: 'low' },
];

const nonComplianceIncidents = [
  { date: '18 Nov 2024', incident: 'Delayed PF challan submission', severity: 'medium', status: 'resolved' },
  { date: '12 Nov 2024', incident: 'Missing medical certificates (12 employees)', severity: 'high', status: 'in-progress' },
  { date: '05 Nov 2024', incident: 'Overtime hours exceeded statutory limit', severity: 'high', status: 'resolved' },
  { date: '28 Oct 2024', incident: 'Wage register discrepancy', severity: 'medium', status: 'resolved' },
];

const auditReadiness = {
  overall: 87.5,
  categories: [
    { name: 'Statutory Compliance', score: 92 },
    { name: 'Documentation', score: 85 },
    { name: 'Contractor Management', score: 88 },
    { name: 'Safety & Training', score: 84 },
    { name: 'Payroll & Benefits', score: 91 },
  ],
};

export function ComplianceGovernance() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-blue-600 rounded-lg p-2.5">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Compliance Governance Panel</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">Contractor CLRA License Status</h3>
          </div>
          <div className="space-y-3">
            {contractorLicenses.map((item) => (
              <div
                key={item.vendor}
                className={`p-3 rounded-lg border-l-4 ${
                  item.status === 'valid'
                    ? 'bg-emerald-50 border-emerald-500'
                    : item.status === 'expiring'
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-red-50 border-red-500'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{item.vendor}</p>
                    <p className="text-xs text-slate-600">{item.license}</p>
                  </div>
                  {item.status === 'valid' && (
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  )}
                  {item.status === 'expiring' && (
                    <Clock className="w-5 h-5 text-orange-600" />
                  )}
                  {item.status === 'expired' && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  Expiry: <span className="font-medium">{item.expiry}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">PF / ESI Compliance</h3>
          </div>
          <div className="space-y-3">
            {pfEsiCompliance.map((item) => (
              <div key={item.metric} className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-900">{item.metric}</span>
                  {item.status === 'compliant' && (
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  )}
                  {item.status === 'pending' && (
                    <Clock className="w-5 h-5 text-orange-600" />
                  )}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">{item.value}</span>
                  <span className="text-slate-500">Updated: {item.lastUpdated}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-slate-900">Document Expiry Heatmap</h3>
          </div>
          <div className="space-y-4">
            {documentExpiry.map((doc) => {
              const expiringPercentage = (doc.expiring / doc.total) * 100;
              const expiredPercentage = (doc.expired / doc.total) * 100;
              const validPercentage = 100 - expiringPercentage - expiredPercentage;

              return (
                <div key={doc.category}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">{doc.category}</span>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-emerald-600">
                        Valid: {doc.total - doc.expiring - doc.expired}
                      </span>
                      <span className="text-orange-600">Expiring: {doc.expiring}</span>
                      <span className="text-red-600">Expired: {doc.expired}</span>
                    </div>
                  </div>
                  <div className="flex h-8 rounded-lg overflow-hidden">
                    <div
                      className="bg-emerald-500 transition-all duration-500"
                      style={{ width: `${validPercentage}%` }}
                    />
                    <div
                      className="bg-orange-400 transition-all duration-500"
                      style={{ width: `${expiringPercentage}%` }}
                    />
                    <div
                      className="bg-red-500 transition-all duration-500"
                      style={{ width: `${expiredPercentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-slate-900">Contract Expiry</h3>
          </div>
          <div className="space-y-3">
            {contractExpiry.map((contract) => (
              <div
                key={contract.contract}
                className={`p-3 rounded-lg border-l-4 ${
                  contract.alert === 'high'
                    ? 'bg-red-50 border-red-500'
                    : contract.alert === 'medium'
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <p className="text-sm font-semibold text-slate-900">{contract.vendor}</p>
                <p className="text-xs text-slate-600 mt-1">{contract.contract}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-500">{contract.expiry}</span>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      contract.alert === 'high'
                        ? 'bg-red-200 text-red-800'
                        : contract.alert === 'medium'
                        ? 'bg-orange-200 text-orange-800'
                        : 'bg-blue-200 text-blue-800'
                    }`}
                  >
                    {contract.daysLeft}d left
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-slate-900">Non-Compliance Incidents</h3>
          </div>
          <div className="space-y-3">
            {nonComplianceIncidents.map((incident, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border-l-4 ${
                  incident.severity === 'high'
                    ? 'bg-red-50 border-red-500'
                    : 'bg-orange-50 border-orange-500'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm font-medium text-slate-900">{incident.incident}</p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      incident.status === 'resolved'
                        ? 'bg-emerald-200 text-emerald-800'
                        : 'bg-orange-200 text-orange-800'
                    }`}
                  >
                    {incident.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">{incident.date}</span>
                  <span
                    className={`font-medium ${
                      incident.severity === 'high' ? 'text-red-600' : 'text-orange-600'
                    }`}
                  >
                    {incident.severity.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-semibold text-slate-900">Audit Readiness Score</h3>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-emerald-600">{auditReadiness.overall}%</p>
              <p className="text-xs text-slate-500">Overall Score</p>
            </div>
          </div>

          <div className="space-y-4">
            {auditReadiness.categories.map((category) => (
              <div key={category.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-slate-700">{category.name}</span>
                  <span className="text-sm font-bold text-slate-900">{category.score}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      category.score >= 90
                        ? 'bg-emerald-500'
                        : category.score >= 80
                        ? 'bg-blue-500'
                        : category.score >= 70
                        ? 'bg-orange-400'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${category.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-emerald-50 rounded-lg">
                <p className="text-2xl font-bold text-emerald-600">
                  {auditReadiness.categories.filter((c) => c.score >= 90).length}
                </p>
                <p className="text-xs text-slate-600">Excellent (90%+)</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">
                  {auditReadiness.categories.filter((c) => c.score >= 80 && c.score < 90).length}
                </p>
                <p className="text-xs text-slate-600">Good (80-89%)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
