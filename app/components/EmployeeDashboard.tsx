import {
  User,
  Clock,
  Calendar,
  FileText,
  Shield,
  IndianRupee,
  TrendingUp,
  Bell,
  Download,
  Edit,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  LogOut,
  LogIn,
} from 'lucide-react';
import { AttendanceCalendar } from './AttendanceCalendar';
import { useState } from 'react';

const generateMonthData = (year: number, month: number) => {
  const data: any[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const currentDate = new Date();
  const isCurrentMonth = year === currentDate.getFullYear() && month === currentDate.getMonth();

  const patternForNovember2024 = [
    1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  ];

  const shiftPattern = ['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'C'];

  let lateCount = 0;
  let earlyCount = 0;
  const targetLate = 3;
  const targetEarly = 1;
  let workingDayIndex = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      data.push({ type: 'weekend', shift: null });
    } else {
      const isPresent = isCurrentMonth ? patternForNovember2024[day - 1] === 1 : Math.random() < 0.85;
      const shift = shiftPattern[workingDayIndex % shiftPattern.length];

      if (isPresent) {
        const shouldBeLate = lateCount < targetLate && Math.random() < 0.15;
        const shouldBeEarly = earlyCount < targetEarly && !shouldBeLate && Math.random() < 0.08;

        let inHour, outHour;
        if (shift === 'A') {
          inHour = shouldBeLate ? 6 : 6;
          outHour = shouldBeEarly ? 13 : 14;
        } else if (shift === 'B') {
          inHour = shouldBeLate ? 14 : 14;
          outHour = shouldBeEarly ? 21 : 22;
        } else {
          inHour = shouldBeLate ? 22 : 22;
          outHour = shouldBeEarly ? 5 : 6;
        }

        const inMin = shouldBeLate ? 20 + Math.floor(Math.random() * 40) : Math.floor(Math.random() * 15);
        const outMin = Math.floor(Math.random() * 60);

        let actualHours = outHour - inHour + (outMin - inMin) / 60;
        if (shift === 'C' && outHour < 12) {
          actualHours = (24 - inHour) + outHour + (outMin - inMin) / 60;
        }

        const isLate = shouldBeLate;
        const isEarlyOut = shouldBeEarly;

        if (isLate) lateCount++;
        if (isEarlyOut) earlyCount++;

        data.push({
          type: 'present',
          hours: actualHours,
          isLate,
          isEarlyOut,
          shift,
        });
      } else {
        data.push({ type: 'absent', shift });
      }

      workingDayIndex++;
    }
  }

  return data;
};

