import { useState, useMemo } from "react";
import { Search, Plus, Trash2, X, Loader2, Receipt, Tag, Calendar, Filter, FileText, DollarSign, FolderPlus, Wallet } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Badge from "../components/ui/Badge";
import Toast from "../components/ui/Toast";
import ErrorBox from "../components/ui/ErrorBox";
import InfoBox from "../components/ui/InfoBox";
import { METHODS } from "../utils/constants.js";
import { formatNumber } from "../utils/helpers.js";
import { addPaymentCategory, deletePaymentCategory, addOtherPayment, deleteOtherPayment } from "../utils/firebase";

// Default payment categories
const DEFAULT_CATEGORIES = [
  { id: "default-1", name: "Construction Fees", description: "Building and infrastructure development" },
  { id: "default-2", name: "School Trip", description: "Educational trips and excursions" },
  { id: "default-3", name: "Uniform Fees", description: "School uniforms and attire" },
  { id: "default-4", name: "Exam Fees", description: "Examination and assessment fees" },
  { id: "default-5", name: "Sports Fees", description: "Sports activities and equipment" },
  { id: "default-6", name: "Library Fees", description: "Library membership and resources" },
  { id: "default-7", name: "Computer Lab Fees", description: "Computer lab usage and maintenance" },
  { id: "default-8", name: "Development Fund", description: "General school development contributions" },
  { id: "default-9", name: "Graduation Fees", description: "Graduation ceremony expenses" },
  { id: "default-10", name: "Other", description: "Miscellaneous payments" },
];

