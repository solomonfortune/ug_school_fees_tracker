import { useState, useMemo } from "react";
import { Search, Plus, X, AlertTriangle, DollarSign, Loader2 } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Badge from "../components/ui/Badge";
import Toast from "../components/ui/Toast";
import ErrorBox from "../components/ui/ErrorBox";
import InfoBox from "../components/ui/InfoBox";
import Avatar from "../components/ui/Avatar";
import { METHODS, TERMS } from "../utils/constants.js";
import { formatNumber, generateReceipt } from "../utils/helpers.js";
import { addPayment } from "../utils/firebase";

export default function PaymentsPage({ school, schoolKey, refresh }) {
  const [search, setSearch] = useState("");
  const [methodF, setMethodF] = useState("All");
  const [termF, setTermF] = useState("All");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    amount: "",
    method: "Mobile Money",
    term: "Term 1",
    date: new Date().toISOString().split("T")[0]
  });
  const [formErr, setFormErr] = useState("");

  const students = school.students || [];
  const payments = school.payments || [];

  // Filter students based on search for autocomplete
  const filteredSuggestions = useMemo(() => {
    if (!search.trim() || modal?.mode !== "payment") return [];
    const q = search.toLowerCase();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.registrationNumber || "").toLowerCase().includes(q)
    );
  }, [search, students, modal]);

  // Update suggestions when filtered students change
  useMemo(() => {
    setSuggestions(filteredSuggestions);
  }, [filteredSuggestions]);

  // Calculate total collected amount
  const totalCollected = useMemo(() => {
    return payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  }, [payments]);

  // Filter payments table
  const filteredPayments = useMemo(() => {
    let list = [...payments].sort((a, b) => new Date(b.date) - new Date(a.date));
    if (methodF !== "All") list = list.filter((p) => p.method === methodF);
    if (termF !== "All") list = list.filter((p) => p.term === termF);
    return list;
  }, [payments, methodF, termF]);

  const openPaymentModal = () => {
    setSearch("");
    setSelectedStudent(null);
    setSuggestions([]);
    setForm({
      amount: "",
      method: "Mobile Money",
      term: "Term 1",
      date: new Date().toISOString().split("T")[0]
    });
    setFormErr("");
    setModal({ mode: "payment" });
  };

  const selectStudent = (student) => {
    setSelectedStudent(student);
    setSearch(student.name);
    setSuggestions([]);
  };

  const savePayment = async () => {
    if (!selectedStudent) return setFormErr("Please select a student.");
    if (!form.amount || Number(form.amount) <= 0) return setFormErr("Amount must be greater than zero.");

    const balance = (selectedStudent.feesRequired || 0) - (selectedStudent.feesPaid || 0);
    const payAmount = Number(form.amount);

    if (payAmount > balance) {
      return setFormErr(`Amount exceeds balance. Maximum you can record: ${formatNumber(balance)}`);
    }

    setLoading(true);
    setFormErr("");

    const receipt = generateReceipt();
    const payment = {
      receiptNumber: receipt,
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      amount: payAmount,
      method: form.method,
      term: form.term,
      date: form.date
    };

    const newFeesPaid = (selectedStudent.feesPaid || 0) + payAmount;
    
    const result = await addPayment(schoolKey, payment, selectedStudent.id, newFeesPaid);
    setLoading(false);

    if (result.success) {
      setToast({ msg: `Payment recorded. Receipt: ${receipt}`, type: "success" });
      setModal(null);
      refresh();
    } else {
      setFormErr(result.error || "Failed to record payment.");
    }
  };

  const fmt = (n) => formatNumber(n);

  const ss = {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid var(--s200)",
    borderRadius: 9,
    fontSize: 13.5,
    color: "var(--s800)",
    background: "#fff",
    outline: "none",
    fontFamily: "var(--font)",
    transition: "all .2s"
  };

  const TH = ({ children, right }) => (
    <th
      style={{
        padding: "11px 16px",
        textAlign: right ? "right" : "left",
        fontSize: 10.5,
        fontWeight: 600,
        color: "var(--s400)",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        background: "var(--s50)",
        borderBottom: "1px solid var(--s200)",
        whiteSpace: "nowrap"
      }}
    >
      {children}
    </th>
  );

  const TD = ({ children, style = {} }) => (
    <td style={{ padding: "12px 16px", borderBottom: "1px solid var(--s100)", color: "var(--s600)", fontSize: 13, ...style }}>
      {children}
    </td>
  );

  const getStudentById = (id) => students.find((s) => s.id === id);

  return (
    <div>
      {/* Total Collected Card */}
      <div
        className="ai"
        style={{
          background: "linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",
          borderRadius: "var(--rl)",
          padding: "24px",
          marginBottom: 24,
          color: "#fff",
          boxShadow: "0 4px 20px rgba(22,163,74,.25)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: 12.5, opacity: 0.9, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Total Collected</p>
            <p style={{ fontSize: 32, fontWeight: 700 }}>{fmt(totalCollected)} UGX</p>
            <p style={{ fontSize: 11.5, opacity: 0.85, marginTop: 6 }}>From {payments.length} payment{payments.length !== 1 ? "s" : ""}</p>
          </div>
          <DollarSign size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>

      {/* Filters and Record Button */}
      <div className="ai" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 200px", maxWidth: 310 }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--s400)" }} />
          <Input style={{ paddingLeft: 36 }} placeholder="Search receipt or student" value={modal ? "" : search} onChange={(e) => !modal && setSearch(e.target.value)} disabled={modal !== null} />
        </div>
        <select className="inp" style={{ ...ss, width: 145 }} value={methodF} onChange={(e) => setMethodF(e.target.value)} disabled={modal !== null}>
          <option value="All">All Methods</option>
          {METHODS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select className="inp" style={{ ...ss, width: 125 }} value={termF} onChange={(e) => setTermF(e.target.value)} disabled={modal !== null}>
          <option value="All">All Terms</option>
          {TERMS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <Button variant="primary" onClick={openPaymentModal}>
          <Plus size={15} /> Record Payment
        </Button>
      </div>

      {/* Payments Table */}
      <div className="ai ai-1" style={{ borderRadius: "var(--rl)", border: "1px solid var(--s200)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>Receipt</TH>
              <TH>Student</TH>
              <TH>Term</TH>
              <TH>Method</TH>
              <TH>Date</TH>
              <TH right>Amount</TH>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((p) => {
              const student = getStudentById(p.studentId);
              return (
                <tr key={p.id} className="trow" style={{ transition: "background .15s" }}>
                  <TD>
                    <span style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--s800)", fontSize: 12 }}>{p.receiptNumber}</span>
                  </TD>
                  <TD>
                    <p style={{ fontWeight: 600, color: "var(--s900)", fontSize: 13 }}>{p.studentName}</p>
                    <p style={{ fontSize: 11, color: "var(--s400)", marginTop: 1 }}>{student?.classId || "—"}</p>
                  </TD>
                  <TD>{p.term}</TD>
                  <TD>
                    <Badge type="gray">{p.method}</Badge>
                  </TD>
                  <TD>{p.date}</TD>
                  <TD style={{ textAlign: "right", fontWeight: 700, color: "var(--g700)", fontSize: 13.5 }}>{fmt(p.amount)}</TD>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredPayments.length === 0 && (
          <div style={{ textAlign: "center", padding: 44, color: "var(--s400)", fontSize: 13 }}>
            {payments.length === 0 ? "No payments yet. Click Record Payment to get started." : "No payments match your filters."}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {modal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,23,42,.42)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20
          }}
          onClick={() => !loading && setModal(null)}
        >
          <div
            className="modal-a"
            style={{
              background: "#fff",
              borderRadius: "var(--rxl)",
              width: "100%",
              maxWidth: 520,
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 24px 60px rgba(0,0,0,.2)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Record Payment</p>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setModal(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>

            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}

              {/* Student Search & Selection */}
              <div style={{ marginBottom: 18 }}>
                <Label>Select Student *</Label>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "relative" }}>
                    <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--s400)" }} />
                    <Input
                      style={{ paddingLeft: 36 }}
                      placeholder="Search by name or reg. number"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setSelectedStudent(null);
                        setFormErr("");
                      }}
                      autoComplete="off"
                      disabled={loading}
                    />
                  </div>

                  {/* Autocomplete Suggestions */}
                  {suggestions.length > 0 && (
                    <div
                      className="autocomplete-dropdown"
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        right: 0,
                        background: "#fff",
                        border: "1.5px solid var(--s200)",
                        borderTop: "none",
                        borderBottomLeftRadius: 9,
                        borderBottomRightRadius: 9,
                        maxHeight: 240,
                        overflowY: "auto",
                        zIndex: 10
                      }}
                    >
                      {suggestions.map((s) => {
                        const bal = (s.feesRequired || 0) - (s.feesPaid || 0);
                        return (
                          <div
                            key={s.id}
                            onClick={() => selectStudent(s)}
                            style={{
                              padding: "11px 14px",
                              borderBottom: "1px solid var(--s100)",
                              cursor: "pointer",
                              transition: "background .15s",
                              background: selectedStudent?.id === s.id ? "var(--s50)" : "transparent"
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--s50)")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = selectedStudent?.id === s.id ? "var(--s50)" : "transparent")}
                          >
                            <p style={{ fontWeight: 600, color: "var(--s900)", fontSize: 13 }}>{s.name}</p>
                            <p style={{ fontSize: 11, color: "var(--s400)", marginTop: 2, fontFamily: "var(--mono)" }}>Reg: {s.registrationNumber || "N/A"} • Class: {s.classId} • Balance: {fmt(bal)}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Selected Student Fee Details */}
              {selectedStudent && (
                <div
                  style={{
                    background: "var(--g50)",
                    border: "1.5px solid var(--g200)",
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 18
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <Avatar letter={selectedStudent.name.charAt(0)} size={36} />
                    <div>
                      <p style={{ fontWeight: 600, color: "var(--s900)", fontSize: 13.5 }}>{selectedStudent.name}</p>
                      <p style={{ fontSize: 11, color: "var(--s500)", marginTop: 2 }}>{selectedStudent.classId}</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                    <div style={{ background: "#fff", padding: 10, borderRadius: 7 }}>
                      <p style={{ fontSize: 10, color: "var(--s400)", textTransform: "uppercase", fontWeight: 600, marginBottom: 4, letterSpacing: 0.3 }}>Required</p>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s900)" }}>{fmt(selectedStudent.feesRequired || 0)}</p>
                    </div>
                    <div style={{ background: "#fff", padding: 10, borderRadius: 7 }}>
                      <p style={{ fontSize: 10, color: "var(--s400)", textTransform: "uppercase", fontWeight: 600, marginBottom: 4, letterSpacing: 0.3 }}>Paid</p>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--g700)" }}>{fmt(selectedStudent.feesPaid || 0)}</p>
                    </div>
                    <div style={{ background: "#fff", padding: 10, borderRadius: 7 }}>
                      <p style={{ fontSize: 10, color: "var(--s400)", textTransform: "uppercase", fontWeight: 600, marginBottom: 4, letterSpacing: 0.3 }}>Balance</p>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--r500)" }}>
                        {fmt((selectedStudent.feesRequired || 0) - (selectedStudent.feesPaid || 0))}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Form */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                <div>
                  <Label>Amount (UGX) *</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => {
                      setForm({ ...form, amount: e.target.value });
                      setFormErr("");
                    }}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Label>Payment Method *</Label>
                  <select className="inp" style={ss} value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} disabled={loading}>
                    {METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                <div>
                  <Label>Term *</Label>
                  <select className="inp" style={ss} value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} disabled={loading}>
                    {TERMS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Date *</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} disabled={loading} />
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setModal(null)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="primary" onClick={savePayment} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={15} className="spin" /> Recording...
                  </>
                ) : (
                  "Record Payment"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}