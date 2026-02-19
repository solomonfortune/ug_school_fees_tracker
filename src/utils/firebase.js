// src/utils/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendEmailVerification, 
  sendPasswordResetEmail,
  reload 
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  arrayUnion,
  arrayRemove
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD3TIdmK5rxbKDmeq297LbSEgKJGi4aRtM",
  authDomain: "myfeestracker.firebaseapp.com",
  projectId: "myfeestracker",
  storageBucket: "myfeestracker.appspot.com",
  messagingSenderId: "1071435770593",
  appId: "1:1071435770593:web:c91d305f2367af6b8765a0",
  measurementId: "G-GV2JJT80BW"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ═══════════════════════════════════════════════════════════
//  SCHOOL OPERATIONS
// ═══════════════════════════════════════════════════════════

// Create a new school
export const createSchool = async (schoolName, email1, email2, schoolType) => {
  try {
    const schoolId = schoolName.trim().toLowerCase().replace(/\s+/g, '-');
    const schoolRef = doc(db, "schools", schoolId);
    
    // Check if school already exists
    const schoolSnap = await getDoc(schoolRef);
    if (schoolSnap.exists()) {
      return { success: false, error: "A school with this name already exists." };
    }
    
    const email1Lower = email1.trim().toLowerCase();
    
    const schoolData = {
      id: schoolId,
      displayName: schoolName.trim(),
      schoolType: schoolType,
      emails: [email1Lower],
      admins: [
        { email: email1Lower, createdAt: new Date().toISOString() }
      ],
      pendingAdmin: null,
      students: [],
      payments: [],
      settings: {
        name: schoolName.trim(),
        schoolType: schoolType,
        email: "",
        phone: "",
        currency: "UGX",
        address: "",
        district: "",
        country: ""
      },
      createdAt: new Date().toISOString()
    };
    
    await setDoc(schoolRef, schoolData);
    return { success: true, schoolId, schoolData };
  } catch (error) {
    console.error("Error creating school:", error);
    return { success: false, error: error.message };
  }
};

// Invite a second admin to the school
export const inviteSecondAdmin = async (schoolId, invitedEmail) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    const schoolSnap = await getDoc(schoolRef);
    if (!schoolSnap.exists()) return { success: false, error: "School not found." };
    
    const school = schoolSnap.data();
    const emailLower = invitedEmail.trim().toLowerCase();
    
    // Check max 2 admins
    if ((school.admins || []).length >= 2) {
      return { success: false, error: "This school already has 2 administrators." };
    }
    
    // Check not already an admin
    if ((school.emails || []).includes(emailLower)) {
      return { success: false, error: "This email is already an administrator." };
    }
    
    await updateDoc(schoolRef, {
      pendingAdmin: { email: emailLower, invitedAt: new Date().toISOString() }
    });
    
    return { success: true };
  } catch (error) {
    console.error("Error inviting admin:", error);
    return { success: false, error: error.message };
  }
};

// Cancel a pending admin invite
export const cancelAdminInvite = async (schoolId) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { pendingAdmin: null });
    return { success: true };
  } catch (error) {
    console.error("Error cancelling invite:", error);
    return { success: false, error: error.message };
  }
};

// Accept admin invite (called during sign-in when email matches pendingAdmin)
export const acceptAdminInvite = async (schoolId, email) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    const schoolSnap = await getDoc(schoolRef);
    if (!schoolSnap.exists()) return { success: false, error: "School not found." };
    
    const school = schoolSnap.data();
    const emailLower = email.trim().toLowerCase();
    
    if (!school.pendingAdmin || school.pendingAdmin.email !== emailLower) {
      return { success: false, error: "No pending invite for this email." };
    }
    
    if ((school.admins || []).length >= 2) {
      return { success: false, error: "School already has 2 administrators." };
    }
    
    await updateDoc(schoolRef, {
      emails: arrayUnion(emailLower),
      admins: arrayUnion({ email: emailLower, createdAt: new Date().toISOString() }),
      pendingAdmin: null
    });
    
    return { success: true };
  } catch (error) {
    console.error("Error accepting invite:", error);
    return { success: false, error: error.message };
  }
};

