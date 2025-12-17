import { Brain, TrendingUp, AlertCircle, Users, Shield, UserMinus } from 'lucide-react';
import React from 'react';

const predictedAbsenteeism = [
  { date: 'Next Week', prediction: 7.8, confidence: 89, factors: ['Weather', 'Festival season'] },
  { date: 'Next Month', prediction: 8.2, confidence: 82, factors: ['Holiday period', 'School vacation'] },
];

const vendorDelayRisk = [
  { vendor: 'Global Workforce Ltd', risk: 85, deployment: 'Plant 2 expansion', dueDate: '15 Dec', likelihood: 'High' },
  { vendor: 'Prime Staffing', risk: 62, deployment: 'Warehouse staffing', dueDate: '10 Dec', likelihood: 'Medium' },
  { vendor: 'Elite Contractors', risk: 38, deployment: 'Maintenance crew', dueDate: '20 Dec', likelihood: 'Low' },
];

const workforceShortage = [
  { department: 'Production', shortage: 45, timeframe: '2 months', severity: 'high', skillGap: 'Machine operators' },
  { department: 'Quality Assurance', shortage: 12, timeframe: '3 months', severity: 'medium', skillGap: 'QC inspectors' },
  { department: 'Maintenance', shortage: 18, timeframe: '1 month', severity: 'high', skillGap: 'Technicians' },
];

const skillGapPrediction = [
  { skill: 'Advanced Manufacturing', currentGap: 23, predictedGap: 38, change: '+65%', urgency: 'high' },
  { skill: 'Digital Quality Control', currentGap: 15, predictedGap: 28, change: '+87%', urgency: 'high' },
  { skill: 'Automation Systems', currentGap: 32, predictedGap: 45, change: '+41%', urgency: 'medium' },
  { skill: 'Data Analytics', currentGap: 18, predictedGap: 24, change: '+33%', urgency: 'medium' },
  { skill: 'Predictive Maintenance', currentGap: 28, predictedGap: 35, change: '+25%', urgency: 'low' },
];

const safetyRiskPrediction = [
  { site: 'Plant 2 - Chennai', riskScore: 78, prediction: 'High risk next month', factors: ['Increased OT', 'Training gaps'] },
  { site: 'Plant 1 - Pune', riskScore: 54, prediction: 'Moderate risk', factors: ['Equipment aging'] },
  { site: 'Warehouse Delhi', riskScore: 42, prediction: 'Low risk', factors: ['Good compliance'] },
];

const resignationLikelihood = [
  { role: 'Senior Manager - Production', employee: 'Emp ID: 2456', likelihood: 82, factors: ['Market activity', 'Reduced engagement'], action: 'Immediate retention plan' },
  { role: 'Quality Lead', employee: 'Emp ID: 3782', likelihood: 71, factors: ['Competitor hiring', 'Career stagnation'], action: 'Career discussion needed' },
  { role: 'IT Manager', employee: 'Emp ID: 4123', likelihood: 65, factors: ['Skill mismatch', 'Low satisfaction'], action: 'Role review recommended' },
  { role: 'Finance Controller', employee: 'Emp ID: 1892', likelihood: 58, factors: ['Workload stress'], action: 'Monitor closely' },
];

