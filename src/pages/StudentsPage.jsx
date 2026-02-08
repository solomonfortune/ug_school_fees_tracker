import { useState, useMemo } from "react";
import { Search, Plus, Pencil, Trash2, X, Loader2, ArrowUpCircle, GraduationCap, Users, ChevronRight } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Badge from "../components/ui/Badge";
import Toast from "../components/ui/Toast";
import ErrorBox from "../components/ui/ErrorBox";
import InfoBox from "../components/ui/InfoBox";
import { TERMS, getClassesBySchoolType, getNextClass, isInFinalClass } from "../utils/constants.js";
import { formatNumber } from "../utils/helpers.js";
import { addStudent, updateStudent, deleteStudent, promoteStudent, promoteStudentsBulk, markStudentCompleted } from "../utils/firebase";

export default function StudentsPage({ school, schoolKey, refresh }) {
  const [search, setSearch] = useState("");
  const [classF, setClassF] = useState("All");
  const [statusF, setStatusF] = useState("All");
  const [modal, setModal] = useState(null);
  const [delId, setDelId] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    registrationNumber: "",
    classId: "",
    academicYear: new Date().getFullYear().toString(),
    term: "Term 1",
    feesRequired: ""
  });
  const [formErr, setFormErr] = useState("");

  // Promotion state
  const [promoteModal, setPromoteModal] = useState(null);
  const [promoteForm, setPromoteForm] = useState({
    newClass: "",
    newAcademicYear: (new Date().getFullYear() + 1).toString(),
    newFeesRequired: ""
  });
  
  // Bulk promotion state
  const [bulkPromoteModal, setBulkPromoteModal] = useState(false);
  const [bulkPromoteClass, setBulkPromoteClass] = useState("");
  const [bulkPromoteYear, setBulkPromoteYear] = useState((new Date().getFullYear() + 1).toString());
  const [bulkPromoteFees, setBulkPromoteFees] = useState("");
  const [selectedForPromotion, setSelectedForPromotion] = useState([]);

  const students = school.students || [];
  const CLASSES = getClassesBySchoolType(school.schoolType);

  const filtered = useMemo(() => {
    let list = [...students].filter(s => s.status !== "completed");
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) => s.name.toLowerCase().includes(q) || (s.registrationNumber || "").toLowerCase().includes(q));
    }
    if (classF !== "All") list = list.filter((s) => s.classId === classF);
    if (statusF === "Paid") list = list.filter((s) => s.feesPaid >= s.feesRequired);
    if (statusF === "Unpaid") list = list.filter((s) => s.feesPaid < s.feesRequired);
    return list;
  }, [students, search, classF, statusF]);

  // Get students eligible for bulk promotion (same class)
  const studentsInSelectedClass = useMemo(() => {
    if (!bulkPromoteClass) return [];
    return students.filter(s => s.classId === bulkPromoteClass && s.status !== "completed");
  }, [students, bulkPromoteClass]);

  const openAdd = () => {
    setForm({ 
      name: "", 
      registrationNumber: "", 
      classId: "", 
      academicYear: new Date().getFullYear().toString(), 
      term: "Term 1", 
      feesRequired: "" 
    });
    setFormErr("");
    setModal({ mode: "add" });
  };

  const openEdit = (s) => {
    setForm({
      name: s.name,
      registrationNumber: s.registrationNumber,
      classId: s.classId,
      academicYear: s.academicYear,
      term: s.term,
      feesRequired: s.feesRequired,
      _id: s.id
    });
    setFormErr("");
    setModal({ mode: "edit" });
  };

  const openPromote = (s) => {
    const nextClass = getNextClass(s.classId, school.schoolType);
    setPromoteForm({
      newClass: nextClass || "",
      newAcademicYear: (parseInt(s.academicYear) + 1).toString(),
      newFeesRequired: s.feesRequired.toString()
    });
    setFormErr("");
    setPromoteModal(s);
  };

  const openBulkPromote = () => {
    setBulkPromoteClass("");
    setBulkPromoteYear((new Date().getFullYear() + 1).toString());
    setBulkPromoteFees("");
    setSelectedForPromotion([]);
    setFormErr("");
    setBulkPromoteModal(true);
  };

  const save = async () => {
    if (!form.name.trim()) return setFormErr("Full name is required.");
    if (!form.classId) return setFormErr("Please select a class.");
    if (!form.feesRequired || Number(form.feesRequired) <= 0) return setFormErr("Fees required must be positive.");

    setLoading(true);
    setFormErr("");

    if (modal.mode === "add") {
      const studentData = {
        name: form.name.trim(),
        registrationNumber: form.registrationNumber.trim(),
        classId: form.classId,
        academicYear: form.academicYear,
        term: form.term,
        feesRequired: Number(form.feesRequired),
        status: "active"
      };
      
      const result = await addStudent(schoolKey, studentData);
      setLoading(false);
      
      if (result.success) {
        setToast({ msg: "Student added.", type: "success" });
        setModal(null);
        refresh();
      } else {
        setFormErr(result.error || "Failed to add student.");
      }
    } else {
      // Check if term has changed
      const existingStudent = students.find(s => s.id === form._id);
      const termChanged = existingStudent && existingStudent.term !== form.term;
      
      const updatedData = {
        name: form.name.trim(),
        registrationNumber: form.registrationNumber.trim(),
        classId: form.classId,
        academicYear: form.academicYear,
        term: form.term,
        feesRequired: Number(form.feesRequired),
        // Reset feesPaid to 0 if term changed
        ...(termChanged && { feesPaid: 0 })
      };
      
      const result = await updateStudent(schoolKey, form._id, updatedData);
      setLoading(false);
      
      if (result.success) {
        const message = termChanged 
          ? "Student updated. Fees paid reset to 0 for new term." 
          : "Student updated.";
        setToast({ msg: message, type: "success" });
        setModal(null);
        refresh();
      } else {
        setFormErr(result.error || "Failed to update student.");
      }
    }
  };

  const handlePromote = async () => {
    if (!promoteForm.newClass) return setFormErr("Please select the new class.");
    if (!promoteForm.newAcademicYear) return setFormErr("Please enter the academic year.");
    if (!promoteForm.newFeesRequired || Number(promoteForm.newFeesRequired) <= 0) return setFormErr("Fees required must be positive.");

    setLoading(true);
    setFormErr("");

    const result = await promoteStudent(
      schoolKey,
      promoteModal.id,
      promoteForm.newClass,
      promoteForm.newAcademicYear,
      Number(promoteForm.newFeesRequired)
    );

    setLoading(false);

    if (result.success) {
      setToast({ msg: `${promoteModal.name} promoted to ${promoteForm.newClass} for ${promoteForm.newAcademicYear}!`, type: "success" });
      setPromoteModal(null);
      refresh();
    } else {
      setFormErr(result.error || "Failed to promote student.");
    }
  };

  const handleMarkCompleted = async (student) => {
    setLoading(true);
    const result = await markStudentCompleted(schoolKey, student.id);
    setLoading(false);

    if (result.success) {
      setToast({ msg: `${student.name} marked as completed/graduated!`, type: "success" });
      setPromoteModal(null);
      refresh();
    } else {
      setToast({ msg: result.error || "Failed to mark as completed.", type: "error" });
    }
  };

  const handleBulkPromote = async () => {
    if (!bulkPromoteClass) return setFormErr("Please select a class to promote.");
    if (selectedForPromotion.length === 0) return setFormErr("Please select students to promote.");
    if (!bulkPromoteYear) return setFormErr("Please enter the academic year.");
    if (!bulkPromoteFees || Number(bulkPromoteFees) <= 0) return setFormErr("Fees required must be positive.");

    const nextClass = getNextClass(bulkPromoteClass, school.schoolType);
    if (!nextClass) return setFormErr("Students in this class cannot be promoted further.");

    setLoading(true);
    setFormErr("");

    // Create mappings for each student
    const classMapping = {};
    const feesMapping = {};
    selectedForPromotion.forEach(id => {
      classMapping[id] = nextClass;
      feesMapping[id] = Number(bulkPromoteFees);
    });

    const result = await promoteStudentsBulk(
      schoolKey,
      selectedForPromotion,
      classMapping,
      bulkPromoteYear,
      feesMapping
    );

    setLoading(false);

    if (result.success) {
      setToast({ msg: `${result.promotedCount} student(s) promoted to ${nextClass} for ${bulkPromoteYear}!`, type: "success" });
      setBulkPromoteModal(false);
      refresh();
    } else {
      setFormErr(result.error || "Failed to promote students.");
    }
  };

  const toggleStudentSelection = (studentId) => {
    setSelectedForPromotion(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const selectAllStudents = () => {
    if (selectedForPromotion.length === studentsInSelectedClass.length) {
      setSelectedForPromotion([]);
    } else {
      setSelectedForPromotion(studentsInSelectedClass.map(s => s.id));
    }
  };

  const del = async () => {
    setLoading(true);
    const result = await deleteStudent(schoolKey, delId);
    setLoading(false);
    
    if (result.success) {
      setDelId(null);
      setToast({ msg: "Student deleted.", type: "success" });
      refresh();
    } else {
      setToast({ msg: result.error || "Failed to delete student.", type: "error" });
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

  return (
    <div>
      {/* Action Bar */}
      <div className="ai" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 200px", maxWidth: 310 }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--s400)" }} />
          <Input style={{ paddingLeft: 36 }} placeholder="Search name or reg. number" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="inp" style={{ ...ss, width: 145 }} value={classF} onChange={(e) => setClassF(e.target.value)}>
          <option value="All">All Classes</option>
          {CLASSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select className="inp" style={{ ...ss, width: 135 }} value={statusF} onChange={(e) => setStatusF(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
        <Button variant="secondary" onClick={openBulkPromote} style={{ gap: 6 }}>
          <ArrowUpCircle size={15} /> Promote Class
        </Button>
        <Button variant="primary" onClick={openAdd}>
          <Plus size={15} /> Add Student
        </Button>
      </div>

      {/* Students Table */}
      <div className="ai ai-1" style={{ borderRadius: "var(--rl)", border: "1px solid var(--s200)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>Student</TH>
              <TH>Class</TH>
              <TH>Term / Year</TH>
              <TH right>Required</TH>
              <TH right>Paid</TH>
              <TH right>Balance</TH>
              <TH>Status</TH>
              <TH />
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const bal = (s.feesRequired || 0) - (s.feesPaid || 0);
              const paid = bal <= 0;
              const canPromote = !isInFinalClass(s.classId, school.schoolType);
              return (
                <tr key={s.id} className="trow" style={{ transition: "background .15s" }}>
                  <TD>
                    <p style={{ fontWeight: 600, color: "var(--s900)", fontSize: 13.5 }}>{s.name}</p>
                    <p style={{ fontSize: 11, color: "var(--s400)", marginTop: 1, fontFamily: "var(--mono)" }}>{s.registrationNumber}</p>
                  </TD>
                  <TD style={{ fontWeight: 500 }}>{s.classId}</TD>
                  <TD>
                    {s.term} {s.academicYear}
                  </TD>
                  <TD style={{ textAlign: "right", fontWeight: 700, color: "var(--s800)" }}>{fmt(s.feesRequired)}</TD>
                  <TD style={{ textAlign: "right", fontWeight: 700, color: "var(--g700)" }}>{fmt(s.feesPaid)}</TD>
                  <TD style={{ textAlign: "right", fontWeight: 700, color: paid ? "var(--g700)" : "var(--r500)" }}>{fmt(bal)}</TD>
                  <TD>
                    <Badge type={paid ? "green" : "red"}>{paid ? "Fully Paid" : "Unpaid"}</Badge>
                  </TD>
                  <TD>
                    <div style={{ display: "flex", gap: 5 }}>
                      <Button 
                        variant="ghost" 
                        style={{ padding: "6px 9px" }} 
                        onClick={() => openPromote(s)}
                        title="Promote Student"
                      >
                        <ArrowUpCircle size={13} color="var(--g600)" />
                      </Button>
                      <Button variant="ghost" style={{ padding: "6px 9px" }} onClick={() => openEdit(s)}>
                        <Pencil size={13} />
                      </Button>
                      <Button variant="danger" style={{ padding: "6px 9px" }} onClick={() => setDelId(s.id)}>
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </TD>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 44, color: "var(--s400)", fontSize: 13 }}>{students.length === 0 ? "No students yet. Click Add Student to get started." : "No students match your filters."}</div>}
      </div>

      {/* Add/Edit Student Modal */}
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
          <div className="modal-a" style={{ background: "#fff", borderRadius: "var(--rxl)", width: "100%", maxWidth: 490, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>{modal.mode === "add" ? "Add New Student" : "Edit Student"}</p>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setModal(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>
            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}
              <div style={{ marginBottom: 14 }}>
                <Label>Full Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    setFormErr("");
                  }}
                  disabled={loading}
                />
              </div>
              <div style={{ marginBottom: 14 }}>
                <Label>Registration Number (optional)</Label>
                <Input
                  placeholder="Leave blank if not used"
                  value={form.registrationNumber}
                  onChange={(e) => {
                    setForm({ ...form, registrationNumber: e.target.value });
                    setFormErr("");
                  }}
                  disabled={loading}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ marginBottom: 14 }}>
                  <Label>Class *</Label>
                  <select
                    className="inp"
                    style={ss}
                    value={form.classId}
                    onChange={(e) => {
                      setForm({ ...form, classId: e.target.value });
                      setFormErr("");
                    }}
                    disabled={loading}
                  >
                    <option value="">Select class</option>
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <Label>Academic Year</Label>
                  <Input value={form.academicYear} onChange={(e) => setForm({ ...form, academicYear: e.target.value })} disabled={loading} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <Label>Term</Label>
                  <select 
                    className="inp" 
                    style={ss} 
                    value={form.term} 
                    onChange={(e) => setForm({ ...form, term: e.target.value })} 
                    disabled={loading}
                  >
                    {TERMS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {/* Warning when term changes during edit */}
                  {modal?.mode === "edit" && (() => {
                    const existingStudent = students.find(s => s.id === form._id);
                    if (existingStudent && existingStudent.term !== form.term) {
                      return (
                        <p style={{ 
                          fontSize: 11, 
                          color: "var(--a600)", 
                          marginTop: 4,
                          background: "var(--a50)",
                          padding: "6px 10px",
                          borderRadius: 6,
                          border: "1px solid var(--a200)"
                        }}>
                          ⚠️ Changing term will reset fees paid to 0
                        </p>
                      );
                    }
                    return null;
                  })()}
                </div>
                <div>
                  <Label>Fees Required (UGX) *</Label>
                  <Input
                    type="number"
                    value={form.feesRequired}
                    onChange={(e) => {
                      setForm({ ...form, feesRequired: e.target.value });
                      setFormErr("");
                    }}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setModal(null)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="primary" onClick={save} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={15} className="spin" /> Saving...
                  </>
                ) : (
                  modal.mode === "add" ? "Add Student" : "Save Changes"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Promote Single Student Modal */}
      {promoteModal && (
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
          onClick={() => !loading && setPromoteModal(null)}
        >
          <div className="modal-a" style={{ background: "#fff", borderRadius: "var(--rxl)", width: "100%", maxWidth: 460, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ArrowUpCircle size={20} color="var(--g600)" />
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Promote Student</p>
                  <p style={{ fontSize: 12, color: "var(--s500)" }}>{promoteModal.name}</p>
                </div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setPromoteModal(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>
            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}
              
              {/* Current Info */}
              <div style={{ background: "var(--s50)", borderRadius: 10, padding: 14, marginBottom: 18 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: "var(--s400)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Current Status</p>
                <div style={{ display: "flex", gap: 16 }}>
                  <div>
                    <p style={{ fontSize: 12, color: "var(--s500)" }}>Class</p>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s800)" }}>{promoteModal.classId}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: "var(--s500)" }}>Year</p>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s800)" }}>{promoteModal.academicYear}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: "var(--s500)" }}>Fees</p>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s800)" }}>{fmt(promoteModal.feesRequired)}</p>
                  </div>
                </div>
              </div>

              {isInFinalClass(promoteModal.classId, school.schoolType) ? (
                <div>
                  <InfoBox icon={GraduationCap}>
                    This student is in the final class ({promoteModal.classId}). They can be marked as completed/graduated.
                  </InfoBox>
                  <Button 
                    variant="primary" 
                    style={{ width: "100%", justifyContent: "center", marginTop: 16 }} 
                    onClick={() => handleMarkCompleted(promoteModal)}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 size={15} className="spin" /> Processing...
                      </>
                    ) : (
                      <>
                        <GraduationCap size={16} /> Mark as Completed
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <>
                  {/* Promotion Arrow */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 18 }}>
                    <div style={{ padding: "8px 16px", background: "var(--s100)", borderRadius: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "var(--s700)" }}>{promoteModal.classId}</p>
                    </div>
                    <ChevronRight size={20} color="var(--g600)" />
                    <div style={{ padding: "8px 16px", background: "var(--g100)", borderRadius: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)" }}>{getNextClass(promoteModal.classId, school.schoolType)}</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                    <div>
                      <Label>New Class *</Label>
                      <select
                        className="inp"
                        style={ss}
                        value={promoteForm.newClass}
                        onChange={(e) => setPromoteForm({ ...promoteForm, newClass: e.target.value })}
                        disabled={loading}
                      >
                        <option value="">Select class</option>
                        {CLASSES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label>New Academic Year *</Label>
                      <Input
                        value={promoteForm.newAcademicYear}
                        onChange={(e) => setPromoteForm({ ...promoteForm, newAcademicYear: e.target.value })}
                        disabled={loading}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>New Fees Required (UGX) *</Label>
                    <Input
                      type="number"
                      value={promoteForm.newFeesRequired}
                      onChange={(e) => setPromoteForm({ ...promoteForm, newFeesRequired: e.target.value })}
                      disabled={loading}
                    />
                    <p style={{ fontSize: 11, color: "var(--s400)", marginTop: 4 }}>Fees paid will be reset to 0 for the new year.</p>
                  </div>
                </>
              )}
            </div>
            {!isInFinalClass(promoteModal.classId, school.schoolType) && (
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
                <Button variant="secondary" onClick={() => setPromoteModal(null)} disabled={loading}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handlePromote} disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 size={15} className="spin" /> Promoting...
                    </>
                  ) : (
                    <>
                      <ArrowUpCircle size={15} /> Promote Student
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bulk Promote Modal */}
      {bulkPromoteModal && (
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
          onClick={() => !loading && setBulkPromoteModal(false)}
        >
          <div className="modal-a" style={{ background: "#fff", borderRadius: "var(--rxl)", width: "100%", maxWidth: 540, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Users size={20} color="var(--g600)" />
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Bulk Promote Class</p>
                  <p style={{ fontSize: 12, color: "var(--s500)" }}>Promote multiple students at once</p>
                </div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setBulkPromoteModal(false)} disabled={loading}>
                <X size={19} />
              </button>
            </div>
            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}
              
              <InfoBox icon={ArrowUpCircle}>
                Select a class to promote. All selected students will be moved to the next class with new fees for the new academic year.
              </InfoBox>

              <div style={{ marginBottom: 14 }}>
                <Label>Select Class to Promote *</Label>
                <select
                  className="inp"
                  style={ss}
                  value={bulkPromoteClass}
                  onChange={(e) => {
                    setBulkPromoteClass(e.target.value);
                    setSelectedForPromotion([]);
                    setFormErr("");
                  }}
                  disabled={loading}
                >
                  <option value="">Select class</option>
                  {CLASSES.filter(c => !isInFinalClass(c, school.schoolType)).map((c) => {
                    const count = students.filter(s => s.classId === c && s.status !== "completed").length;
                    return (
                      <option key={c} value={c}>
                        {c} ({count} student{count !== 1 ? "s" : ""})
                      </option>
                    );
                  })}
                </select>
              </div>

              {bulkPromoteClass && (
                <>
                  {/* Show next class */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, padding: "10px 14px", background: "var(--g50)", borderRadius: 8 }}>
                    <span style={{ fontSize: 13, color: "var(--s600)" }}>Promoting to:</span>
                    <Badge type="green">{getNextClass(bulkPromoteClass, school.schoolType)}</Badge>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                    <div>
                      <Label>New Academic Year *</Label>
                      <Input
                        value={bulkPromoteYear}
                        onChange={(e) => setBulkPromoteYear(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <Label>New Fees Required (UGX) *</Label>
                      <Input
                        type="number"
                        value={bulkPromoteFees}
                        onChange={(e) => setBulkPromoteFees(e.target.value)}
                        placeholder="Same for all students"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Student selection */}
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <Label style={{ marginBottom: 0 }}>Select Students ({selectedForPromotion.length} selected)</Label>
                      <button
                        onClick={selectAllStudents}
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--g600)",
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer"
                        }}
                        disabled={loading}
                      >
                        {selectedForPromotion.length === studentsInSelectedClass.length ? "Deselect All" : "Select All"}
                      </button>
                    </div>
                    <div className="student-select-list" style={{ maxHeight: 200, overflowY: "auto", border: "1px solid var(--s200)", borderRadius: 10 }}>
                      {studentsInSelectedClass.length === 0 ? (
                        <p style={{ padding: 20, textAlign: "center", color: "var(--s400)", fontSize: 13 }}>No students in this class.</p>
                      ) : (
                        studentsInSelectedClass.map((s) => (
                          <div
                            key={s.id}
                            onClick={() => !loading && toggleStudentSelection(s.id)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                              padding: "10px 14px",
                              borderBottom: "1px solid var(--s100)",
                              cursor: loading ? "not-allowed" : "pointer",
                              background: selectedForPromotion.includes(s.id) ? "var(--g50)" : "transparent",
                              transition: "background .15s"
                            }}
                          >
                            <div
                              style={{
                                width: 20,
                                height: 20,
                                borderRadius: 4,
                                border: selectedForPromotion.includes(s.id) ? "none" : "2px solid var(--s300)",
                                background: selectedForPromotion.includes(s.id) ? "var(--g500)" : "transparent",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              }}
                            >
                              {selectedForPromotion.includes(s.id) && (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              )}
                            </div>
                            <div style={{ flex: 1 }}>
                              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--s800)" }}>{s.name}</p>
                              <p style={{ fontSize: 11, color: "var(--s500)" }}>{s.registrationNumber || "No reg. number"}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setBulkPromoteModal(false)} disabled={loading}>
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={handleBulkPromote} 
                disabled={loading || !bulkPromoteClass || selectedForPromotion.length === 0}
              >
                {loading ? (
                  <>
                    <Loader2 size={15} className="spin" /> Promoting...
                  </>
                ) : (
                  <>
                    <ArrowUpCircle size={15} /> Promote {selectedForPromotion.length} Student{selectedForPromotion.length !== 1 ? "s" : ""}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {delId && (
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
          onClick={() => !loading && setDelId(null)}
        >
          <div className="modal-a" style={{ background: "#fff", borderRadius: "var(--rxl)", width: "100%", maxWidth: 410, boxShadow: "0 24px 60px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Delete Student</p>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setDelId(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>
            <div style={{ padding: "0 24px 22px" }}>
              <p style={{ fontSize: 13.5, color: "var(--s600)", lineHeight: 1.6 }}>This student and all related records will be permanently deleted. This cannot be undone.</p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setDelId(null)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="red" onClick={del} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={14} className="spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={14} /> Delete
                  </>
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