// Find school by pending invite email
export const findSchoolByPendingInvite = async (email) => {
  try {
    const emailLower = email.trim().toLowerCase();
    const schoolsRef = collection(db, "schools");
    const allSchools = await getDocs(schoolsRef);
    
    for (const docSnap of allSchools.docs) {
      const data = docSnap.data();
      if (data.pendingAdmin && data.pendingAdmin.email === emailLower) {
        return { success: true, schoolId: docSnap.id, data };
      }
    }
    return { success: false };
  } catch (error) {
    console.error("Error finding school by invite:", error);
    return { success: false, error: error.message };
  }
};

// Get school by ID
export const getSchool = async (schoolId) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    const schoolSnap = await getDoc(schoolRef);
    
    if (schoolSnap.exists()) {
      return { success: true, data: schoolSnap.data() };
    } else {
      return { success: false, error: "School not found." };
    }
  } catch (error) {
    console.error("Error getting school:", error);
    return { success: false, error: error.message };
  }
};

// Find school by name (for sign in)
export const findSchoolByName = async (schoolName) => {
  try {
    const schoolId = schoolName.trim().toLowerCase().replace(/\s+/g, '-');
    return await getSchool(schoolId);
  } catch (error) {
    console.error("Error finding school:", error);
    return { success: false, error: error.message };
  }
};

// Check if email belongs to a school (as admin or pending invite)
export const checkEmailInSchool = async (schoolId, email) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const emailLower = email.trim().toLowerCase();
    
    if (school.emails.includes(emailLower)) {
      return { success: true, authorized: true, isPending: false };
    }
    
    // Check if this email has a pending invite
    if (school.pendingAdmin && school.pendingAdmin.email === emailLower) {
      return { success: true, authorized: true, isPending: true };
    }
    
    return { success: true, authorized: false };
  } catch (error) {
    console.error("Error checking email:", error);
    return { success: false, error: error.message };
  }
};

// Update school settings
export const updateSchoolSettings = async (schoolId, settings) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { settings });
    return { success: true };
  } catch (error) {
    console.error("Error updating settings:", error);
    return { success: false, error: error.message };
  }
};

// Delete school
export const deleteSchool = async (schoolId) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    await deleteDoc(schoolRef);
    return { success: true };
  } catch (error) {
    console.error("Error deleting school:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  STUDENT OPERATIONS
// ═══════════════════════════════════════════════════════════

// Add student
export const addStudent = async (schoolId, student) => {
  try {
    const schoolRef = doc(db, "schools", schoolId);
    const studentData = {
      ...student,
      id: "s" + Date.now(),
      feesPaid: 0,
      createdAt: new Date().toISOString()
    };
    
    await updateDoc(schoolRef, {
      students: arrayUnion(studentData)
    });
    
    return { success: true, student: studentData };
  } catch (error) {
    console.error("Error adding student:", error);
    return { success: false, error: error.message };
  }
};

// Update student
export const updateStudent = async (schoolId, studentId, updatedData) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const students = school.students.map(s => 
      s.id === studentId ? { ...s, ...updatedData } : s
    );
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students });
    
    return { success: true };
  } catch (error) {
    console.error("Error updating student:", error);
    return { success: false, error: error.message };
  }
};

// Delete student
export const deleteStudent = async (schoolId, studentId) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const students = school.students.filter(s => s.id !== studentId);
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students });
    
    return { success: true };
  } catch (error) {
    console.error("Error deleting student:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  PAYMENT OPERATIONS
// ═══════════════════════════════════════════════════════════

// Add payment
export const addPayment = async (schoolId, payment, studentId, newFeesPaid) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const paymentData = {
      ...payment,
      id: "p" + Date.now(),
      createdAt: new Date().toISOString()
    };
    
    // Update student's feesPaid
    const students = school.students.map(s => 
      s.id === studentId ? { ...s, feesPaid: newFeesPaid } : s
    );
    
    const payments = [...(school.payments || []), paymentData];
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students, payments });
    
    return { success: true, payment: paymentData };
  } catch (error) {
    console.error("Error adding payment:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  STUDENT PROMOTION OPERATIONS
// ═══════════════════════════════════════════════════════════

// Promote a single student to the next class
export const promoteStudent = async (schoolId, studentId, newClass, newAcademicYear, newFeesRequired) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const students = school.students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          classId: newClass,
          academicYear: newAcademicYear,
          term: "Term 1",
          feesRequired: newFeesRequired,
          feesPaid: 0, // Reset fees for new year
          promotedAt: new Date().toISOString(),
          previousClass: s.classId,
          previousYear: s.academicYear
        };
      }
      return s;
    });
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students });
    
    return { success: true };
  } catch (error) {
    console.error("Error promoting student:", error);
    return { success: false, error: error.message };
  }
};

