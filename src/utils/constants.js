export const SCHOOL_TYPES = ["Primary School", "Secondary School"];

export const PRIMARY_CLASSES = [
  "Baby Class",
  "Middle Class",
  "Top Class",
  "P1",
  "P2",
  "P3",
  "P4",
  "P5",
  "P6",
  "P7"
];

export const SECONDARY_CLASSES = [
  "S1",
  "S2",
  "S3",
  "S4",
  "S5",
  "S6"
];

// Combined for backward compatibility
export const CLASSES = [...PRIMARY_CLASSES, ...SECONDARY_CLASSES];

// Helper function to get classes based on school type
export const getClassesBySchoolType = (schoolType) => {
  if (schoolType === "Primary School") return PRIMARY_CLASSES;
  if (schoolType === "Secondary School") return SECONDARY_CLASSES;
  return CLASSES;
};

// Class promotion mapping - what class comes next
export const PRIMARY_CLASS_PROGRESSION = {
  "Baby Class": "Middle Class",
  "Middle Class": "Top Class",
  "Top Class": "P1",
  "P1": "P2",
  "P2": "P3",
  "P3": "P4",
  "P4": "P5",
  "P5": "P6",
  "P6": "P7",
  "P7": null // Completed primary
};

export const SECONDARY_CLASS_PROGRESSION = {
  "S1": "S2",
  "S2": "S3",
  "S3": "S4",
  "S4": "S5",
  "S5": "S6",
  "S6": null // Completed secondary
};

// Get next class for a student
export const getNextClass = (currentClass, schoolType) => {
  if (schoolType === "Primary School") {
    return PRIMARY_CLASS_PROGRESSION[currentClass] || null;
  }
  if (schoolType === "Secondary School") {
    return SECONDARY_CLASS_PROGRESSION[currentClass] || null;
  }
  // Fallback - check both
  return PRIMARY_CLASS_PROGRESSION[currentClass] || SECONDARY_CLASS_PROGRESSION[currentClass] || null;
};

// Check if student is in final class
export const isInFinalClass = (currentClass, schoolType) => {
  return getNextClass(currentClass, schoolType) === null;
};

export const TERMS = ["Term 1", "Term 2", "Term 3"];

export const METHODS = ["Mobile Money", "Cash", "Bank Transfer", "Check"];

export const SLIDES = [
  {
    bg: "linear-gradient(135deg, #0a3d21 0%, #116638 40%, #158c4d 100%)",
    tag: "Welcome",
    title: "myFeesTracker",
    subtitle: "School Fees Management, Simplified",
    desc: "A modern platform built for any school. Collect fees, track balances, and generate reports — all from one clean dashboard. No paperwork, no hassle."
  },
  {
    bg: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #3b82f6 100%)",
    tag: "Students",
    title: "Manage Every Student",
    subtitle: "Complete Records in One Place",
    desc: "Add, edit, and organise student profiles in seconds. Track class, academic year, term, and fee obligations — all neatly organised."
  },
  {
    bg: "linear-gradient(135deg, #0d4f2b 0%, #158c4d 50%, #1db462 100%)",
    tag: "Payments",
    title: "Record & Track Payments",
    subtitle: "Instant Balance Updates",
    desc: "Log payments via Mobile Money, Cash, or Bank Transfer. Balances update instantly, and every transaction earns a unique receipt number."
  },
  {
    bg: "linear-gradient(135deg, #134e5e 0%, #0891b2 50%, #06b6d4 100%)",
    tag: "Reports",
    title: "Powerful Reports",
    subtitle: "Data-Driven Decisions",
    desc: "Filter by term, class, or student. Export professional PDF reports or print them — keep your school's finances transparent and organised."
  }
];