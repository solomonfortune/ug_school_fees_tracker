import { useState } from "react";
import { ArrowLeft, Building2, Mail, KeySquare, ChevronRight, Loader2, CheckCircle, Lock, AlertCircle, Eye, EyeOff } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import ErrorBox from "../ui/ErrorBox";
import InfoBox from "../ui/InfoBox";
import Toast from "../ui/Toast";
import AuthShell from "./AuthShell";
import { auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, findSchoolByName, checkEmailInSchool, resetPassword, acceptAdminInvite } from "../../utils/firebase";
import { checkEmailVerification, sendVerificationEmail } from "../../utils/otp";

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

export default function SignInFlow({ onDone, onBack }) {
  const [step, setStep] = useState("school");
  const [schoolName, setSchoolName] = useState("");
  const [schoolId, setSchoolId] = useState("");
  const [schoolData, setSchoolData] = useState(null);
  const [email, setEmail] = useState("");   
  const [err, setErr] = useState("");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [isPendingAdmin, setIsPendingAdmin] = useState(false);
  const [isPendingNewAccount, setIsPendingNewAccount] = useState(false);
  const [aKey, setAKey] = useState(0);

  const go = (s) => {
    setStep(s);
    setAKey((k) => k + 1);
  };

  const submitSchool = async () => {
    if (!schoolName.trim()) return setErr("Please enter your school name.");
    
    setLoading(true);
    setErr("");
    
    const result = await findSchoolByName(schoolName);
    setLoading(false);
    
    if (!result.success) {
      return setErr("No school found with that name.");
    }
    
    const id = schoolName.trim().toLowerCase().replace(/\s+/g, '-');
    setSchoolId(id);
    setSchoolData(result.data);
    go("email");
  };

  const submitEmail = async () => {
    if (!email.trim()) return setErr("Please enter your email.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("Please enter a valid email.");
    
    setLoading(true);
    setErr("");
    
    const result = await checkEmailInSchool(schoolId, email);
    setLoading(false);
    
    if (!result.success) {
      return setErr("Error checking email. Please try again.");
    }
    
    if (!result.authorized) {
      return setErr("This email is not registered for this school.");
    }
    
    if (result.isPending) {
      setIsPendingAdmin(true);
    }
    
    go("password");
  };

  const submitPassword = async () => {
    if (!password.trim() || password.length < 6) return setErr("Password must be at least 6 characters.");
    setErr("");
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      setUser(result.user);
      setLoading(false);
      
      // Always require email verification for security
      const isVerified = await checkEmailVerification(result.user);
      if (isVerified) {
        // If this is a pending admin, accept the invite before proceeding
        if (isPendingAdmin) {
          const acceptResult = await acceptAdminInvite(schoolId, email.trim());
          if (!acceptResult.success) {
            setErr(acceptResult.error || "Failed to accept admin invite.");
            return;
          }
        }
        onDone(schoolId, email.trim().toLowerCase());
      } else {
        // Send verification email automatically
        const emailResult = await sendVerificationEmail(result.user);
        if (emailResult.success) {
          setEmailSent(true);
          setToast({ msg: "Verification email sent. Please verify to continue.", type: "info" });
        }
        go("email-verify");
      }
    } catch (e) {
      setLoading(false);
      if (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential' || e.code === 'auth/user-not-found') {
        if (isPendingAdmin) {
          // Auto-switch to account creation mode
          setIsPendingNewAccount(true);
          setPassword("");
          setErr("");
          setToast({ msg: "No existing account found. Please create a password for your new account.", type: "info" });
        } else {
          if (e.code === 'auth/user-not-found') {
            setErr("No account found with this email.");
          } else {
            setErr("Incorrect password. Please try again.");
          }
        }
      } else if (e.code === 'auth/too-many-requests') {
        setErr("Too many failed attempts. Please try again later.");
      } else {
        setErr(e.message || "Failed to sign in.");
      }
    }
  };

  // Create a new Firebase account for a pending admin invite
  const handleCreatePendingAccount = async () => {
    if (!password.trim() || password.length < 6) return setErr("Password must be at least 6 characters.");
    setErr("");
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
      setUser(result.user);
      
      // Send verification email
      const emailResult = await sendVerificationEmail(result.user);
      setLoading(false);
      
      if (emailResult.success) {
        setEmailSent(true);
        setToast({ msg: "Account created! Please verify your email to continue.", type: "info" });
      }
      go("email-verify");
    } catch (e) {
      setLoading(false);
      if (e.code === 'auth/email-already-in-use') {
        setErr("This email already has an account. Switch to 'Sign in instead' and enter your existing password.");
        setIsPendingNewAccount(false);
      } else if (e.code === 'auth/weak-password') {
        setErr("Password is too weak. Please use at least 6 characters.");
      } else {
        setErr(e.message || "Failed to create account.");
      }
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) return setErr("Please enter your email address first.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("Please enter a valid email.");
    
    setLoading(true);
    setErr("");
    
    const result = await resetPassword(email.trim());
    setLoading(false);
    
    if (result.success) {
      setResetEmailSent(true);
      setToast({ msg: "Password reset email sent! Check your inbox.", type: "success" });
    } else {
      if (result.error.includes("user-not-found")) {
        setErr("No account found with this email.");
      } else {
        setErr(result.error || "Failed to send reset email.");
      }
    }
  };

  const handleSendVerificationEmail = async () => {
    setSendingEmail(true);
    const result = await sendVerificationEmail(user);
    setSendingEmail(false);
    
    if (result.success) {
      setEmailSent(true);
      setToast({ msg: "Verification email sent to " + email.trim(), type: "info" });
    } else {
      setErr(result.error || "Failed to send verification email.");
    }
  };

  const goBack = () => {
    setErr("");
    setForgotPasswordMode(false);
    setResetEmailSent(false);
    if (step === "email-verify") {
      setUser(null);
      setEmailSent(false);
      go("password");
    } else if (step === "password") {
      go("email");
    } else if (step === "email") {
      go("school");
    } else {
      onBack();
    }
  };

  const hint = step === "school" ? "Enter your school name" : step === "email" ? "Enter your registered email" : step === "password" ? (forgotPasswordMode ? "Reset your password" : "Enter your password") : "Verify your email address";

  return (
    <AuthShell headerRight={
      <button onClick={onBack} style={{ background: "none", border: "none", color: "var(--s500)", fontSize: 13, cursor: "pointer", fontFamily: "var(--font)" }}>
        Don't have an account? <span style={{ color: "var(--g600)", fontWeight: 600, textDecoration: "underline" }}>Create one</span>
      </button>
    }>
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      <div style={CARD_STYLE}>
        <Button variant="ghost" style={{ padding: "4px 0", marginBottom: 14, fontSize: 12.5 }} onClick={goBack}>
          <ArrowLeft size={14} /> Back
        </Button>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ ...LOGO_ICON, overflow: "hidden", padding: 0 }}>
            <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 15 }} />
          </div>
          <p style={{ fontSize: 21, fontWeight: 800, color: "var(--s900)", letterSpacing: "-.3px" }}>Sign In</p>
          <p style={{ fontSize: 12, color: "var(--s400)", marginTop: 4 }}>{hint}</p>
        </div>
        {err && <ErrorBox>{err}</ErrorBox>}
        <div key={aKey} className="ai">
          {step === "school" && (
            <div>
              <InfoBox icon={Building2}>Enter the name of the school you registered.</InfoBox>
              <Label>School Name *</Label>
              <Input placeholder="e.g. XXX Academy" value={schoolName} onChange={(e) => { setSchoolName(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submitSchool()} />
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitSchool} disabled={loading}>
                {loading ? <><Loader2 size={17} className="spin" /> Checking…</> : <>Continue <ChevronRight size={16} /></>}
              </Button>
            </div>
          )}

          {step === "email" && (
            <div>
              <InfoBox icon={Mail}>
                Enter one of the two registered admin emails for <strong>{schoolData?.displayName}</strong>.
              </InfoBox>
              <Label>Email Address *</Label>
              <Input type="email" placeholder="admin@yourschool.com" value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submitEmail()} />
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} onClick={submitEmail} disabled={loading}>
                {loading ? <><Loader2 size={17} className="spin" /> Checking…</> : <>Continue <ChevronRight size={16} /></>}
              </Button>
            </div>
          )}

          {step === "password" && !forgotPasswordMode && (
            <div>
              {isPendingAdmin && !isPendingNewAccount ? (
                <InfoBox icon={KeySquare}>
                  You've been invited as an admin for this school. Enter your password to sign in, or create a new account if this is your first time.
                </InfoBox>
              ) : isPendingNewAccount ? (
                <InfoBox icon={KeySquare}>
                  Create a password for your new account (<strong>{email.trim()}</strong>). This will register you as the second administrator.
                </InfoBox>
              ) : (
                <InfoBox icon={KeySquare}>
                  Enter your password for <strong>{email.trim()}</strong>.
                </InfoBox>
              )}
              <Label>{isPendingNewAccount ? "Create Password *" : "Password *"}</Label>
              <div style={{ position: "relative" }}>
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder={isPendingNewAccount ? "Create a strong password" : "Enter your password"} 
                  value={password} 
                  onChange={(e) => { setPassword(e.target.value); setErr(""); }} 
                  onKeyDown={(e) => e.key === "Enter" && (isPendingNewAccount ? handleCreatePendingAccount() : submitPassword())} 
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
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
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              {!isPendingNewAccount && (
                <>
                  {/* Forgot Password Link */}
                  <button
                    type="button"
                    onClick={() => setForgotPasswordMode(true)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--g600)",
                      fontSize: 12.5,
                      fontWeight: 500,
                      cursor: "pointer",
                      marginTop: 10,
                      textDecoration: "underline"
                    }}
                  >
                    Forgot your password?
                  </button>
                  
                  {isPendingAdmin && (
                    <button
                      type="button"
                      onClick={() => { setIsPendingNewAccount(true); setPassword(""); setErr(""); }}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--g600)",
                        fontSize: 12.5,
                        fontWeight: 500,
                        cursor: "pointer",
                        marginTop: 6,
                        marginLeft: 0,
                        textDecoration: "underline",
                        display: "block"
                      }}
                    >
                      First time? Create a new account
                    </button>
                  )}
                </>
              )}

              {isPendingNewAccount && (
                <button
                  type="button"
                  onClick={() => { setIsPendingNewAccount(false); setPassword(""); setErr(""); }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--g600)",
                    fontSize: 12.5,
                    fontWeight: 500,
                    cursor: "pointer",
                    marginTop: 10,
                    textDecoration: "underline"
                  }}
                >
                  Already have an account? Sign in instead
                </button>
              )}
              
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 16 }} onClick={isPendingNewAccount ? handleCreatePendingAccount : submitPassword} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={17} className="spin" /> {isPendingNewAccount ? "Creating Account…" : "Signing in…"}
                  </>
                ) : (
                  <>
                    {isPendingNewAccount ? "Create Account & Join School" : "Sign In"} <CheckCircle size={16} />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === "password" && forgotPasswordMode && (
            <div>
              <InfoBox icon={Lock}>
                We'll send a password reset link to <strong>{email.trim()}</strong>.
              </InfoBox>
              
              {resetEmailSent ? (
                <div style={{ textAlign: "center", padding: "20px 0" }}>
                  <div style={{
                    width: 64,
                    height: 64,
                    background: "var(--g50)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px"
                  }}>
                    <CheckCircle size={32} color="var(--g600)" />
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 600, color: "var(--s800)", marginBottom: 8 }}>Reset Email Sent!</p>
                  <p style={{ fontSize: 13, color: "var(--s500)", lineHeight: 1.6 }}>
                    Check your inbox at <strong>{email.trim()}</strong> and click the reset link to create a new password.
                  </p>
                  <Button 
                    variant="secondary" 
                    style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5, marginTop: 20 }} 
                    onClick={() => {
                      setForgotPasswordMode(false);
                      setResetEmailSent(false);
                    }}
                  >
                    <ArrowLeft size={16} /> Back to Sign In
                  </Button>
                </div>
              ) : (
                <>
                  <div style={{
                    background: "var(--b50)",
                    border: "1px solid var(--b200)",
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 16
                  }}>
                    <p style={{ fontSize: 13, color: "var(--b700)", lineHeight: 1.5 }}>
                      <strong>Email:</strong> {email.trim()}
                    </p>
                  </div>
                  
                  <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5 }} onClick={handleForgotPassword} disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={17} className="spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Mail size={16} /> Send Reset Link
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    style={{ width: "100%", justifyContent: "center", padding: "10px 0", fontSize: 13, marginTop: 10, color: "var(--s500)" }} 
                    onClick={() => setForgotPasswordMode(false)}
                  >
                    Cancel
                  </Button>
                </>
              )}
            </div>
          )}

          {step === "email-verify" && (
            <div>
              <div style={{ background: "#fff3cd", border: "1px solid #ffeaa7", borderRadius: 12, padding: 12, marginBottom: 20, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <AlertCircle size={20} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 13.5, color: "#92400e", lineHeight: 1.5 }}>
                  <strong>Email Verification Required</strong>
                  <div style={{ marginTop: 6 }}>
                    {emailSent 
                      ? <>We sent a verification link to <strong>{email.trim()}</strong>. Click the link in your email to verify your account.</>
                      : <>For security, please verify your email address. Click the button below to receive a verification email.</>
                    }
                  </div>
                </div>
              </div>
              
              {emailSent && (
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
                variant={emailSent ? "ghost" : "secondary"}
                style={{ 
                  fontSize: 12.5, 
                  padding: emailSent ? "8px 0" : "10px 16px", 
                  color: emailSent ? "var(--a500)" : "var(--s700)", 
                  width: "100%", 
                  marginBottom: 12,
                  justifyContent: "center"
                }} 
                onClick={handleSendVerificationEmail} 
                disabled={sendingEmail}
              >
                {sendingEmail ? <Loader2 size={14} className="spin" style={{ marginRight: 6 }} /> : <Mail size={14} style={{ marginRight: 6 }} />}
                {emailSent ? "Send Verification Email" : "Send Verification Email"}
              </Button>
              
              <Button variant="primary" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 14.5 }} onClick={async () => {
                setVerifying(true);
                const isVerified = await checkEmailVerification(user);
                setVerifying(false);
                if (isVerified) {
                  // If this is a pending admin, accept the invite
                  if (isPendingAdmin) {
                    const acceptResult = await acceptAdminInvite(schoolId, email.trim());
                    if (!acceptResult.success) {
                      setErr(acceptResult.error || "Failed to accept admin invite. Please try again.");
                      return;
                    }
                  }
                  onDone(schoolId, email.trim().toLowerCase());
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
        </div>
      </div>
    </AuthShell>
  );
}