// Promote multiple students at once (bulk promotion)
export const promoteStudentsBulk = async (schoolId, studentIds, classMapping, newAcademicYear, feesMapping) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    let promotedCount = 0;
    
    const students = school.students.map(s => {
      if (studentIds.includes(s.id)) {
        const newClass = classMapping[s.id];
        const newFees = feesMapping[s.id] || s.feesRequired;
        
        if (newClass) {
          promotedCount++;
          return {
            ...s,
            classId: newClass,
            academicYear: newAcademicYear,
            term: "Term 1",
            feesRequired: newFees,
            feesPaid: 0,
            promotedAt: new Date().toISOString(),
            previousClass: s.classId,
            previousYear: s.academicYear
          };
        }
      }
      return s;
    });
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students });
    
    return { success: true, promotedCount };
  } catch (error) {
    console.error("Error promoting students:", error);
    return { success: false, error: error.message };
  }
};

// Mark student as completed/graduated
export const markStudentCompleted = async (schoolId, studentId) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const students = school.students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          status: "completed",
          completedAt: new Date().toISOString()
        };
      }
      return s;
    });
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { students });
    
    return { success: true };
  } catch (error) {
    console.error("Error marking student as completed:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  PASSWORD RESET
// ═══════════════════════════════════════════════════════════

// Send password reset email
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error) {
    console.error("Error sending password reset email:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  OTHER PAYMENTS OPERATIONS
// ═══════════════════════════════════════════════════════════

// Add other payment category
export const addPaymentCategory = async (schoolId, category) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const categories = school.paymentCategories || [];
    
    const categoryData = {
      id: "cat" + Date.now(),
      name: category.name.trim(),
      description: category.description?.trim() || "",
      createdAt: new Date().toISOString()
    };
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, {
      paymentCategories: [...categories, categoryData]
    });
    
    return { success: true, category: categoryData };
  } catch (error) {
    console.error("Error adding payment category:", error);
    return { success: false, error: error.message };
  }
};

// Delete payment category
export const deletePaymentCategory = async (schoolId, categoryId) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const categories = (school.paymentCategories || []).filter(c => c.id !== categoryId);
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { paymentCategories: categories });
    
    return { success: true };
  } catch (error) {
    console.error("Error deleting payment category:", error);
    return { success: false, error: error.message };
  }
};

// Add other payment record
export const addOtherPayment = async (schoolId, payment) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const otherPayments = school.otherPayments || [];
    
    const paymentData = {
      id: "op" + Date.now(),
      ...payment,
      createdAt: new Date().toISOString()
    };
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, {
      otherPayments: [...otherPayments, paymentData]
    });
    
    return { success: true, payment: paymentData };
  } catch (error) {
    console.error("Error adding other payment:", error);
    return { success: false, error: error.message };
  }
};

// Delete other payment record
export const deleteOtherPayment = async (schoolId, paymentId) => {
  try {
    const result = await getSchool(schoolId);
    if (!result.success) return result;
    
    const school = result.data;
    const otherPayments = (school.otherPayments || []).filter(p => p.id !== paymentId);
    
    const schoolRef = doc(db, "schools", schoolId);
    await updateDoc(schoolRef, { otherPayments });
    
    return { success: true };
  } catch (error) {
    console.error("Error deleting other payment:", error);
    return { success: false, error: error.message };
  }
};

// ═══════════════════════════════════════════════════════════
//  EXPORTS
// ═══════════════════════════════════════════════════════════

export { 
  auth, 
  db,
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendEmailVerification,
  sendPasswordResetEmail,
  reload 
};