import { useState } from "react";
import { Building2, Users, Trash2, AlertTriangle, Shield, User, Save, X, Loader2, UserPlus, Mail, Clock, XCircle } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Badge from "../components/ui/Badge";
import Toast from "../components/ui/Toast";
import ErrorBox from "../components/ui/ErrorBox";
import InfoBox from "../components/ui/InfoBox";
import Avatar from "../components/ui/Avatar";
import Select from "../components/ui/Select";
import { updateSchoolSettings, inviteSecondAdmin, cancelAdminInvite } from "../utils/firebase";

const CURRENCIES = ["UGX", "KES", "TZS", "GHS", "NGN", "ZMW", "USD", "EUR"];

export default function SettingsPage({ school, schoolKey, refresh, onDeleteSchool }) {
  const [tab, setTab] = useState("school");
  const [toast, setToast] = useState(null);
  const [delModal, setDelModal] = useState(false);
  const [delConfirm, setDelConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [delLoading, setDelLoading] = useState(false);

  const [form, setForm] = useState({
  name: school.settings?.name || school.displayName || "",
  schoolType: school.schoolType || school.settings?.schoolType || "Primary School, Secondary School",
  email: school.settings?.email || "",
  phone: school.settings?.phone || "",
  currency: school.settings?.currency || "UGX",
  address: school.settings?.address || "",
  district: school.settings?.district || "",
  country: school.settings?.country || ""
});

  const [formErr, setFormErr] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteLoading, setInviteLoading] = useState(false);

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFormErr("");
  };

  const saveSettings = async () => {
    if (!form.name.trim()) return setFormErr("School name is required.");
    if (!form.email.trim()) return setFormErr("Email is required.");
    if (!form.phone.trim()) return setFormErr("Phone is required.");

    setLoading(true);
    setFormErr("");

    const settings = {
      name: form.name.trim(),
      schoolType: form.schoolType,
      email: form.email.trim(),
      phone: form.phone.trim(),
      currency: form.currency,
      address: form.address.trim(),
      district: form.district.trim(),
      country: form.country.trim()
    };

    const result = await updateSchoolSettings(schoolKey, settings);
    setLoading(false);

    if (result.success) {
      setToast({ msg: "Settings saved successfully.", type: "success" });
      refresh();
    } else {
      setFormErr(result.error || "Failed to save settings.");
    }
  };

  const handleDelete = async () => {
    if (delConfirm.trim().toLowerCase() !== school.displayName.trim().toLowerCase()) {
      setFormErr("School name does not match. Please try again.");
      return;
    }

    setDelLoading(true);
    await onDeleteSchool(schoolKey);
    setDelLoading(false);
  };

  const admins = school.admins || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Tabs */}
      <div
        className="ai ai-0"
        style={{
          display: "flex",
          gap: 8,
          background: "#fff",
          padding: "12px 16px",
          borderRadius: "var(--rl)",
          boxShadow: "var(--sh-sm)",
          borderBottom: "1px solid var(--s100)"
        }}
      >
        {[
          { id: "school", label: "School", icon: Building2 },
          { id: "admins", label: "Admins", icon: Users },
          { id: "danger", label: "Danger Zone", icon: AlertTriangle }
        ].map((t) => {
          const Icon = t.icon;
          const isActive = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "9px 16px",
                borderRadius: 9,
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                background: isActive ? "var(--s100)" : "transparent",
                color: isActive ? "var(--s800)" : "var(--s600)",
                cursor: "pointer",
                transition: "all var(--tr)"
              }}
            >
              <Icon size={16} />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* School Tab */}
      {tab === "school" && (
        <div className="ai ai-1" style={{ background: "#fff", padding: 22, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, color: "var(--s800)" }}>School Information</h3>

          {formErr && <ErrorBox>{formErr}</ErrorBox>}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18, marginBottom: 20 }}>
            <div>
              <Label>School Name</Label>
              <Input
                value={form.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
                placeholder="Enter school name"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
            <div>
              <Label>School Type</Label>
              <Input
                value={form.schoolType}
                style={{ marginTop: 6, background: "var(--s50)", color: "var(--s500)" }}
                disabled={true}
                readOnly
              />
              <p style={{ fontSize: 10, color: "var(--s400)", marginTop: 4 }}>School type cannot be changed after creation.</p>
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => handleFormChange("email", e.target.value)}
                placeholder="Enter email"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                type="tel"
                value={form.phone}
                onChange={(e) => handleFormChange("phone", e.target.value)}
                placeholder="Enter phone number"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
            <div>
              <Label>Currency</Label>
              <Select
                value={form.currency}
                onChange={(e) => handleFormChange("currency", e.target.value)}
                options={CURRENCIES.map(c => ({ value: c, label: c }))}
                disabled={loading}
                style={{ marginTop: 6 }}
              />
            </div>
            <div>
              <Label>Address</Label>
              <Input
                value={form.address}
                onChange={(e) => handleFormChange("address", e.target.value)}
                placeholder="Enter address"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
            <div>
              <Label>District</Label>
              <Input
                value={form.district}
                onChange={(e) => handleFormChange("district", e.target.value)}
                placeholder="Enter district"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <Label>Country</Label>
              <Input
                value={form.country}
                onChange={(e) => handleFormChange("country", e.target.value)}
                placeholder="Enter country"
                style={{ marginTop: 6 }}
                disabled={loading}
              />
            </div>
          </div>

          <Button variant="primary" onClick={saveSettings} style={{ gap: 8 }} disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={16} className="spin" /> Saving...
              </>
            ) : (
              <>
                <Save size={16} /> Save Settings
              </>
            )}
          </Button>
        </div>
      )}

      {/* Admins Tab */}
      {tab === "admins" && (
        <div className="ai ai-1" style={{ background: "#fff", padding: 22, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, color: "var(--s800)" }}>Admin Accounts</h3>

          <InfoBox icon={Shield}>
            Up to 2 administrators can access this school. You can invite a second admin below — they'll gain access when they sign in.
          </InfoBox>

          {admins.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {admins.map((admin, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 16px",
                    background: "var(--s50)",
                    borderRadius: 12,
                    border: "1px solid var(--s100)"
                  }}
                >
                  <Avatar size={40} letter={admin.email?.charAt(0).toUpperCase() || "A"} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "var(--s800)" }}>{admin.email}</p>
                    <p style={{ fontSize: 12, color: "var(--s500)", marginTop: 2 }}>
                      Added {new Date(admin.createdAt || Date.now()).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge type="green">Active</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13, color: "var(--s500)", textAlign: "center", padding: "30px" }}>
              No admin accounts registered yet.
            </p>
          )}

          {/* Pending Invite */}
          {school.pendingAdmin && (
            <div style={{ marginTop: 16, padding: "14px 16px", background: "var(--a50)", borderRadius: 12, border: "1px solid var(--a100)", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", border: "1px solid var(--a100)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Clock size={20} color="var(--a500)" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "var(--s800)" }}>{school.pendingAdmin.email}</p>
                <p style={{ fontSize: 12, color: "var(--a500)", marginTop: 2, fontWeight: 500 }}>
                  Pending — invited {new Date(school.pendingAdmin.invitedAt).toLocaleDateString()}
                </p>
              </div>
              <Button variant="ghost" style={{ color: "var(--r500)", padding: "6px 10px", fontSize: 12 }} onClick={async () => {
                setLoading(true);
                const result = await cancelAdminInvite(schoolKey);
                setLoading(false);
                if (result.success) {
                  setToast({ msg: "Invite cancelled.", type: "success" });
                  refresh();
                } else {
                  setToast({ msg: result.error || "Failed to cancel invite.", type: "error" });
                }
              }} disabled={loading}>
                <XCircle size={14} /> Cancel
              </Button>
            </div>
          )}

          {/* Invite Second Admin */}
          {admins.length < 2 && !school.pendingAdmin && (
            <div style={{ marginTop: 20, padding: "18px 16px", background: "var(--g50)", borderRadius: 12, border: "1px solid var(--g100)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <UserPlus size={18} color="var(--g700)" />
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--g800)" }}>Invite Second Administrator</p>
              </div>
              <p style={{ fontSize: 12.5, color: "var(--s500)", lineHeight: 1.6, marginBottom: 14 }}>
                Enter the email of the person you want to invite. They will need to create an account and sign in to your school to complete the invitation.
              </p>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                <div style={{ flex: 1 }}>
                  <Label style={{ marginTop: 0 }}>Email Address</Label>
                  <Input
                    type="email"
                    placeholder="admin2@yourschool.com"
                    value={inviteEmail}
                    onChange={(e) => { setInviteEmail(e.target.value); setFormErr(""); }}
                    disabled={inviteLoading}
                  />
                </div>
                <Button variant="primary" style={{ flexShrink: 0, marginBottom: 0 }} onClick={async () => {
                  if (!inviteEmail.trim()) return setFormErr("Please enter an email.");
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())) return setFormErr("Please enter a valid email.");
                  
                  const existingEmails = admins.map(a => a.email?.toLowerCase());
                  if (existingEmails.includes(inviteEmail.trim().toLowerCase())) return setFormErr("This email is already an administrator.");
                  
                  setInviteLoading(true);
                  setFormErr("");
                  const result = await inviteSecondAdmin(schoolKey, inviteEmail.trim());
                  setInviteLoading(false);
                  
                  if (result.success) {
                    setToast({ msg: "Invite sent! The second admin can now sign in to join this school.", type: "success" });
                    setInviteEmail("");
                    refresh();
                  } else {
                    setFormErr(result.error || "Failed to send invite.");
                  }
                }} disabled={inviteLoading}>
                  {inviteLoading ? <Loader2 size={15} className="spin" /> : <><Mail size={15} /> Invite</>}
                </Button>
              </div>
              {formErr && tab === "admins" && <ErrorBox>{formErr}</ErrorBox>}
            </div>
          )}

          {admins.length >= 2 && (
            <div style={{ marginTop: 16, padding: "12px 14px", background: "var(--s50)", borderRadius: 10, textAlign: "center" }}>
              <p style={{ fontSize: 12.5, color: "var(--s400)" }}>Maximum of 2 administrators reached.</p>
            </div>
          )}
        </div>
      )}

      {/* Danger Zone Tab */}
      {tab === "danger" && (
        <div className="ai ai-1" style={{ background: "#fff", padding: 22, borderRadius: "var(--rl)", boxShadow: "var(--sh-sm)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, color: "var(--r500)" }}>Danger Zone</h3>

          <ErrorBox>
            Deleting your school will permanently remove all students, payments, and data. This action cannot be undone.
          </ErrorBox>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: 16,
              background: "var(--r50)",
              border: "1.5px solid var(--r100)",
              borderRadius: 12,
              marginTop: 16
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                background: "var(--r100)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
            >
              <Trash2 size={22} color="var(--r500)" />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--s800)", marginBottom: 4 }}>Delete School</p>
              <p style={{ fontSize: 12, color: "var(--s600)" }}>Remove {school.displayName} and all associated data permanently.</p>
            </div>
            <Button variant="red" onClick={() => setDelModal(true)}>
              Delete
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {delModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}
          onClick={() => !delLoading && setDelModal(false)}
        >
          <div
            className="ai"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "var(--rxl)",
              padding: 28,
              maxWidth: 420,
              boxShadow: "var(--sh-xl)",
              display: "flex",
              flexDirection: "column",
              gap: 18
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--s800)" }}>Confirm Deletion</h3>
              <button
                onClick={() => !delLoading && setDelModal(false)}
                disabled={delLoading}
                style={{
                  background: "var(--s100)",
                  border: "none",
                  borderRadius: 8,
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all .2s"
                }}
              >
                <X size={18} color="var(--s600)" />
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: 12,
                background: "var(--r50)",
                border: "1px solid var(--r100)",
                borderRadius: 9
              }}
            >
              <AlertTriangle size={18} color="var(--r500)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: "var(--r500)", lineHeight: 1.4 }}>
                This will permanently delete <strong>{school.displayName}</strong> and all data. Type the school name to confirm.
              </span>
            </div>

            {formErr && <ErrorBox>{formErr}</ErrorBox>}

            <div>
              <Label>School Name</Label>
              <Input
                placeholder="Type school name to confirm"
                value={delConfirm}
                onChange={(e) => {
                  setDelConfirm(e.target.value);
                  setFormErr("");
                }}
                style={{ marginTop: 6 }}
                disabled={delLoading}
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <Button variant="secondary" onClick={() => setDelModal(false)} style={{ flex: 1, justifyContent: "center" }} disabled={delLoading}>
                Cancel
              </Button>
              <Button
                variant="red"
                onClick={handleDelete}
                style={{ flex: 1, justifyContent: "center" }}
                disabled={delConfirm.trim().toLowerCase() !== school.displayName.trim().toLowerCase() || delLoading}
              >
                {delLoading ? (
                  <>
                    <Loader2 size={14} className="spin" /> Deleting...
                  </>
                ) : (
                  "Delete School"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <Toast
          msg={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