export function PredictiveInsights() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-purple-600 rounded-lg p-2.5">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Predictive Insights (AI-Driven)</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {predictedAbsenteeism.map((prediction) => (
          <div key={prediction.date} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold text-slate-900">Predicted Absenteeism</h3>
              </div>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded font-medium">
                {prediction.date}
              </span>
            </div>
            <div className="flex items-end gap-4 mb-4">
              <div>
                <p className="text-4xl font-bold text-purple-600">{prediction.prediction}%</p>
                <p className="text-xs text-slate-500">Expected rate</p>
              </div>
              <div className="mb-2">
                <p className="text-2xl font-bold text-slate-900">{prediction.confidence}%</p>
                <p className="text-xs text-slate-500">Confidence</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-600">Contributing Factors:</p>
              {prediction.factors.map((factor, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-700">{factor}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-slate-900">Vendor Delay Likelihood</h3>
          </div>
          <div className="space-y-3">
            {vendorDelayRisk.map((vendor) => (
              <div
                key={vendor.vendor}
                className={`p-4 rounded-lg border-l-4 ${
                  vendor.risk >= 70
                    ? 'bg-red-50 border-red-500'
                    : vendor.risk >= 50
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{vendor.vendor}</p>
                    <p className="text-xs text-slate-600 mt-1">{vendor.deployment}</p>
                    <p className="text-xs text-slate-500">Due: {vendor.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-600">{vendor.risk}%</p>
                    <p className="text-xs text-slate-500">Risk Score</p>
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded font-bold ${
                    vendor.likelihood === 'High'
                      ? 'bg-red-200 text-red-800'
                      : vendor.likelihood === 'Medium'
                      ? 'bg-orange-200 text-orange-800'
                      : 'bg-blue-200 text-blue-800'
                  }`}
                >
                  {vendor.likelihood.toUpperCase()} LIKELIHOOD
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-slate-900">Workforce Shortage Forecast</h3>
          </div>
          <div className="space-y-3">
            {workforceShortage.map((shortage) => (
              <div
                key={shortage.department}
                className={`p-4 rounded-lg border-l-4 ${
                  shortage.severity === 'high'
                    ? 'bg-red-50 border-red-500'
                    : 'bg-orange-50 border-orange-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{shortage.department}</p>
                    <p className="text-xs text-slate-600 mt-1">Gap: {shortage.skillGap}</p>
                    <p className="text-xs text-slate-500">Timeline: {shortage.timeframe}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-red-600">{shortage.shortage}</p>
                    <p className="text-xs text-slate-500">shortage</p>
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded font-bold ${
                    shortage.severity === 'high'
                      ? 'bg-red-200 text-red-800'
                      : 'bg-orange-200 text-orange-800'
                  }`}
                >
                  {shortage.severity.toUpperCase()} SEVERITY
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">Skill Gap Prediction (6 Months)</h3>
          </div>
          <div className="space-y-3">
            {skillGapPrediction.map((skill) => (
              <div key={skill.skill}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">{skill.skill}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">
                      {skill.currentGap} → {skill.predictedGap}
                    </span>
                    <span className="text-sm font-bold text-red-600">{skill.change}</span>
                  </div>
                </div>
                <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute h-full bg-blue-200 transition-all duration-500"
                    style={{ width: `${(skill.currentGap / 50) * 100}%` }}
                  />
                  <div
                    className="absolute h-full bg-red-500 transition-all duration-500"
                    style={{ width: `${(skill.predictedGap / 50) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-blue-200 rounded"></div>
                      <span className="text-slate-600">Current</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span className="text-slate-600">Predicted</span>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded font-medium ${
                      skill.urgency === 'high'
                        ? 'bg-red-200 text-red-800'
                        : skill.urgency === 'medium'
                        ? 'bg-orange-200 text-orange-800'
                        : 'bg-blue-200 text-blue-800'
                    }`}
                  >
                    {skill.urgency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-slate-900">Safety Risk Prediction</h3>
          </div>
          <div className="space-y-3">
            {safetyRiskPrediction.map((site) => (
              <div
                key={site.site}
                className={`p-4 rounded-lg border-l-4 ${
                  site.riskScore >= 70
                    ? 'bg-red-50 border-red-500'
                    : site.riskScore >= 50
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-emerald-50 border-emerald-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{site.site}</p>
                    <p className="text-xs text-slate-600 mt-1">{site.prediction}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-red-600">{site.riskScore}</p>
                    <p className="text-xs text-slate-500">Risk Score</p>
                  </div>
                </div>
                <div className="space-y-1 mt-3">
                  {site.factors.map((factor, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      <span className="text-xs text-slate-700">{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <UserMinus className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold text-slate-900">
            Resignation Likelihood (On-roll Employees)
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {resignationLikelihood.map((emp) => (
            <div
              key={emp.employee}
              className={`p-4 rounded-lg border-l-4 ${
                emp.likelihood >= 75
                  ? 'bg-red-50 border-red-500'
                  : emp.likelihood >= 60
                  ? 'bg-orange-50 border-orange-500'
                  : 'bg-yellow-50 border-yellow-500'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{emp.role}</p>
                  <p className="text-xs text-slate-600 mt-1">{emp.employee}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-red-600">{emp.likelihood}%</p>
                  <p className="text-xs text-slate-500">Likelihood</p>
                </div>
              </div>
              <div className="space-y-1 mb-3">
                {emp.factors.map((factor, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                    <span className="text-xs text-slate-700">{factor}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs font-medium text-slate-900">Action: {emp.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
