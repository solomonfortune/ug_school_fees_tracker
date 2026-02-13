import { useState, useEffect } from "react";
import { GraduationCap, ArrowLeft, Building2, Mail, ChevronRight, Loader2, CheckCircle, AlertCircle, School, BookOpen, Eye, EyeOff, Lock } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import ErrorBox from "../ui/ErrorBox";
import InfoBox from "../ui/InfoBox";
import Toast from "../ui/Toast";
import AuthShell from "./AuthShell";
import { auth, createUserWithEmailAndPassword, createSchool, findSchoolByName } from "../../utils/firebase";
import { checkEmailVerification, sendVerificationEmail, validatePasswordStrength } from "../../utils/otp";
import { SCHOOL_TYPES } from "../../utils/constants";

const CARD_STYLE = {
  background: "#fff",
  borderRadius: "var(--rxl)",
  padding: "38px 34px 32px",
  width: "100%",
  maxWidth: 430,
  boxShadow: "var(--sh-xl)",
  position: "relative",
  zIndex: 1,
  border: "1px solid rgba(22,163,74,.08)"
};

const LOGO_ICON = {
  width: 52,
  height: 52,
  background: "linear-gradient(135deg,var(--g600),var(--g700))",
  borderRadius: 15,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 12px",
  boxShadow: "0 4px 14px rgba(22,163,74,.3)"
};