export default function OtherPaymentsPage({ school, schoolKey, refresh }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [categoryModal, setCategoryModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleteCategoryModal, setDeleteCategoryModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formErr, setFormErr] = useState("");

  // Payment form state
  const [paymentForm, setPaymentForm] = useState({
    payerName: "",
    payerContact: "",
    categoryId: "",
    description: "",
    amount: "",
    method: "Cash",
    date: new Date().toISOString().split("T")[0],
    reference: ""
  });

  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: ""
  });

  // Get categories - combine default with custom
  const customCategories = school.paymentCategories || [];
  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];

  // Get other payments
  const otherPayments = school.otherPayments || [];

  // Calculate totals
  const totalCollected = useMemo(() => {
    return otherPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
  }, [otherPayments]);

  // Filter payments
  const filteredPayments = useMemo(() => {
    let list = [...otherPayments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.payerName?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.receiptNumber?.toLowerCase().includes(q) ||
        p.reference?.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "All") {
      list = list.filter(p => p.categoryId === categoryFilter);
    }

    if (methodFilter !== "All") {
      list = list.filter(p => p.method === methodFilter);
    }

    return list;
  }, [otherPayments, search, categoryFilter, methodFilter]);

  // Payment totals by category
  const paymentsByCategory = useMemo(() => {
    const data = {};
    otherPayments.forEach(p => {
      const cat = allCategories.find(c => c.id === p.categoryId);
      const catName = cat?.name || "Unknown";
      data[catName] = (data[catName] || 0) + (p.amount || 0);
    });
    return Object.entries(data)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);
  }, [otherPayments, allCategories]);

  // Generate receipt number
  const generateReceiptNumber = () => {
    const prefix = "OP";
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  };

  // Open add payment modal
  const openAddPayment = () => {
    setPaymentForm({
      payerName: "",
      payerContact: "",
      categoryId: allCategories[0]?.id || "",
      description: "",
      amount: "",
      method: "Cash",
      date: new Date().toISOString().split("T")[0],
      reference: ""
    });
    setFormErr("");
    setModal({ mode: "add" });
  };

  // Open add category modal
  const openAddCategory = () => {
    setCategoryForm({ name: "", description: "" });
    setFormErr("");
    setCategoryModal(true);
  };

  // Save payment
  const savePayment = async () => {
    if (!paymentForm.payerName.trim()) return setFormErr("Payer name is required.");
    if (!paymentForm.categoryId) return setFormErr("Please select a category.");
    if (!paymentForm.amount || Number(paymentForm.amount) <= 0) return setFormErr("Amount must be greater than zero.");
    if (!paymentForm.date) return setFormErr("Please select a date.");

    setLoading(true);
    setFormErr("");

    const category = allCategories.find(c => c.id === paymentForm.categoryId);
    const receiptNumber = generateReceiptNumber();

    const paymentData = {
      receiptNumber,
      payerName: paymentForm.payerName.trim(),
      payerContact: paymentForm.payerContact.trim(),
      categoryId: paymentForm.categoryId,
      categoryName: category?.name || "Unknown",
      description: paymentForm.description.trim(),
      amount: Number(paymentForm.amount),
      method: paymentForm.method,
      date: paymentForm.date,
      reference: paymentForm.reference.trim()
    };

    const result = await addOtherPayment(schoolKey, paymentData);
    setLoading(false);

    if (result.success) {
      setToast({ msg: `Payment recorded. Receipt: ${receiptNumber}`, type: "success" });
      setModal(null);
      refresh();
    } else {
      setFormErr(result.error || "Failed to record payment.");
    }
  };

  // Save category
  const saveCategory = async () => {
    if (!categoryForm.name.trim()) return setFormErr("Category name is required.");

    // Check for duplicate names
    const exists = allCategories.some(c =>
      c.name.toLowerCase() === categoryForm.name.trim().toLowerCase()
    );
    if (exists) return setFormErr("A category with this name already exists.");

    setLoading(true);
    setFormErr("");

    const result = await addPaymentCategory(schoolKey, categoryForm);
    setLoading(false);

    if (result.success) {
      setToast({ msg: `Category "${categoryForm.name}" added.`, type: "success" });
      setCategoryModal(false);
      refresh();
    } else {
      setFormErr(result.error || "Failed to add category.");
    }
  };

  // Delete payment
  const handleDeletePayment = async () => {
    setLoading(true);
    const result = await deleteOtherPayment(schoolKey, deleteModal.id);
    setLoading(false);

    if (result.success) {
      setToast({ msg: "Payment deleted.", type: "success" });
      setDeleteModal(null);
      refresh();
    } else {
      setToast({ msg: result.error || "Failed to delete payment.", type: "error" });
    }
  };

  // Delete category
  const handleDeleteCategory = async () => {
    // Check if category has payments
    const hasPayments = otherPayments.some(p => p.categoryId === deleteCategoryModal.id);
    if (hasPayments) {
      setToast({ msg: "Cannot delete category with existing payments.", type: "error" });
      setDeleteCategoryModal(null);
      return;
    }

    setLoading(true);
    const result = await deletePaymentCategory(schoolKey, deleteCategoryModal.id);
    setLoading(false);

    if (result.success) {
      setToast({ msg: "Category deleted.", type: "success" });
      setDeleteCategoryModal(null);
      refresh();
    } else {
      setToast({ msg: result.error || "Failed to delete category.", type: "error" });
    }
  };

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
    <th style={{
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
    }}>
      {children}
    </th>
  );

  const TD = ({ children, style = {} }) => (
    <td style={{ padding: "12px 16px", borderBottom: "1px solid var(--s100)", color: "var(--s600)", fontSize: 13, ...style }}>
      {children}
    </td>
  );

  // Category colors
  const getCategoryColor = (categoryName) => {
    const colors = {
      "Construction Fees": { bg: "var(--a50)", color: "var(--a600)" },
      "School Trip": { bg: "var(--b50)", color: "var(--b600)" },
      "Uniform Fees": { bg: "var(--g50)", color: "var(--g600)" },
      "Exam Fees": { bg: "#fef3c7", color: "#d97706" },
      "Sports Fees": { bg: "#fce7f3", color: "#db2777" },
      "Library Fees": { bg: "#e0e7ff", color: "#4f46e5" },
      "Computer Lab Fees": { bg: "#ccfbf1", color: "#0d9488" },
      "Development Fund": { bg: "#f3e8ff", color: "#9333ea" },
      "Graduation Fees": { bg: "#fef9c3", color: "#ca8a04" },
      "Other": { bg: "var(--s100)", color: "var(--s600)" },
    };
    return colors[categoryName] || { bg: "var(--s100)", color: "var(--s600)" };
  };

  return (
    <div>
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {/* Total Collected */}
        <div
          className="ai"
          style={{
            background: "linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",
            borderRadius: "var(--rl)",
            padding: "24px",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(22,163,74,.35)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ 
                fontSize: 13, 
                fontWeight: 700, 
                marginBottom: 8, 
                textTransform: "uppercase", 
                letterSpacing: 1,
                textShadow: "0 1px 2px rgba(0,0,0,0.2)"
              }}>
                Total Other Payments
              </p>
              <p style={{ 
                fontSize: 32, 
                fontWeight: 800,
                textShadow: "0 2px 4px rgba(0,0,0,0.15)"
              }}>
                {formatNumber(totalCollected)} <span style={{ fontSize: 18, fontWeight: 600 }}>UGX</span>
              </p>
              <p style={{ 
                fontSize: 12, 
                fontWeight: 600, 
                marginTop: 8,
                opacity: 0.95
              }}>
                From {otherPayments.length} transaction{otherPayments.length !== 1 ? "s" : ""}
              </p>
            </div>
            <Wallet size={48} style={{ opacity: 0.4 }} />
          </div>
        </div>

        {/* Categories Count */}
        <div
          className="ai"
          style={{
            background: "#fff",
            borderRadius: "var(--rl)",
            padding: "24px",
            boxShadow: "var(--sh-sm)",
            border: "1px solid var(--s100)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 12.5, color: "var(--s500)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Payment Categories</p>
              <p style={{ fontSize: 28, fontWeight: 700, color: "var(--s900)" }}>{allCategories.length}</p>
              <p style={{ fontSize: 11.5, color: "var(--s400)", marginTop: 6 }}>{customCategories.length} custom categories</p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Tag size={22} color="var(--b500)" />
            </div>
          </div>
        </div>

        {/* Top Category */}
        <div
          className="ai"
          style={{
            background: "#fff",
            borderRadius: "var(--rl)",
            padding: "24px",
            boxShadow: "var(--sh-sm)",
            border: "1px solid var(--s100)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 12.5, color: "var(--s500)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Top Category</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: "var(--s900)" }}>{paymentsByCategory[0]?.name || "N/A"}</p>
              <p style={{ fontSize: 13, color: "var(--g600)", fontWeight: 600, marginTop: 4 }}>
                {paymentsByCategory[0] ? formatNumber(paymentsByCategory[0].total) + " UGX" : "-"}
              </p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Receipt size={22} color="var(--g600)" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="ai" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 200px", maxWidth: 280 }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--s400)" }} />
          <Input style={{ paddingLeft: 36 }} placeholder="Search payments..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="inp" style={{ ...ss, width: 160 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {allCategories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select className="inp" style={{ ...ss, width: 140 }} value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)}>
          <option value="All">All Methods</option>
          {METHODS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <Button variant="secondary" onClick={openAddCategory} style={{ gap: 6 }}>
          <FolderPlus size={15} /> Add Category
        </Button>
        <Button variant="primary" onClick={openAddPayment}>
          <Plus size={15} /> Record Payment
        </Button>
      </div>

      {/* Category Breakdown */}
      {paymentsByCategory.length > 0 && (
        <div className="ai" style={{ background: "#fff", borderRadius: "var(--rl)", padding: 20, marginBottom: 20, boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--s800)", marginBottom: 16 }}>Payments by Category</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {paymentsByCategory.map((cat) => {
              const colors = getCategoryColor(cat.name);
              return (
                <div
                  key={cat.name}
                  style={{
                    background: colors.bg,
                    padding: "10px 16px",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    gap: 10
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 600, color: colors.color }}>{cat.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: colors.color }}>{formatNumber(cat.total)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Payments Table */}
      <div className="ai ai-1" style={{ borderRadius: "var(--rl)", border: "1px solid var(--s200)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <TH>Receipt</TH>
              <TH>Payer</TH>
              <TH>Category</TH>
              <TH>Description</TH>
              <TH>Method</TH>
              <TH>Date</TH>
              <TH right>Amount</TH>
              <TH />
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((p) => {
              const colors = getCategoryColor(p.categoryName);
              return (
                <tr key={p.id} className="trow" style={{ transition: "background .15s" }}>
                  <TD>
                    <span style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--s800)", fontSize: 11 }}>{p.receiptNumber}</span>
                  </TD>
                  <TD>
                    <p style={{ fontWeight: 600, color: "var(--s900)", fontSize: 13 }}>{p.payerName}</p>
                    {p.payerContact && <p style={{ fontSize: 11, color: "var(--s400)", marginTop: 1 }}>{p.payerContact}</p>}
                  </TD>
                  <TD>
                    <span style={{
                      background: colors.bg,
                      color: colors.color,
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 600
                    }}>
                      {p.categoryName}
                    </span>
                  </TD>
                  <TD>
                    <p style={{ fontSize: 12, color: "var(--s600)", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {p.description || "-"}
                    </p>
                  </TD>
                  <TD>
                    <Badge type="gray">{p.method}</Badge>
                  </TD>
                  <TD style={{ fontSize: 12 }}>{p.date}</TD>
                  <TD style={{ textAlign: "right", fontWeight: 700, color: "var(--g700)", fontSize: 13.5 }}>{formatNumber(p.amount)}</TD>
                  <TD>
                    <Button variant="danger" style={{ padding: "6px 9px" }} onClick={() => setDeleteModal(p)}>
                      <Trash2 size={13} />
                    </Button>
                  </TD>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredPayments.length === 0 && (
          <div style={{ textAlign: "center", padding: 44, color: "var(--s400)", fontSize: 13 }}>
            {otherPayments.length === 0 ? "No payments yet. Click Record Payment to get started." : "No payments match your filters."}
          </div>
        )}
      </div>

      {/* Add/Edit Payment Modal */}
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
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--a50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Receipt size={20} color="var(--a600)" />
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Record Other Payment</p>
                  <p style={{ fontSize: 12, color: "var(--s500)" }}>Non-fees payment entry</p>
                </div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setModal(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>

            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                <div>
                  <Label>Payer Name *</Label>
                  <Input
                    placeholder="e.g. John Doe or Parent Name"
                    value={paymentForm.payerName}
                    onChange={(e) => { setPaymentForm({ ...paymentForm, payerName: e.target.value }); setFormErr(""); }}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Label>Contact (Optional)</Label>
                  <Input
                    placeholder="Phone or email"
                    value={paymentForm.payerContact}
                    onChange={(e) => setPaymentForm({ ...paymentForm, payerContact: e.target.value })}
                    disabled={loading}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 14 }}>
                <Label>Payment Category *</Label>
                <select
                  className="inp"
                  style={ss}
                  value={paymentForm.categoryId}
                  onChange={(e) => { setPaymentForm({ ...paymentForm, categoryId: e.target.value }); setFormErr(""); }}
                  disabled={loading}
                >
                  <option value="">Select category</option>
                  {allCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: 14 }}>
                <Label>Description (Optional)</Label>
                <Input
                  placeholder="Additional details about this payment"
                  value={paymentForm.description}
                  onChange={(e) => setPaymentForm({ ...paymentForm, description: e.target.value })}
                  disabled={loading}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                <div>
                  <Label>Amount (UGX) *</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={paymentForm.amount}
                    onChange={(e) => { setPaymentForm({ ...paymentForm, amount: e.target.value }); setFormErr(""); }}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Label>Payment Method *</Label>
                  <select
                    className="inp"
                    style={ss}
                    value={paymentForm.method}
                    onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                    disabled={loading}
                  >
                    {METHODS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <Label>Date *</Label>
                  <Input
                    type="date"
                    value={paymentForm.date}
                    onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Label>Reference (Optional)</Label>
                  <Input
                    placeholder="Transaction ID, etc."
                    value={paymentForm.reference}
                    onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
                    disabled={loading}
                  />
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

      {/* Add Category Modal */}
      {categoryModal && (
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
          onClick={() => !loading && setCategoryModal(false)}
        >
          <div
            className="modal-a"
            style={{
              background: "#fff",
              borderRadius: "var(--rxl)",
              width: "100%",
              maxWidth: 420,
              boxShadow: "0 24px 60px rgba(0,0,0,.2)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FolderPlus size={20} color="var(--b600)" />
                </div>
                <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Add Payment Category</p>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setCategoryModal(false)} disabled={loading}>
                <X size={19} />
              </button>
            </div>

            <div style={{ padding: "0 24px 22px" }}>
              {formErr && <ErrorBox>{formErr}</ErrorBox>}

              <div style={{ marginBottom: 14 }}>
                <Label>Category Name *</Label>
                <Input
                  placeholder="e.g. PTA Contributions"
                  value={categoryForm.name}
                  onChange={(e) => { setCategoryForm({ ...categoryForm, name: e.target.value }); setFormErr(""); }}
                  disabled={loading}
                />
              </div>

              <div>
                <Label>Description (Optional)</Label>
                <Input
                  placeholder="Brief description of this category"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  disabled={loading}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setCategoryModal(false)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="primary" onClick={saveCategory} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={15} className="spin" /> Adding...
                  </>
                ) : (
                  "Add Category"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Payment Modal */}
      {deleteModal && (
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
          onClick={() => !loading && setDeleteModal(null)}
        >
          <div
            className="modal-a"
            style={{
              background: "#fff",
              borderRadius: "var(--rxl)",
              width: "100%",
              maxWidth: 410,
              boxShadow: "0 24px 60px rgba(0,0,0,.2)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 24px 14px" }}>
              <p style={{ fontSize: 17, fontWeight: 700, color: "var(--s900)" }}>Delete Payment</p>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--s400)", padding: 2 }} onClick={() => !loading && setDeleteModal(null)} disabled={loading}>
                <X size={19} />
              </button>
            </div>
            <div style={{ padding: "0 24px 22px" }}>
              <p style={{ fontSize: 13.5, color: "var(--s600)", lineHeight: 1.6 }}>
                Are you sure you want to delete the payment of <strong>{formatNumber(deleteModal.amount)} UGX</strong> from <strong>{deleteModal.payerName}</strong>? This cannot be undone.
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, padding: "16px 24px 22px", borderTop: "1px solid var(--s100)" }}>
              <Button variant="secondary" onClick={() => setDeleteModal(null)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="red" onClick={handleDeletePayment} disabled={loading}>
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