export function EmployeeDashboard() {
  const currentDate = new Date();
  const monthData = generateMonthData(currentDate.getFullYear(), currentDate.getMonth());

  const workingDays = monthData.filter(d => d.type !== 'weekend');
  const assignedShifts = workingDays.length;
  const shiftsAttended = workingDays.filter(d => d.type === 'present').length;
  const shiftsAbsent = workingDays.filter(d => d.type === 'absent').length;
  const lateComingCount = workingDays.filter(d => d.isLate).length;
  const earlyExitCount = workingDays.filter(d => d.isEarlyOut).length;

  const totalHours = workingDays.reduce((sum, d) => sum + (d.hours || 0), 0);
  const regularHoursNum = shiftsAttended * 8;
  const overtimeHoursNum = Math.max(0, totalHours - regularHoursNum);
  const shiftAdherence = Math.round((shiftsAttended / assignedShifts) * 100 * 10) / 10;

  const formatHours = (hours: number): string => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}:${String(m).padStart(2, '0')}`;
  };

  const shiftCounts = {
    A: workingDays.filter(d => d.shift === 'A' && d.type === 'present').length,
    B: workingDays.filter(d => d.shift === 'B' && d.type === 'present').length,
    C: workingDays.filter(d => d.shift === 'C' && d.type === 'present').length,
  };

  const trendData = monthData.slice(0, 30).map(d => ({
    status: d.type === 'present' ? 1 : 0,
    shift: d.shift,
    type: d.type,
  }));

  const employeeData = {
    photo: null,
    name: 'Rajesh Kumar',
    employeeId: 'EMP-2456',
    department: 'Production',
    location: 'Plant 1 - Pune',
    reportingManager: 'Suresh Patel',
    role: 'Senior Machine Operator',
    grade: 'G3',
    shiftType: 'Rotating Shifts (A/B/C)',
    email: 'rajesh.kumar@company.com',
    phone: '+91 98765 43210',
  };

  const shiftData = {
    assignedShifts,
    shiftsAttended,
    shiftsAbsent,
    totalShiftHours: formatHours(totalHours),
    regularHours: formatHours(regularHoursNum),
    overtimeHours: formatHours(overtimeHoursNum),
    lateComingCount,
    earlyExitCount,
    shiftAdherence,
    shiftCounts,
    trendData,
  };

  const todayPunch = {
    inTime: '06:05 AM',
    outTime: null,
    hoursWorked: '6:45',
    status: 'Inside Premises',
  };

  const leaves = [
    { date: '2024-12-05', type: 'Casual Leave', days: 1, status: 'Approved' },
    { date: '2024-12-15 - 2024-12-16', type: 'Sick Leave', days: 2, status: 'Pending' },
  ];

  const leaveBalance = {
    casual: { taken: 3, total: 12 },
    sick: { taken: 2, total: 7 },
    privilege: { taken: 5, total: 15 },
  };

  const holidays = [
    { date: 'Dec 25, 2024', occasion: 'Christmas' },
    { date: 'Jan 01, 2025', occasion: 'New Year' },
    { date: 'Jan 26, 2025', occasion: 'Republic Day' },
  ];

  const documents = [
    { name: 'ID Card', status: 'valid', expiry: 'Mar 2026', daysLeft: 450 },
    { name: 'Medical Certificate', status: 'valid', expiry: 'Jun 2025', daysLeft: 180 },
    { name: 'Police Verification', status: 'expiring', expiry: 'Jan 2025', daysLeft: 45 },
    { name: 'Gate Pass', status: 'valid', expiry: 'Dec 2025', daysLeft: 365 },
    { name: 'Safety Training', status: 'completed', expiry: 'Valid', daysLeft: null },
  ];

  const salary = {
    basic: 25000,
    hra: 10000,
    conveyance: 2000,
    specialAllowance: 5000,
    otEarnings: 3600,
    gross: 45600,
    pf: 3000,
    esi: 650,
    tax: 1200,
    netSalary: 40750,
  };

  const getLastSixMonths = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const result = [];

    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      result.push(months[monthIndex]);
    }

    return result;
  };

  const performance = {
    kpiScore: 92,
    trend: [85, 87, 89, 90, 91, 92],
    monthLabels: getLastSixMonths(),
    attendance: 96,
    productivity: 94,
    quality: 89,
    safety: 93,
    achievements: [
      'Zero safety incidents - 6 months',
      'Productivity target exceeded',
      'Training certification completed',
    ],
    feedback: 'Excellent performance. Consistently meets targets.',
  };

  const notifications = [
    {
      type: 'warning',
      message: 'Police Verification expiring in 45 days',
      date: '2 hours ago',
    },
    { type: 'info', message: 'New safety training scheduled for Dec 10', date: '1 day ago' },
    { type: 'success', message: 'Leave application approved', date: '2 days ago' },
  ];

  const tasks = [
    { task: 'Complete Annual Safety Training', due: 'Dec 10, 2024' },
    { task: 'Update Emergency Contact Info', due: 'Dec 15, 2024' },
    { task: 'Submit Monthly Performance Report', due: 'Dec 05, 2024' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-center mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              {employeeData.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{employeeData.name}</h2>
            <p className="text-sm text-slate-600">{employeeData.employeeId}</p>
          </div>

          <div className="space-y-3 mt-6">
            <div className="flex items-center gap-3 text-sm">
              <User className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Role</p>
                <p className="font-medium text-slate-900">{employeeData.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Department / Location</p>
                <p className="font-medium text-slate-900">
                  {employeeData.department} / {employeeData.location}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <User className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Reporting Manager</p>
                <p className="font-medium text-slate-900">{employeeData.reportingManager}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Shift</p>
                <p className="font-medium text-slate-900">{employeeData.shiftType}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Email</p>
                <p className="font-medium text-slate-900 text-xs">{employeeData.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-600">Phone</p>
                <p className="font-medium text-slate-900">{employeeData.phone}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Today's Punch Details</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <LogIn className="w-4 h-4 text-emerald-600" />
                  <p className="text-xs text-slate-600">IN Punch</p>
                </div>
                <p className="text-2xl font-bold text-emerald-600">{todayPunch.inTime}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <LogOut className="w-4 h-4 text-orange-600" />
                  <p className="text-xs text-slate-600">OUT Punch</p>
                </div>
                <p className="text-2xl font-bold text-orange-600">
                  {todayPunch.outTime || 'Pending'}
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <p className="text-xs text-slate-600">Hours Worked</p>
                </div>
                <p className="text-2xl font-bold text-blue-600">{todayPunch.hoursWorked}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <p className="text-xs text-slate-600">Status</p>
                </div>
                <p className="text-sm font-bold text-purple-600">{todayPunch.status}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-semibold text-slate-900">Shift Summary</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{shiftData.assignedShifts}</p>
                <p className="text-xs text-slate-600">Assigned Shifts</p>
              </div>
              <div className="text-center p-3 bg-emerald-50 rounded-lg">
                <p className="text-2xl font-bold text-emerald-600">{shiftData.shiftsAttended}</p>
                <p className="text-xs text-slate-600">Shifts Attended</p>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <p className="text-2xl font-bold text-red-600">{shiftData.shiftsAbsent}</p>
                <p className="text-xs text-slate-600">Shifts Absent</p>
              </div>
              <div className="text-center p-3 bg-teal-50 rounded-lg">
                <p className="text-2xl font-bold text-teal-600">
                  {shiftData.shiftAdherence}%
                </p>
                <p className="text-xs text-slate-600">Shift Adherence</p>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <p className="text-2xl font-bold text-slate-700">{shiftData.totalShiftHours}</p>
                <p className="text-xs text-slate-600">Total Hours</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">{shiftData.regularHours}</p>
                <p className="text-xs text-slate-600">Regular Hours</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">{shiftData.overtimeHours}</p>
                <p className="text-xs text-slate-600">OT Hours</p>
              </div>
              <div className="text-center p-3 bg-amber-50 rounded-lg">
                <p className="text-2xl font-bold text-amber-600">
                  {shiftData.lateComingCount + shiftData.earlyExitCount}
                </p>
                <p className="text-xs text-slate-600">Late/Early</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-xs font-bold text-slate-700 mb-2">Shift Breakdown</p>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2 bg-cyan-50 rounded-lg">
                  <p className="text-lg font-bold text-cyan-600">{shiftData.shiftCounts.A}</p>
                  <p className="text-xs text-slate-600">A Shift</p>
                  <p className="text-xs text-slate-500">(6AM-2PM)</p>
                </div>
                <div className="text-center p-2 bg-orange-50 rounded-lg">
                  <p className="text-lg font-bold text-orange-600">{shiftData.shiftCounts.B}</p>
                  <p className="text-xs text-slate-600">B Shift</p>
                  <p className="text-xs text-slate-500">(2PM-10PM)</p>
                </div>
                <div className="text-center p-2 bg-indigo-50 rounded-lg">
                  <p className="text-lg font-bold text-indigo-600">{shiftData.shiftCounts.C}</p>
                  <p className="text-xs text-slate-600">C Shift</p>
                  <p className="text-xs text-slate-500">(10PM-6AM)</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-600 mb-2">Last 30 Days Shift Attendance</p>
              <div className="flex gap-1">
                {shiftData.trendData.map((day, idx) => {
                  let bgColor = 'bg-gray-200';
                  let titleText = 'Weekend';

                  if (day.type === 'weekend') {
                    bgColor = 'bg-gray-200';
                    titleText = 'Weekend';
                  } else if (day.status === 0) {
                    bgColor = 'bg-red-300';
                    titleText = 'Absent';
                  } else if (day.shift === 'A') {
                    bgColor = 'bg-cyan-400';
                    titleText = 'A Shift';
                  } else if (day.shift === 'B') {
                    bgColor = 'bg-orange-400';
                    titleText = 'B Shift';
                  } else if (day.shift === 'C') {
                    bgColor = 'bg-indigo-400';
                    titleText = 'C Shift';
                  }

                  return (
                    <div
                      key={idx}
                      className={`flex-1 h-8 rounded ${bgColor}`}
                      title={titleText}
                    />
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-cyan-400 rounded"></div>
                  <span className="text-slate-600">A Shift</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-orange-400 rounded"></div>
                  <span className="text-slate-600">B Shift</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-indigo-400 rounded"></div>
                  <span className="text-slate-600">C Shift</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-300 rounded"></div>
                  <span className="text-slate-600">Absent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <AttendanceCalendar />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Leave & Holidays</h3>
            </div>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Apply Leave
            </button>
          </div>

          <div className="space-y-3 mb-4">
            <h4 className="text-sm font-bold text-slate-700">Applied Leaves</h4>
            {leaves.map((leave, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-slate-900">{leave.type}</p>
                  <p className="text-xs text-slate-600">{leave.date}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded font-medium ${
                    leave.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : leave.status === 'Pending'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {leave.status}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-4">
            <h4 className="text-sm font-bold text-slate-700">Leave Balance</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-lg font-bold text-blue-600">
                  {leaveBalance.casual.total - leaveBalance.casual.taken}
                </p>
                <p className="text-xs text-slate-600">Casual</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg text-center">
                <p className="text-lg font-bold text-orange-600">
                  {leaveBalance.sick.total - leaveBalance.sick.taken}
                </p>
                <p className="text-xs text-slate-600">Sick</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg text-center">
                <p className="text-lg font-bold text-purple-600">
                  {leaveBalance.privilege.total - leaveBalance.privilege.taken}
                </p>
                <p className="text-xs text-slate-600">Privilege</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-700">Upcoming Holidays</h4>
            {holidays.map((holiday, idx) => (
              <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded">
                <span className="text-sm text-slate-900">{holiday.occasion}</span>
                <span className="text-xs text-slate-600">{holiday.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">Compliance & Documents</h3>
          </div>
          <div className="space-y-3">
            {documents.map((doc, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border-l-4 ${
                  doc.status === 'valid'
                    ? 'bg-emerald-50 border-emerald-500'
                    : doc.status === 'expiring'
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                    <p className="text-xs text-slate-600">Expiry: {doc.expiry}</p>
                    {doc.daysLeft !== null && doc.daysLeft < 60 && (
                      <p className="text-xs text-orange-600 font-medium mt-1">
                        Expiring in {doc.daysLeft} days
                      </p>
                    )}
                  </div>
                  {doc.status === 'valid' && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                  {doc.status === 'expiring' && <AlertCircle className="w-5 h-5 text-orange-600" />}
                  {doc.status === 'completed' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-slate-900">Payslip & Salary</h3>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>

          <div className="space-y-3 mb-4">
            <div className="p-4 bg-emerald-50 rounded-lg">
              <p className="text-sm text-slate-600">Net Salary (November 2024)</p>
              <p className="text-3xl font-bold text-emerald-600">
                ₹{salary.netSalary.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-700">Earnings</h4>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Basic Salary</span>
                <span className="font-medium text-slate-900">₹{salary.basic.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">HRA</span>
                <span className="font-medium text-slate-900">₹{salary.hra.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Conveyance</span>
                <span className="font-medium text-slate-900">
                  ₹{salary.conveyance.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Special Allowance</span>
                <span className="font-medium text-slate-900">
                  ₹{salary.specialAllowance.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">OT Earnings</span>
                <span className="font-medium text-emerald-600">
                  ₹{salary.otEarnings.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold border-t pt-2">
                <span className="text-slate-700">Gross Salary</span>
                <span className="text-slate-900">₹{salary.gross.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <h4 className="text-sm font-bold text-slate-700">Deductions</h4>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">PF</span>
                <span className="font-medium text-red-600">₹{salary.pf.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">ESI</span>
                <span className="font-medium text-red-600">₹{salary.esi.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax</span>
                <span className="font-medium text-red-600">₹{salary.tax.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-slate-900">Performance</h3>
            </div>
            <div className="text-center mb-4">
              <p className="text-5xl font-bold text-purple-600">{performance.kpiScore}</p>
              <p className="text-sm text-slate-600">KPI Score</p>
            </div>
            <div className="mb-4 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-xs font-bold text-purple-900 mb-1">Formula:</p>
              <p className="text-xs text-purple-800">
                KPI = (Attendance × 0.25) + (Productivity × 0.35) + (Quality × 0.25) + (Safety × 0.15)
              </p>
              <p className="text-xs text-purple-700 mt-1">
                = ({performance.attendance} × 0.25) + ({performance.productivity} × 0.35) + ({performance.quality} × 0.25) + ({performance.safety} × 0.15) = {performance.kpiScore}
              </p>
            </div>
            <div className="space-y-2 mb-4">
              <p className="text-xs text-slate-600">Last 6 Months Trend</p>
              <div className="flex items-end justify-between gap-1 h-24 border-b border-gray-200">
                {performance.trend.map((score, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1" style={{ flex: 1 }}>
                    <span className="text-xs font-bold text-purple-600">{score}</span>
                    <div
                      className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t"
                      style={{ height: `${(score / 100) * 80}%`, minHeight: '10px' }}
                    />
                    <span className="text-[9px] text-slate-500 mt-1">
                      {performance.monthLabels[idx]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-700">Recent Achievements</p>
              {performance.achievements.map((achievement, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-700">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-semibold text-slate-900">Tasks & Notifications</h3>
            </div>
            <div className="space-y-2">
              {notifications.map((notif, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border-l-4 ${
                    notif.type === 'warning'
                      ? 'bg-orange-50 border-orange-500'
                      : notif.type === 'success'
                      ? 'bg-emerald-50 border-emerald-500'
                      : 'bg-blue-50 border-blue-500'
                  }`}
                >
                  <p className="text-sm font-medium text-slate-900">{notif.message}</p>
                  <p className="text-xs text-slate-600 mt-1">{notif.date}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm font-bold text-slate-700 mb-2">Pending Tasks</p>
              {tasks.map((task, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded mb-2">
                  <span className="text-sm text-slate-900">{task.task}</span>
                  <span className="text-xs text-slate-600">{task.due}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Edit className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Self-Service Actions</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <button className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <Calendar className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-medium text-slate-900">Apply Leave</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
            <Clock className="w-6 h-6 text-emerald-600" />
            <span className="text-sm font-medium text-slate-900">Regularize</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <Edit className="w-6 h-6 text-purple-600" />
            <span className="text-sm font-medium text-slate-900">Update Profile</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
            <Download className="w-6 h-6 text-orange-600" />
            <span className="text-sm font-medium text-slate-900">Documents</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <span className="text-sm font-medium text-slate-900">Raise Query</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors">
            <Phone className="w-6 h-6 text-teal-600" />
            <span className="text-sm font-medium text-slate-900">Contact HR</span>
          </button>
        </div>
      </div>
    </div>
  );
}
