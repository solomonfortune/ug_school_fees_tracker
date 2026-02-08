import { sendEmailVerification, reload } from "firebase/auth";

// Check if user's email is verified
export const checkEmailVerification = async (user) => {
  if (!user) return false;
  
  try {
    await reload(user);
    return user.emailVerified;
  } catch (error) {
    console.error("Error checking email verification:", error);
    return false;
  }
};

// Send verification email (used for both initial send and resend)
export const sendVerificationEmail = async (user) => {
  if (!user) return { success: false, error: "No user provided" };
  
  try {
    await sendEmailVerification(user);
    return { success: true };
  } catch (error) {
    console.error("Error sending verification email:", error);
    if (error.code === 'auth/too-many-requests') {
      return { success: false, error: "Too many requests. Please wait a moment before trying again." };
    }
    return { success: false, error: error.message };
  }
};

// Alias for backward compatibility
export const resendVerificationEmail = sendVerificationEmail;

// Password strength validation
export const validatePasswordStrength = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push("At least 8 characters");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("At least one uppercase letter");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("At least one lowercase letter");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("At least one number");
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push("At least one symbol (!@#$%^&*...)");
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors,
    strength: getPasswordStrength(password)
  };
};

// Get password strength level
const getPasswordStrength = (password) => {
  let score = 0;
  
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;
  
  if (score <= 2) return { level: "weak", color: "var(--r500)", percent: 25 };
  if (score <= 4) return { level: "fair", color: "var(--a500)", percent: 50 };
  if (score <= 5) return { level: "good", color: "var(--b500)", percent: 75 };
  return { level: "strong", color: "var(--g500)", percent: 100 };
};