export default function CreateSchoolFlow({ onDone, onBack }) {
  const [step, setStep] = useState("type");
  const [schoolType, setSchoolType] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [email1, setEmail1] = useState("");
  const [email2, setEmail2] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent1, setEmailSent1] = useState(false);
  const [emailSent2, setEmailSent2] = useState(false);
  const [user1, setUser1] = useState(null);
  const [user2, setUser2] = useState(null);
  const [aKey, setAKey] = useState(0);

  const stepLabels = {
    type: "School Type",
    name: "School Name",
    email1: "Admin Email 1",
    "verify-email1": "Verify Email 1",
    email2: "Admin Email 2",
    "verify-email2": "Verify Email 2"
  };
  const stepOrder = ["type", "name", "email1", "verify-email1", "email2", "verify-email2"];
  const progress = (stepOrder.indexOf(step) / stepOrder.length) * 100;
  const go = (s) => {
    setStep(s);
    setAKey((k) => k + 1);
  };

  // Password strength indicator
  const passwordValidation1 = validatePasswordStrength(password1);
  const passwordValidation2 = validatePasswordStrength(password2);

  const submitType = () => {
    if (!schoolType) return setErr("Please select a school type.");
    setErr("");
    go("name");
  };

  const submitName = async () => {
    if (!schoolName.trim()) return setErr("Please enter your school name.");
    if (schoolName.trim().length < 3) return setErr("School name must be at least 3 characters.");
    
    setLoading(true);
    setErr("");
    
    const result = await findSchoolByName(schoolName);
    setLoading(false);
    
    if (result.success) {
      return setErr("This school name is already taken.");
    }
    
    go("email1");
  };

  const submitEmail1 = async () => {
    if (!email1.trim()) return setErr("Please enter an email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email1.trim())) return setErr("Please enter a valid email.");
    
    if (!passwordValidation1.isValid) {
      return setErr("Password must contain: " + passwordValidation1.errors.join(", "));
    }
    
    setErr("");
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email1.trim(), password1);
      setUser1(result.user);
      
      // Automatically send verification email
      const emailResult = await sendVerificationEmail(result.user);
      setLoading(false);
      
      if (emailResult.success) {
        setEmailSent1(true);
        setToast({ msg: "Verification email sent to " + email1.trim(), type: "info" });
      }
      
      go("verify-email1");
    } catch (e) {
      setLoading(false);
      if (e.code === 'auth/email-already-in-use') {
        setErr("This email is already registered. Please use a different email or sign in.");
      } else {
        setErr(e.message || "Failed to create account.");
      }
    }
  };

  const submitEmail2 = async () => {
    if (!email2.trim()) return setErr("Please enter the second email.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email2.trim())) return setErr("Please enter a valid email.");
    if (email2.trim().toLowerCase() === email1.trim().toLowerCase()) return setErr("Emails must be different.");
    
    if (!passwordValidation2.isValid) {
      return setErr("Password must contain: " + passwordValidation2.errors.join(", "));
    }
    
    setErr("");
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email2.trim(), password2);
      setUser2(result.user);
      
      // Automatically send verification email
      const emailResult = await sendVerificationEmail(result.user);
      setLoading(false);
      
      if (emailResult.success) {
        setEmailSent2(true);
        setToast({ msg: "Verification email sent to " + email2.trim(), type: "info" });
      }
      
      go("verify-email2");
    } catch (e) {
      setLoading(false);
      if (e.code === 'auth/email-already-in-use') {
        setErr("This email is already registered. Please use a different email.");
      } else {
        setErr(e.message || "Failed to create account.");
      }
    }
  };

  const handleSendVerificationEmail = async (user, emailAddress, setEmailSent) => {
    setSendingEmail(true);
    const result = await sendVerificationEmail(user);
    setSendingEmail(false);
    
    if (result.success) {
      setEmailSent(true);
      setToast({ msg: "Verification email sent to " + emailAddress, type: "info" });
    } else {
      setErr(result.error || "Failed to send verification email.");
    }
  };

  const completeSchoolSetup = async () => {
    setLoading(true);
    setErr("");
    
    const result = await createSchool(schoolName, email1, email2, schoolType);
    
    if (!result.success) {
      setLoading(false);
      setErr(result.error || "Failed to create school.");
      return;
    }
    
    setLoading(false);
    setStep("done");
    setTimeout(() => onDone(result.schoolId, email1.trim().toLowerCase()), 1800);
  };

  const goBack = () => {
    setErr("");
    if (step === "verify-email2") {
      setUser2(null);
      setEmailSent2(false);
      go("email2");
    } else if (step === "verify-email1") {
      setUser1(null);
      setEmailSent1(false);
      go("email1");
    } else if (step === "email2") {
      go("verify-email1");
    } else if (step === "email1") {
      go("name");
    } else if (step === "name") {
      go("type");
    } else {
      onBack();
    }
  };

  // Password strength bar component
  const PasswordStrengthBar = ({ validation }) => (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              background: i <= (validation.strength.percent / 25) ? validation.strength.color : "var(--s200)"
            }}
          />
        ))}
      </div>
      <p style={{ fontSize: 11, color: validation.strength.color, fontWeight: 500 }}>
        Password strength: {validation.strength.level}
      </p>
    </div>
  );

  // Password requirements component
  const PasswordRequirements = ({ password }) => {
    const checks = [
      { label: "8+ characters", met: password.length >= 8 },
      { label: "Uppercase letter", met: /[A-Z]/.test(password) },
      { label: "Lowercase letter", met: /[a-z]/.test(password) },
      { label: "Number", met: /[0-9]/.test(password) },
      { label: "Symbol (!@#$...)", met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
    ];

    return (
      <div style={{ marginTop: 8, padding: 10, background: "var(--s50)", borderRadius: 8 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: "var(--s600)", marginBottom: 6 }}>Password requirements:</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
          {checks.map((check, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: check.met ? "var(--g500)" : "var(--s200)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                {check.met && <CheckCircle size={10} color="#fff" />}
              </div>
              <span style={{ fontSize: 10, color: check.met ? "var(--g700)" : "var(--s500)" }}>{check.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (step === "done")
    return (
      <AuthShell>
        <div className="ai" style={CARD_STYLE}>
          <div style={{ textAlign: "center", padding: "44px 0 24px" }}>
            <div className="pulse" style={{ width: 78, height: 78, background: "linear-gradient(135deg,var(--g100),var(--g200))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "0 6px 24px rgba(22,163,74,.25)" }}>
              <CheckCircle size={38} color="var(--g700)" />
            </div>
            <p style={{ fontSize: 22, fontWeight: 800, color: "var(--s900)" }}>School Created!</p>
            <p style={{ fontSize: 13.5, color: "var(--s500)", marginTop: 8, lineHeight: 1.6 }}>
              "{schoolName.trim()}" has been set up as a {schoolType}.
              <br />
              Logging you in…
            </p>
            <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
              <Loader2 size={30} color="var(--g600)" className="spin" />
            </div>
          </div>
        </div>
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </AuthShell>
    );

  return (
    <AuthShell headerRight={
      <button onClick={onBack} style={{ background: "none", border: "none", color: "var(--s500)", fontSize: 13, cursor: "pointer", fontFamily: "var(--font)" }}>
        Already have an account? <span style={{ color: "var(--g600)", fontWeight: 600, textDecoration: "underline" }}>Sign In</span>
      </button>
    }>
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      <div style={CARD_STYLE}>
        <Button variant="ghost" style={{ padding: "4px 0", marginBottom: 14, fontSize: 12.5 }} onClick={goBack}>
          <ArrowLeft size={14} /> Back
        </Button>
        <div style={{ background: "var(--s100)", borderRadius: 8, height: 5, marginBottom: 24, overflow: "hidden" }}>
          <div className="pf" style={{ width: `${progress}%`, height: "100%", borderRadius: 8, transition: "width .5s cubic-bezier(.4,0,.2,1)" }} />
        </div>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ ...LOGO_ICON, overflow: "hidden", padding: 0 }}>
            <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 15 }} />
          </div>
          <p style={{ fontSize: 21, fontWeight: 800, color: "var(--s900)", letterSpacing: "-.3px" }}>Create Your School</p>
          <p style={{ fontSize: 12, color: "var(--s400)", marginTop: 4 }}>{stepLabels[step]}</p>
        </div>
        {err && <ErrorBox>{err}</ErrorBox>}
        <div key={aKey} className="ai">
          {step === "type" && (
            <div>
              <InfoBox icon={Building2}>Select the type of school you are registering.</InfoBox>
              <Label>School Type *</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
                <div
                  onClick={() => { setSchoolType("Primary School"); setErr(""); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: schoolType === "Primary School" ? "2px solid var(--g500)" : "1.5px solid var(--s200)",
                    background: schoolType === "Primary School" ? "var(--g50)" : "#fff",
                    cursor: "pointer",
                    transition: "all .2s"
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: schoolType === "Primary School" ? "var(--g100)" : "var(--s100)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <School size={24} color={schoolType === "Primary School" ? "var(--g600)" : "var(--s500)"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s900)" }}>Primary School</p>
                    <p style={{ fontSize: 11.5, color: "var(--s500)", marginTop: 2 }}>Baby Class, Middle, Top, P1 - P7</p>
                  </div>
                  <div style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: schoolType === "Primary School" ? "none" : "2px solid var(--s300)",
                    background: schoolType === "Primary School" ? "var(--g500)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {schoolType === "Primary School" && <CheckCircle size={14} color="#fff" />}
                  </div>
                </div>

                <div
                  onClick={() => { setSchoolType("Secondary School"); setErr(""); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: schoolType === "Secondary School" ? "2px solid var(--g500)" : "1.5px solid var(--s200)",
                    background: schoolType === "Secondary School" ? "var(--g50)" : "#fff",
                    cursor: "pointer",
                    transition: "all .2s"
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: schoolType === "Secondary School" ? "var(--g100)" : "var(--s100)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <BookOpen size={24} color={schoolType === "Secondary School" ? "var(--g600)" : "var(--s500)"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--s900)" }}>Secondary School</p>
                    <p style={{ fontSize: 11.5, color: "var(--s500)", marginTop: 2 }}>S1 - S6</p>
                  </div>
                  <div style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: schoolType === "Secondary School" ? "none" : "2px solid var(--s300)",
                    background: schoolType === "Secondary School" ? "var(--g500)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {schoolType === "Secondary School" && <CheckCircle size={14} color="#fff" />}
                  </div>
                </div>
              </div>
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitType}>
                Continue <ChevronRight size={16} />
              </Button>
            </div>
          )}

          {step === "name" && (
            <div>
              <InfoBox icon={Building2}>Enter a unique name for your {schoolType.toLowerCase()}.</InfoBox>
              <Label>School Name *</Label>
              <Input placeholder="e.g. Kampala Academy" value={schoolName} onChange={(e) => { setSchoolName(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submitName()} />
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitName} disabled={loading}>
                {loading ? <><Loader2 size={17} className="spin" /> Checking…</> : <>Continue <ChevronRight size={16} /></>}
              </Button>
            </div>
          )}

          {step === "email1" && (
            <div>
              <InfoBox icon={Mail}>Register the first administrator email and create a strong password.</InfoBox>
              <Label>Administrator Email 1 *</Label>
              <Input type="email" placeholder="admin1@yourschool.com" value={email1} onChange={(e) => { setEmail1(e.target.value); setErr(""); }} />
              <Label style={{ marginTop: 12 }}>Password *</Label>
              <div style={{ position: "relative" }}>
                <Input 
                  type={showPassword1 ? "text" : "password"} 
                  placeholder="Create a strong password" 
                  value={password1} 
                  onChange={(e) => { setPassword1(e.target.value); setErr(""); }} 
                  onKeyDown={(e) => e.key === "Enter" && submitEmail1()} 
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword1(!showPassword1)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--s400)"
                  }}
                >
                  {showPassword1 ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password1 && (
                <>
                  <PasswordStrengthBar validation={passwordValidation1} />
                  <PasswordRequirements password={password1} />
                </>
              )}
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitEmail1} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={17} className="spin" /> Creating…
                  </>
                ) : (
                  <>
                    Continue <ChevronRight size={16} />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === "email2" && (
            <div>
              <InfoBox icon={Mail}>Register the second administrator email. Only these 2 emails can access this school.</InfoBox>
              <Label>Administrator Email 2 *</Label>
              <Input type="email" placeholder="admin2@yourschool.com" value={email2} onChange={(e) => { setEmail2(e.target.value); setErr(""); }} />
              <Label style={{ marginTop: 12 }}>Password *</Label>
              <div style={{ position: "relative" }}>
                <Input 
                  type={showPassword2 ? "text" : "password"} 
                  placeholder="Create a strong password" 
                  value={password2} 
                  onChange={(e) => { setPassword2(e.target.value); setErr(""); }} 
                  onKeyDown={(e) => e.key === "Enter" && submitEmail2()} 
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword2(!showPassword2)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--s400)"
                  }}
                >
                  {showPassword2 ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password2 && (
                <>
                  <PasswordStrengthBar validation={passwordValidation2} />
                  <PasswordRequirements password={password2} />
                </>
              )}
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitEmail2} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={17} className="spin" /> Creating…
                  </>
                ) : (
                  <>
                    Continue <ChevronRight size={16} />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === "verify-email1" && (
            <div>
              <div style={{ background: "#fff3cd", border: "1px solid #ffeaa7", borderRadius: 12, padding: 12, marginBottom: 20, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <AlertCircle size={20} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 13.5, color: "#92400e", lineHeight: 1.5 }}>
                  <strong>Verify your first email</strong>
                  <div style={{ marginTop: 6 }}>
                    {emailSent1 
                      ? <>We sent a verification link to <strong>{email1.trim()}</strong>. Click the link in your email to verify this address.</>
                      : <>Click the button below to send a verification email to <strong>{email1.trim()}</strong>.</>
                    }
                  </div>
                </div>
              </div>
              
              {emailSent1 && (
                <>
                  <Label>Waiting for verification...</Label>
                  <div style={{ marginBottom: 20, padding: 16, background: "var(--s50)", borderRadius: 12, textAlign: "center" }}>
                    <Loader2 size={28} className="spin" style={{ color: "var(--g600)", margin: "0 auto 8px" }} />
                    <p style={{ fontSize: 13, color: "var(--s600)", marginBottom: 4 }}>Checking for verification...</p>
                    <p style={{ fontSize: 12, color: "var(--s400)" }}>This page will update once you verify your email.</p>
                  </div>
                </>
              )}
              
              <Button 
                variant={emailSent1 ? "ghost" : "secondary"}
                style={{ 
                  fontSize: 12.5, 
                  padding: emailSent1 ? "8px 0" : "10px 16px", 
                  color: emailSent1 ? "var(--a500)" : "var(--s700)", 
                  width: "100%", 
                  marginBottom: 12,
                  justifyContent: "center"
                }} 
                onClick={() => handleSendVerificationEmail(user1, email1.trim(), setEmailSent1)} 
                disabled={sendingEmail}
              >
                {sendingEmail ? <Loader2 size={14} className="spin" style={{ marginRight: 6 }} /> : <Mail size={14} style={{ marginRight: 6 }} />}
                {emailSent1 ? "Send Verification Email" : "Send Verification Email"}
              </Button>
              
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5 }} onClick={async () => {
                setVerifying(true);
                const isVerified = await checkEmailVerification(user1);
                setVerifying(false);
                if (isVerified) {
                  go("email2");
                } else {
                  setErr("Email not verified yet. Please check your inbox and click the verification link.");
                }
              }} disabled={verifying}>
                {verifying ? (
                  <>
                    <Loader2 size={17} className="spin" /> Checking…
                  </>
                ) : (
                  <>
                    I've Verified My Email <CheckCircle size={16} />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === "verify-email2" && (
            <div>
              <div style={{ background: "#fff3cd", border: "1px solid #ffeaa7", borderRadius: 12, padding: 12, marginBottom: 20, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <AlertCircle size={20} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 13.5, color: "#92400e", lineHeight: 1.5 }}>
                  <strong>Verify your second email</strong>
                  <div style={{ marginTop: 6 }}>
                    {emailSent2 
                      ? <>We sent a verification link to <strong>{email2.trim()}</strong>. Click the link in your email to verify this address.</>
                      : <>Click the button below to send a verification email to <strong>{email2.trim()}</strong>.</>
                    }
                  </div>
                </div>
              </div>
              
              {emailSent2 && (
                <>
                  <Label>Waiting for verification...</Label>
                  <div style={{ marginBottom: 20, padding: 16, background: "var(--s50)", borderRadius: 12, textAlign: "center" }}>
                    <Loader2 size={28} className="spin" style={{ color: "var(--g600)", margin: "0 auto 8px" }} />
                    <p style={{ fontSize: 13, color: "var(--s600)", marginBottom: 4 }}>Checking for verification...</p>
                    <p style={{ fontSize: 12, color: "var(--s400)" }}>This page will update once you verify your email.</p>
                  </div>
                </>
              )}
              
              <Button 
                variant={emailSent2 ? "ghost" : "secondary"}
                style={{ 
                  fontSize: 12.5, 
                  padding: emailSent2 ? "8px 0" : "10px 16px", 
                  color: emailSent2 ? "var(--a500)" : "var(--s700)", 
                  width: "100%", 
                  marginBottom: 12,
                  justifyContent: "center"
                }} 
                onClick={() => handleSendVerificationEmail(user2, email2.trim(), setEmailSent2)} 
                disabled={sendingEmail}
              >
                {sendingEmail ? <Loader2 size={14} className="spin" style={{ marginRight: 6 }} /> : <Mail size={14} style={{ marginRight: 6 }} />}
                {emailSent2 ? "Send Verification Email" : "Send Verification Email"}
              </Button>
              
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5 }} onClick={async () => {
                setVerifying(true);
                const isVerified = await checkEmailVerification(user2);
                setVerifying(false);
                if (isVerified) {
                  completeSchoolSetup();
                } else {
                  setErr("Email not verified yet. Please check your inbox and click the verification link.");
                }
              }} disabled={verifying || loading}>
                {verifying || loading ? (
                  <>
                    <Loader2 size={17} className="spin" /> {loading ? "Creating School…" : "Checking…"}
                  </>
                ) : (
                  <>
                    Create School <CheckCircle size={16} />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </AuthShell>
  );
}