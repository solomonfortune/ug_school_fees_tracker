import { useMemo, useState } from "react";
import { BarChart3, Download, TrendingUp, Wallet, Users, FileText, User, Calendar, BookOpen, GraduationCap, Search, X } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Badge from "../components/ui/Badge";
import { TERMS, getClassesBySchoolType } from "../utils/constants.js";
import { formatNumber, formatShortNumber } from "../utils/helpers.js";

export default function ReportsPage({ school }) {
  const [reportType, setReportType] = useState("overview");
  const [yearFilter, setYearFilter] = useState("All");
  const [termFilter, setTermFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [studentFilter, setStudentFilter] = useState("All");
  
  // Student search state
  const [studentSearch, setStudentSearch] = useState("");
  const [studentDropdownOpen, setStudentDropdownOpen] = useState(false);

  const students = school.students || [];
  const payments = school.payments || [];
  const CLASSES = getClassesBySchoolType(school.schoolType);
  const schoolName = school.settings?.name || school.displayName || "School";
  const currency = school.settings?.currency || "UGX";

  // Active students (not completed)
  const activeStudents = useMemo(() => {
    return students.filter(s => s.status !== "completed");
  }, [students]);

  // Filtered students for search
  const searchedStudents = useMemo(() => {
    if (!studentSearch.trim()) return activeStudents;
    const query = studentSearch.toLowerCase();
    return activeStudents.filter(s =>
      s.name.toLowerCase().includes(query) ||
      (s.registrationNumber || "").toLowerCase().includes(query) ||
      s.classId.toLowerCase().includes(query)
    );
  }, [activeStudents, studentSearch]);

  // Selected student object
  const selectedStudent = useMemo(() => {
    if (studentFilter === "All") return null;
    return students.find(s => s.id === studentFilter);
  }, [students, studentFilter]);

  const years = useMemo(() => {
    const uniqueYears = [...new Set(students.map((s) => s.academicYear || "2026"))].sort();
    return ["All", ...uniqueYears];
  }, [students]);

  const filteredStudents = useMemo(() => {
    let list = [...students].filter(s => s.status !== "completed");
    
    if (yearFilter !== "All") {
      list = list.filter((s) => s.academicYear === yearFilter);
    }
    
    if (termFilter !== "All") {
      list = list.filter((s) => s.term === termFilter);
    }
    
    if (classFilter !== "All") {
      list = list.filter((s) => s.classId === classFilter);
    }

    if (studentFilter !== "All") {
      list = list.filter((s) => s.id === studentFilter);
    }
    
    return list;
  }, [students, yearFilter, termFilter, classFilter, studentFilter]);

  const filteredPayments = useMemo(() => {
    const studentIds = new Set(filteredStudents.map((s) => s.id));
    let filtered = payments.filter((p) => studentIds.has(p.studentId));
    
    if (termFilter !== "All") {
      filtered = filtered.filter(p => p.term === termFilter);
    }
    
    return filtered;
  }, [payments, filteredStudents, termFilter]);

  // Statistics
  const totalCollected = filteredStudents.reduce((s, st) => s + (st.feesPaid || 0), 0);
  const totalRequired = filteredStudents.reduce((s, st) => s + (st.feesRequired || 0), 0);
  const outstanding = totalRequired - totalCollected;
  const collectionRate = totalRequired > 0 ? ((totalCollected / totalRequired) * 100).toFixed(1) : 0;
  const paidStudents = filteredStudents.filter((s) => (s.feesPaid || 0) >= (s.feesRequired || 0)).length;
  const unpaidStudents = filteredStudents.length - paidStudents;

  // Payment by term data
  const paymentsByTerm = useMemo(() => {
    const data = {};
    TERMS.forEach((t) => {
      data[t] = filteredStudents
        .filter((s) => s.term === t)
        .reduce((s, st) => s + (st.feesPaid || 0), 0);
    });
    return Object.entries(data)
      .filter(([, v]) => v > 0)
      .map(([term, total]) => ({ term, total }));
  }, [filteredStudents]);

  const maxTermAmount = Math.max(...paymentsByTerm.map((x) => x.total), 1);

  // Report type options
  const reportTypes = [
    { id: "overview", label: "Overview", icon: BarChart3, desc: "General school fees overview" },
    { id: "student", label: "Student Report", icon: User, desc: "Individual student fee history" },
    { id: "class", label: "Class Report", icon: BookOpen, desc: "Fees by class" },
    { id: "term", label: "Term Report", icon: Calendar, desc: "Fees by term" },
    { id: "year", label: "Annual Report", icon: GraduationCap, desc: "Full year summary" },
  ];

  const getReportTitle = () => {
    switch (reportType) {
      case "student":
        return selectedStudent ? `Student Report: ${selectedStudent.name}` : "Student Report";
      case "class":
        return classFilter !== "All" ? `Class Report: ${classFilter}` : "Class Report";
      case "term":
        return termFilter !== "All" ? `Term Report: ${termFilter} ${yearFilter !== "All" ? yearFilter : ""}` : "Term Report";
      case "year":
        return yearFilter !== "All" ? `Annual Report: ${yearFilter}` : "Annual Report";
      default:
        return "School Fees Overview";
    }
  };

  const getFilterDescription = () => {
    const parts = [];
    if (yearFilter !== "All") parts.push(`Year: ${yearFilter}`);
    if (termFilter !== "All") parts.push(`Term: ${termFilter}`);
    if (classFilter !== "All") parts.push(`Class: ${classFilter}`);
    if (selectedStudent) parts.push(`Student: ${selectedStudent.name}`);
    return parts.length > 0 ? parts.join(" | ") : "All Records";
  };

  const stats = [
    { label: "Total Students", value: filteredStudents.length, icon: Users, bg: "var(--b50)", clr: "var(--b500)" },
    { label: "Collected", value: formatShortNumber(totalCollected), icon: Wallet, bg: "var(--g50)", clr: "var(--g700)" },
    { label: "Outstanding", value: formatShortNumber(outstanding), icon: TrendingUp, bg: "var(--a50)", clr: "var(--a500)" },
    { label: "Collection Rate", value: collectionRate + "%", icon: BarChart3, bg: "var(--g50)", clr: "var(--g600)" }
  ];

  // Handle student selection
  const handleStudentSelect = (studentId) => {
    setStudentFilter(studentId);
    setStudentSearch("");
    setStudentDropdownOpen(false);
  };

  const clearStudentSelection = () => {
    setStudentFilter("All");
    setStudentSearch("");
  };

  // Report type change handler
  const handleReportTypeChange = (type) => {
    setReportType(type);
    setStudentSearch("");
    setStudentDropdownOpen(false);
    if (type === "student") {
      setClassFilter("All");
      setTermFilter("All");
      setYearFilter("All");
    } else if (type === "class") {
      setStudentFilter("All");
      setTermFilter("All");
    } else if (type === "term") {
      setStudentFilter("All");
      setClassFilter("All");
    } else if (type === "year") {
      setStudentFilter("All");
      setTermFilter("All");
      setClassFilter("All");
    } else {
      setStudentFilter("All");
    }
  };

  const exportPDF = () => {
    const schoolEmail = school.settings?.email || "";
    const schoolPhone = school.settings?.phone || "";
    const schoolAddress = school.settings?.address || "";
    const schoolDistrict = school.settings?.district || "";
    const schoolCountry = school.settings?.country || "";
    const schoolType = school.schoolType || "School";
    const generatedDate = new Date().toLocaleDateString('en-US', { 
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });
    const generatedTime = new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', minute: '2-digit' 
    });

    const reportTitle = getReportTitle();
    const filterInfo = getFilterDescription();

    // Get student payments for student report
    const studentPayments = selectedStudent 
      ? payments.filter(p => p.studentId === selectedStudent.id).sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date))
      : [];

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${reportTitle} - ${schoolName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1e293b; line-height: 1.5; background: #fff; }
    .page { max-width: 800px; margin: 0 auto; padding: 40px; }
    .header { background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; }
    .header-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
    .school-name { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
    .school-type { font-size: 14px; opacity: 0.9; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; display: inline-block; }
    .report-title { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.9; text-align: right; }
    .report-subtitle { font-size: 18px; font-weight: 600; text-align: right; margin-top: 4px; }
    .report-date { font-size: 12px; opacity: 0.8; text-align: right; margin-top: 8px; }
    .school-details { display: flex; gap: 24px; flex-wrap: wrap; font-size: 13px; opacity: 0.95; }
    .school-details span { display: flex; align-items: center; gap: 6px; }
    .filter-badge { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; padding: 10px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 24px; }
    .filter-badge strong { color: #14532d; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 30px; }
    .stat-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center; }
    .stat-value { font-size: 24px; font-weight: 700; color: #059669; margin-bottom: 4px; }
    .stat-label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .section { margin-bottom: 30px; }
    .section-title { font-size: 16px; font-weight: 700; color: #0f172a; padding-bottom: 10px; border-bottom: 2px solid #059669; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { background: #f1f5f9; color: #475569; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; font-size: 10px; padding: 12px 10px; text-align: left; border-bottom: 2px solid #e2e8f0; }
    th.right { text-align: right; }
    th.center { text-align: center; }
    td { padding: 10px; border-bottom: 1px solid #f1f5f9; color: #334155; }
    td.right { text-align: right; }
    td.center { text-align: center; }
    tr:nth-child(even) { background: #fafafa; }
    .amount-positive { color: #059669; font-weight: 600; }
    .amount-negative { color: #dc2626; font-weight: 600; }
    .status-badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
    .status-paid { background: #dcfce7; color: #166534; }
    .status-unpaid { background: #fee2e2; color: #991b1b; }
    .summary-box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 20px; }
    .summary-item { text-align: center; }
    .summary-value { font-size: 20px; font-weight: 700; color: #0f172a; }
    .summary-label { font-size: 11px; color: #64748b; margin-top: 4px; }
    .student-profile { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 24px; }
    .student-name { font-size: 22px; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
    .student-details { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 16px; }
    .student-detail { text-align: center; padding: 12px; background: white; border-radius: 8px; }
    .student-detail-value { font-size: 16px; font-weight: 700; color: #059669; }
    .student-detail-label { font-size: 10px; color: #64748b; text-transform: uppercase; margin-top: 4px; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 11px; }
    .footer-brand { font-weight: 600; color: #059669; }
    @media print {
      body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .page { padding: 20px; }
      .header { background: #059669 !important; -webkit-print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div class="header-top">
        <div>
          <div class="school-name">${schoolName}</div>
          <div class="school-type">${schoolType}</div>
        </div>
        <div>
          <div class="report-title">📊 ${reportType === "overview" ? "School Fees Report" : reportType.charAt(0).toUpperCase() + reportType.slice(1) + " Report"}</div>
          <div class="report-subtitle">${reportTitle}</div>
          <div class="report-date">${generatedDate}<br/>${generatedTime}</div>
        </div>
      </div>
      <div class="school-details">
        ${schoolEmail ? `<span>✉️ ${schoolEmail}</span>` : ''}
        ${schoolPhone ? `<span>📞 ${schoolPhone}</span>` : ''}
        ${schoolAddress || schoolDistrict || schoolCountry ? `<span>📍 ${[schoolAddress, schoolDistrict, schoolCountry].filter(Boolean).join(', ')}</span>` : ''}
      </div>
    </div>

    <div class="filter-badge">
      <strong>Report Filters:</strong> ${filterInfo}
    </div>

    ${reportType === "student" && selectedStudent ? `
    <div class="student-profile">
      <div class="student-name">👤 ${selectedStudent.name}</div>
      <div style="color: #64748b; font-size: 13px;">
        ${selectedStudent.registrationNumber ? `Reg: ${selectedStudent.registrationNumber} • ` : ''}
        ${selectedStudent.classId} • ${selectedStudent.term} ${selectedStudent.academicYear}
      </div>
      <div class="student-details">
        <div class="student-detail">
          <div class="student-detail-value">${formatNumber(selectedStudent.feesRequired)}</div>
          <div class="student-detail-label">Fees Required (${currency})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: #059669;">${formatNumber(selectedStudent.feesPaid)}</div>
          <div class="student-detail-label">Amount Paid (${currency})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: ${(selectedStudent.feesRequired - selectedStudent.feesPaid) <= 0 ? '#059669' : '#dc2626'};">
            ${formatNumber((selectedStudent.feesRequired || 0) - (selectedStudent.feesPaid || 0))}
          </div>
          <div class="student-detail-label">Balance (${currency})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value">${selectedStudent.feesRequired > 0 ? ((selectedStudent.feesPaid / selectedStudent.feesRequired) * 100).toFixed(0) : 0}%</div>
          <div class="student-detail-label">Payment Progress</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">💳 Payment History</div>
      ${studentPayments.length > 0 ? `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Term</th>
            <th>Method</th>
            <th class="right">Amount (${currency})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${studentPayments.map(p => `
            <tr>
              <td>${new Date(p.createdAt || p.date).toLocaleDateString()}</td>
              <td>${p.term}</td>
              <td>${p.method}</td>
              <td class="right amount-positive">${formatNumber(p.amount)}</td>
              <td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:10px;">${p.receiptNumber}</code></td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr style="background: #f0fdf4; font-weight: 600;">
            <td colspan="3" style="text-align: right; padding-right: 20px;">Total Paid:</td>
            <td class="right amount-positive">${formatNumber(studentPayments.reduce((sum, p) => sum + p.amount, 0))}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      ` : '<p style="text-align:center;color:#94a3b8;padding:20px;">No payment history found for this student.</p>'}
    </div>
    ` : `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">${filteredStudents.length}</div>
        <div class="stat-label">Total Students</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${formatNumber(totalCollected)}</div>
        <div class="stat-label">Collected (${currency})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${formatNumber(outstanding)}</div>
        <div class="stat-label">Outstanding (${currency})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${collectionRate}%</div>
        <div class="stat-label">Collection Rate</div>
      </div>
    </div>

    ${paymentsByTerm.length > 0 ? `
    <div class="section">
      <div class="section-title">💰 Payments by Term</div>
      <div class="summary-box">
        ${paymentsByTerm.map(item => `
          <div class="summary-item">
            <div class="summary-value">${formatNumber(item.total)}</div>
            <div class="summary-label">${item.term}</div>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div class="section">
      <div class="section-title">📈 Payment Status Summary</div>
      <div class="summary-box">
        <div class="summary-item">
          <div class="summary-value" style="color: #059669;">${paidStudents}</div>
          <div class="summary-label">Fully Paid Students</div>
        </div>
        <div class="summary-item">
          <div class="summary-value" style="color: #dc2626;">${unpaidStudents}</div>
          <div class="summary-label">Outstanding Students</div>
        </div>
        <div class="summary-item">
          <div class="summary-value">${filteredStudents.length > 0 ? ((paidStudents / filteredStudents.length) * 100).toFixed(0) : 0}%</div>
          <div class="summary-label">Payment Completion</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">👥 Student Fee Summary</div>
      ${filteredStudents.length > 0 ? `
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Class</th>
            <th>Term</th>
            <th class="right">Required (${currency})</th>
            <th class="right">Paid (${currency})</th>
            <th class="right">Balance (${currency})</th>
            <th class="center">Status</th>
          </tr>
        </thead>
        <tbody>
          ${filteredStudents.map(s => {
            const balance = (s.feesRequired || 0) - (s.feesPaid || 0);
            const isPaid = balance <= 0;
            return `
              <tr>
                <td><strong>${s.name}</strong>${s.registrationNumber ? `<br/><small style="color:#94a3b8;">${s.registrationNumber}</small>` : ''}</td>
                <td>${s.classId}</td>
                <td>${s.term} ${s.academicYear}</td>
                <td class="right">${formatNumber(s.feesRequired)}</td>
                <td class="right amount-positive">${formatNumber(s.feesPaid)}</td>
                <td class="right ${isPaid ? 'amount-positive' : 'amount-negative'}">${formatNumber(balance)}</td>
                <td class="center"><span class="status-badge ${isPaid ? 'status-paid' : 'status-unpaid'}">${isPaid ? 'Paid' : 'Unpaid'}</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
      ` : '<p style="text-align:center;color:#94a3b8;padding:20px;">No students found.</p>'}
    </div>

    <div class="section">
      <div class="section-title">📋 Recent Payment History</div>
      ${filteredPayments.length > 0 ? `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Class</th>
            <th>Method</th>
            <th class="right">Amount (${currency})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${[...filteredPayments]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 30)
            .map(p => {
              const student = students.find(s => s.id === p.studentId);
              return `
                <tr>
                  <td>${new Date(p.createdAt || p.date).toLocaleDateString()}</td>
                  <td>${student?.name || p.studentName || 'Unknown'}</td>
                  <td>${student?.classId || '-'}</td>
                  <td>${p.method}</td>
                  <td class="right amount-positive">${formatNumber(p.amount)}</td>
                  <td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:10px;">${p.receiptNumber}</code></td>
                </tr>
              `;
            }).join('')}
        </tbody>
      </table>
      ${filteredPayments.length > 30 ? `<p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:10px;">Showing 30 of ${filteredPayments.length} payments</p>` : ''}
      ` : '<p style="text-align:center;color:#94a3b8;padding:20px;">No payment history found.</p>'}
    </div>
    `}

    <div class="footer">
      <p>Generated by <span class="footer-brand">myFeesTracker</span> • ${generatedDate} at ${generatedTime}</p>
      <p style="margin-top:4px;">© ${new Date().getFullYear()} Geowise Media. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
    `.trim();

    const win = window.open("", "_blank");
    if (win) {
      win.document.write(htmlContent);
      win.document.close();
      setTimeout(() => win.print(), 500);
    }
  };

  const selectStyle = {
    width: "100%",
    padding: "9px 12px",
    border: "1.5px solid var(--s200)",
    borderRadius: 9,
    fontSize: 13,
    color: "var(--s800)",
    background: "#fff",
    outline: "none",
    fontFamily: "var(--font)",
    cursor: "pointer",
    marginTop: 6
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Report Type Selector */}
      <div className="ai ai-0" style={{ background: "#fff", padding: 18, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: "var(--s800)" }}>Report Type</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {reportTypes.map((type) => {
            const isActive = reportType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => handleReportTypeChange(type.id)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  padding: "16px 12px",
                  borderRadius: 12,
                  border: isActive ? "2px solid var(--g500)" : "1.5px solid var(--s200)",
                  background: isActive ? "var(--g50)" : "#fff",
                  cursor: "pointer",
                  transition: "all .2s"
                }}
              >
                <type.icon size={22} color={isActive ? "var(--g600)" : "var(--s400)"} />
                <span style={{ fontSize: 12, fontWeight: 600, color: isActive ? "var(--g700)" : "var(--s600)" }}>{type.label}</span>
                <span style={{ fontSize: 10, color: "var(--s400)", textAlign: "center" }}>{type.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Panel */}
      <div className="ai ai-1" style={{ background: "#fff", padding: 18, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)", overflow: "visible", position: "relative", zIndex: 100  }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: "var(--s800)" }}>Filters</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14 }}>
          
          {/* Student Search - Only for Student Report */}
          {reportType === "student" && (
            <div style={{ position: "relative", gridColumn: "span 2", zIndex: 200 }}>
              <Label>Search Student *</Label>
              
              {/* Show selected student or search box */}
              {selectedStudent ? (
                <div
                  style={{
                    ...selectStyle,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "var(--g50)",
                    borderColor: "var(--g300)"
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 600, color: "var(--s800)" }}>{selectedStudent.name}</span>
                    <span style={{ marginLeft: 8, fontSize: 12, color: "var(--s500)" }}>({selectedStudent.classId})</span>
                  </div>
                  <button
                    onClick={clearStudentSelection}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--s400)",
                      padding: 2,
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div style={{ position: "relative" }}>
                  <Search 
                    size={16} 
                    style={{ 
                      position: "absolute", 
                      left: 12, 
                      top: "50%", 
                      transform: "translateY(-50%)", 
                      color: "var(--s400)",
                      marginTop: 3
                    }} 
                  />
                  <input
                    type="text"
                    placeholder="Type to search students..."
                    value={studentSearch}
                    onChange={(e) => {
                      setStudentSearch(e.target.value);
                      setStudentDropdownOpen(true);
                    }}
                    onFocus={() => setStudentDropdownOpen(true)}
                    style={{
                      ...selectStyle,
                      paddingLeft: 38
                    }}
                  />
                  
                  {/* Dropdown - Now positioned correctly */}
                  {studentDropdownOpen && (
                    <div
                      className="autocomplete-dropdown"
                      style={{
                        position: "absolute",
                        top: "calc(100% + 4px)",
                        left: 0,
                        right: 0,
                        background: "#fff",
                        border: "1.5px solid var(--s200)",
                        borderRadius: 9,
                        maxHeight: 320,
                        overflowY: "auto",
                        zIndex: 9999,
                        boxShadow: "0 10px 40px rgba(0,0,0,0.2)"
                      }}
                    >
                      {searchedStudents.length > 0 ? (
                        searchedStudents.map((student) => (
                          <div
                            key={student.id}
                            onClick={() => handleStudentSelect(student.id)}
                            style={{
                              padding: "12px 14px",
                              cursor: "pointer",
                              borderBottom: "1px solid var(--s100)",
                              transition: "background .15s",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between"
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = "var(--g50)"}
                            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                          >
                            <div>
                              <p style={{ fontWeight: 600, color: "var(--s800)", fontSize: 13 }}>{student.name}</p>
                              <p style={{ fontSize: 11, color: "var(--s500)", marginTop: 2 }}>
                                {student.registrationNumber ? `${student.registrationNumber} • ` : ""}{student.classId} • {student.term} {student.academicYear}
                              </p>
                            </div>
                            <span style={{
                              fontSize: 11,
                              fontWeight: 600,
                              padding: "3px 8px",
                              borderRadius: 6,
                              background: "var(--g100)",
                              color: "var(--g700)"
                            }}>
                              {student.classId}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div style={{ padding: "20px 14px", textAlign: "center", color: "var(--s400)", fontSize: 13 }}>
                          {studentSearch ? `No students found matching "${studentSearch}"` : "Type to search students"}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
              
              {/* Click outside overlay to close dropdown */}
              {studentDropdownOpen && !selectedStudent && (
                <div
                  style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 9998,
                    background: "transparent"
                  }}
                  onClick={() => setStudentDropdownOpen(false)}
                />
              )}
            </div>
          )}

          {/* Year Filter */}
          {(reportType !== "student" || selectedStudent) && (
            <div>
              <Label>Year {reportType === "year" ? "*" : ""}</Label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                style={selectStyle}
              >
                {reportType === "year" ? (
                  years.filter(y => y !== "All").map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))
                ) : (
                  years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))
                )}
              </select>
            </div>
          )}

          {/* Term Filter */}
          {reportType !== "student" && reportType !== "year" && (
            <div>
              <Label>Term {reportType === "term" ? "*" : ""}</Label>
              <select
                value={termFilter}
                onChange={(e) => setTermFilter(e.target.value)}
                style={selectStyle}
              >
                {reportType === "term" ? (
                  TERMS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))
                ) : (
                  <>
                    <option value="All">All</option>
                    {TERMS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </>
                )}
              </select>
            </div>
          )}

          {/* Class Filter */}
          {reportType !== "student" && (
            <div>
              <Label>Class {reportType === "class" ? "*" : ""}</Label>
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                style={selectStyle}
              >
                {reportType === "class" ? (
                  CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))
                ) : (
                  <>
                    <option value="All">All</option>
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </>
                )}
              </select>
            </div>
          )}

          {/* Export Button */}
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <Button 
              variant="primary" 
              onClick={exportPDF} 
              style={{ width: "100%", justifyContent: "center" }}
              disabled={reportType === "student" && !selectedStudent}
            >
              <FileText size={15} /> Export PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {stats.map((stat, i) => (
          <div
            key={i}
            className="ai ai-2"
            style={{
              background: "#fff",
              padding: 18,
              borderRadius: "var(--rl)",
              boxShadow: "var(--sh-sm)",
              display: "flex",
              alignItems: "center",
              gap: 14
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: stat.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <stat.icon size={20} color={stat.clr} />
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--s500)", fontWeight: 500, marginBottom: 2 }}>{stat.label}</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: "var(--s900)" }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Payments by Term Chart */}
        <div className="ai ai-3" style={{ background: "#fff", padding: 20, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: "var(--s800)" }}>Payments by Term</h3>
          {paymentsByTerm.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {paymentsByTerm.map((item) => (
                <div key={item.term}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: "var(--s600)" }}>{item.term}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--s800)" }}>{formatNumber(item.total)}</span>
                  </div>
                  <div style={{ height: 8, background: "var(--s100)", borderRadius: 4, overflow: "hidden" }}>
                    <div
                      style={{
                        height: "100%",
                        background: "var(--g600)",
                        width: `${(item.total / maxTermAmount) * 100}%`,
                        transition: "width 0.3s"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13, color: "var(--s500)", textAlign: "center", padding: "20px 0" }}>No data available</p>
          )}
        </div>

        {/* Payment Status Donut Chart */}
        <div className="ai ai-4" style={{ background: "#fff", padding: 20, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: "var(--s800)" }}>Payment Status</h3>
          {filteredStudents.length > 0 ? (
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <svg width="140" height="140" viewBox="0 0 140 140" style={{ marginBottom: 16 }}>
                  <circle cx="70" cy="70" r="60" fill="none" stroke="var(--s100)" strokeWidth="20" />
                  <circle
                    cx="70"
                    cy="70"
                    r="60"
                    fill="none"
                    stroke="var(--g600)"
                    strokeWidth="20"
                    strokeDasharray={`${(paidStudents / filteredStudents.length) * 376.99} 376.99`}
                    strokeLinecap="round"
                  />
                  <text x="70" y="75" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--s800)">
                    {paidStudents}
                  </text>
                </svg>
                <p style={{ fontSize: 12, color: "var(--s600)", textAlign: "center" }}>Fully Paid</p>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <div style={{ width: 12, height: 12, background: "var(--g600)", borderRadius: 2 }} />
                    <span style={{ fontSize: 12, color: "var(--s600)" }}>Paid</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--s800)" }}>
                    {paidStudents} ({((paidStudents / filteredStudents.length) * 100).toFixed(0)}%)
                  </p>
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <div style={{ width: 12, height: 12, background: "var(--r500)", borderRadius: 2 }} />
                    <span style={{ fontSize: 12, color: "var(--s600)" }}>Outstanding</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--s800)" }}>
                    {unpaidStudents} ({((unpaidStudents / filteredStudents.length) * 100).toFixed(0)}%)
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 13, color: "var(--s500)", textAlign: "center", padding: "40px 0" }}>No data available</p>
          )}
        </div>
      </div>

      {/* Student Fee Summary Table */}
      <div className="ai ai-5" style={{ background: "#fff", padding: 20, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: "var(--s800)" }}>Student Fee Summary</h3>
        {filteredStudents.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid var(--s100)" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Name</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Class</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Term</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 600, color: "var(--s600)" }}>Required</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 600, color: "var(--s600)" }}>Paid</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 600, color: "var(--s600)" }}>Balance</th>
                  <th style={{ padding: "10px 12px", textAlign: "center", fontWeight: 600, color: "var(--s600)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => {
                  const balance = (student.feesRequired || 0) - (student.feesPaid || 0);
                  const isPaid = balance <= 0;
                  return (
                    <tr key={student.id} style={{ borderBottom: "1px solid var(--s50)" }}>
                      <td style={{ padding: "10px 12px", color: "var(--s800)" }}>{student.name}</td>
                      <td style={{ padding: "10px 12px", color: "var(--s600)" }}>{student.classId}</td>
                      <td style={{ padding: "10px 12px", color: "var(--s600)" }}>{student.term}</td>
                      <td style={{ padding: "10px 12px", textAlign: "right", color: "var(--s800)", fontWeight: 500 }}>
                        {formatNumber(student.feesRequired)}
                      </td>
                      <td style={{ padding: "10px 12px", textAlign: "right", color: "var(--g700)", fontWeight: 500 }}>
                        {formatNumber(student.feesPaid)}
                      </td>
                      <td style={{ padding: "10px 12px", textAlign: "right", color: isPaid ? "var(--g600)" : "var(--r500)", fontWeight: 500 }}>
                        {formatNumber(balance)}
                      </td>
                      <td style={{ padding: "10px 12px", textAlign: "center" }}>
                        <Badge type={isPaid ? "green" : "red"}>{isPaid ? "Paid" : "Outstanding"}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ fontSize: 13, color: "var(--s500)", textAlign: "center", padding: "30px" }}>
            {reportType === "student" && !selectedStudent 
              ? "Please search and select a student to view their report." 
              : "No students match the selected filters."}
          </p>
        )}
      </div>

      {/* Payment History Table */}
      <div className="ai ai-6" style={{ background: "#fff", padding: 20, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: "var(--s800)" }}>Payment History</h3>
        {filteredPayments.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid var(--s100)" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Date</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Student</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Term</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Method</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 600, color: "var(--s600)" }}>Amount</th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--s600)" }}>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {[...filteredPayments]
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((payment) => {
                    const student = students.find((s) => s.id === payment.studentId);
                    return (
                      <tr key={payment.id} style={{ borderBottom: "1px solid var(--s50)" }}>
                        <td style={{ padding: "10px 12px", color: "var(--s600)" }}>
                          {new Date(payment.createdAt || payment.date).toLocaleDateString()}
                        </td>
                        <td style={{ padding: "10px 12px", color: "var(--s800)" }}>{student?.name || payment.studentName || "Unknown"}</td>
                        <td style={{ padding: "10px 12px", color: "var(--s600)" }}>{payment.term}</td>
                        <td style={{ padding: "10px 12px", color: "var(--s600)" }}>{payment.method}</td>
                        <td style={{ padding: "10px 12px", textAlign: "right", color: "var(--g700)", fontWeight: 500 }}>
                          {formatNumber(payment.amount)}
                        </td>
                        <td style={{ padding: "10px 12px", fontSize: 12, color: "var(--s500)", fontFamily: "var(--mono)" }}>
                          {payment.receiptNumber}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ fontSize: 13, color: "var(--s500)", textAlign: "center", padding: "30px" }}>No payment history available.</p>
        )}
      </div>
    </div>
  );
}