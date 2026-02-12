import { useState, useCallback, useEffect } from "react";
import { LayoutDashboard, LogOut, Users, CreditCard, BarChart3, Settings, Loader2, Receipt, Menu, X } from "lucide-react";

// Styles
import globalStyles from "./styles/globals.css?raw";

// Pages
import WelcomePage from "./pages/WelcomePage";
import DashboardPage from "./pages/DashboardPage";
import StudentsPage from "./pages/StudentsPage";
import PaymentsPage from "./pages/PaymentsPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import OtherPaymentsPage from "./pages/OtherPaymentsPage";

// Auth Components
import LandingChoice from "./components/auth/LandingChoice";
import CreateSchoolFlow from "./components/auth/CreateSchoolFlow";
import SignInFlow from "./components/auth/SignInFlow";

// Layout
import Sidebar from "./components/layout/Sidebar";

// Utilities
import { getSchool, deleteSchool as deleteSchoolFromDB } from "./utils/firebase";

// UI Components
import Avatar from "./components/ui/Avatar";

// Import CSS for styling
import "./styles/globals.css";

// ═══════════════════════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════════════════════

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [schoolKey, setSchoolKey] = useState(null);
  const [school, setSchool] = useState(null);
  const [currentEmail, setCurrentEmail] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, forceRefresh] = useState(0);
  
  const refresh = useCallback(async () => {
    if (schoolKey) {
      const result = await getSchool(schoolKey);
      if (result.success) {
        setSchool(result.data);
      }
    }
    forceRefresh(n => n + 1);
  }, [schoolKey]);

  // Load school data when schoolKey changes
  useEffect(() => {
    if (schoolKey && screen === "app") {
      setLoading(true);
      getSchool(schoolKey).then(result => {
        setLoading(false);
        if (result.success) {
          setSchool(result.data);
        } else {
          setScreen("welcome");
        }
      });
    }
  }, [schoolKey, screen]);
  
  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "students", label: "Students", icon: Users },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "other-payments", label: "Other Payments", icon: Receipt },
  ];
  
  const titles = {
  dashboard: { title: "Dashboard", sub: "Overview of your school's fees" },
  students: { title: "Students", sub: "Manage student records" },
  payments: { title: "School Fees", sub: "Record and track fee payments" },
  "other-payments": { title: "Other Payments", sub: "Construction, trips, uniforms & more" },
  reports: { title: "Reports", sub: "View financial reports" },
  settings: { title: "Settings", sub: "School and account settings" },
};

  // Auth flows
  if (screen === "welcome") {
    return <WelcomePage onGetStarted={() => setScreen("choice")} />;
  }
  
  if (screen === "choice") {
    return (
      <LandingChoice 
        onCreateSchool={() => setScreen("create")} 
        onSignIn={() => setScreen("signin")} 
      />
    );
  }
  
  if (screen === "create") {
    return (
      <CreateSchoolFlow 
        onDone={(key, email) => {
          setSchoolKey(key);
          setCurrentEmail(email);
          setScreen("app");
          setPage("dashboard");
        }} 
        onBack={() => setScreen("choice")} 
      />
    );
  }
  
  if (screen === "signin") {
    return (
      <SignInFlow 
        onDone={(key, email) => {
          setSchoolKey(key);
          setCurrentEmail(email);
          setScreen("app");
          setPage("dashboard");
        }} 
        onBack={() => setScreen("choice")} 
      />
    );
  }

  // Loading state
  if (loading || !school) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--g50)",
        fontFamily: "var(--font)",
        flexDirection: "column",
        gap: 16
      }}>
        <Loader2 size={40} className="spin" style={{ color: "var(--g600)" }} />
        <p style={{ color: "var(--s500)", fontSize: 14 }}>Loading...</p>
      </div>
    );
  }

  // Render current page
  const renderPage = () => {
  switch (page) {
    case "dashboard":
      return <DashboardPage school={school} />;
    case "students":
      return <StudentsPage school={school} schoolKey={schoolKey} refresh={refresh} />;
    case "payments":
      return <PaymentsPage school={school} schoolKey={schoolKey} refresh={refresh} />;
    case "other-payments":
      return <OtherPaymentsPage school={school} schoolKey={schoolKey} refresh={refresh} />;
    case "reports":
      return <ReportsPage school={school} />;
    case "settings":
      return (
        <SettingsPage 
          school={school} 
          schoolKey={schoolKey} 
          refresh={refresh}
          onDeleteSchool={async (key) => {
            await deleteSchoolFromDB(key);
            setSchool(null);
            setSchoolKey(null);
            setCurrentEmail(null);
            setPage("dashboard");
            setScreen("welcome");
          }} 
        />
      );
    default:
      return null;
  }
};

  // Main app layout
  return (
    <div
      style={{
        fontFamily: "var(--font)",
        background: "var(--s50)",
        minHeight: "100vh",
        display: "flex",
        fontSize: 14,
        color: "var(--s800)",
        overflow: "hidden",
        height: "100vh",
        position: "relative",
      }}
    >
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 998,
            display: window.innerWidth <= 768 ? "block" : "none",
          }}
        />
      )}

      {/* SIDEBAR */}
      <div
        style={{
          width: 234,
          background: "#fff",
          borderRight: "1px solid var(--s200)",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          height: "100vh",
          overflowX: "hidden",
          overflowY: "auto",
          position: window.innerWidth <= 768 ? "fixed" : "relative",
          left: window.innerWidth <= 768 ? (sidebarOpen ? 0 : -234) : 0,
          top: 0,
          zIndex: 999,
          transition: "left 0.3s ease",
        }}
      >
        {/* Logo/Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "22px 18px 18px",
            borderBottom: "1px solid var(--s100)",
          }}
        >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 3px 10px rgba(22,163,74,.25)",
            overflow: "hidden",
          }}
        >
          <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: 14.5,
                fontWeight: 700,
                color: "var(--s900)",
                lineHeight: 1.2,
                letterSpacing: "-.2px",
              }}
            >
              myFeesTracker
            </p>
            <p
              style={{
                fontSize: 10.5,
                color: "var(--s400)",
                marginTop: 1,
              }}
            >
              {school.displayName}
            </p>
          </div>
          {/* Close button for mobile */}
          {window.innerWidth <= 768 && (
            <button
              onClick={() => setSidebarOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--s500)",
                cursor: "pointer",
                padding: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {nav.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                className="nb"
                onClick={() => {
                  setPage(item.id);
                  if (window.innerWidth <= 768) {
                    setSidebarOpen(false);
                  }
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "10px 14px",
                  borderRadius: 9,
                  background: active ? "var(--g50)" : "transparent",
                  color: active ? "var(--g700)" : "var(--s600)",
                  fontWeight: active ? 600 : 500,
                  cursor: "pointer",
                  border: "none",
                  width: "100%",
                  textAlign: "left",
                  position: "relative",
                  transition: "all .2s cubic-bezier(.4,0,.2,1)",
                  marginBottom: 2,
                }}
              >
                {active && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 7,
                      bottom: 7,
                      width: 3,
                      background: "var(--g600)",
                      borderRadius: "0 3px 3px 0",
                    }}
                  />
                )}
                <item.icon size={17} style={{ flexShrink: 0 }} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User Profile & Sign Out */}
        <div
          style={{
            padding: "14px 10px 10px",
            borderTop: "1px solid var(--s100)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 9,
              background: "var(--s50)",
              border: "1px solid var(--s100)",
            }}
          >
            <Avatar
              size={32}
              letter={currentEmail?.[0]?.toUpperCase() || "U"}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  color: "var(--s900)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {currentEmail}
              </p>
              <p
                style={{
                  fontSize: 10,
                  color: "var(--s400)",
                  marginTop: 1,
                }}
              >
                {school.displayName}
              </p>
            </div>
          </div>
          <button
            className="bg"
            onClick={() => setShowLogoutModal(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "100%",
              justifyContent: "flex-start",
              marginTop: 8,
              color: "var(--s500)",
              padding: "8px 12px",
              borderRadius: 9,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              transition: "all .2s",
              fontFamily: "var(--font)",
            }}
          >
            <LogOut size={15} /> Sign Out
          </button>
          <div className="site-footer" style={{ marginTop: 10, borderRadius: 8 }}>
            <p>All rights reserved © Geowise Media 2026</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            height: 60,
            background: "#fff",
            borderBottom: "1px solid var(--s200)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 26px",
            flexShrink: 0,
          }}
        >
          {/* Mobile Menu Button */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                display: window.innerWidth <= 768 ? "flex" : "none",
                background: "transparent",
                border: "none",
                color: "var(--s700)",
                cursor: "pointer",
                padding: 8,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Menu size={24} />
            </button>
            <div>
              <p
                style={{
                  fontSize: window.innerWidth <= 480 ? 16 : 19,
                  fontWeight: 800,
                  color: "var(--s900)",
                  letterSpacing: "-.3px",
                }}
              >
                {titles[page]?.title}
              </p>
              <p
                style={{
                  fontSize: 11.5,
                  color: "var(--s400)",
                  marginTop: 2,
                  display: window.innerWidth <= 480 ? "none" : "block",
                }}
              >
                {titles[page]?.sub}
              </p>
            </div>
          </div>
          <Avatar
            size={36}
            letter={currentEmail?.[0]?.toUpperCase() || "U"}
          />
        </div>

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            padding: window.innerWidth <= 480 ? "16px 16px" : "24px 28px",
            overflowY: "auto",
          }}
        >
          {renderPage()}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="ai"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "var(--rxl)",
              padding: window.innerWidth <= 480 ? 20 : 28,
              maxWidth: 380,
              width: "100%",
              boxShadow: "var(--sh-xl)",
              display: "flex",
              flexDirection: "column",
              gap: 18
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--a50)",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}
              >
                <LogOut size={22} color="var(--a500)" />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--s900)", marginBottom: 4 }}>
                  Sign Out?
                </h3>
                <p style={{ fontSize: 13, color: "var(--s500)", lineHeight: 1.4 }}>
                  Are you sure you want to sign out of your account?
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexDirection: window.innerWidth <= 480 ? "column" : "row" }}>
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  flex: 1,
                  padding: "12px 20px",
                  borderRadius: 10,
                  border: "1.5px solid var(--s200)",
                  background: "#fff",
                  color: "var(--s700)",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all .2s",
                  fontFamily: "var(--font)"
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  setSchool(null);
                  setSchoolKey(null);
                  setCurrentEmail(null);
                  setPage("dashboard");
                  setScreen("welcome");
                }}
                style={{
                  flex: 1,
                  padding: "12px 20px",
                  borderRadius: 10,
                  border: "none",
                  background: "linear-gradient(135deg, var(--a500), var(--gold-dark))",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all .2s",
                  fontFamily: "var(--font)",
                  boxShadow: "0 4px 14px rgba(245, 158, 11, 0.3)"
                }}
              >
                Yes, Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
