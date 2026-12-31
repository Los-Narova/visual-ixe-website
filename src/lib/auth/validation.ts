/**
 * Validation utilities for VISUAL-IXE Authentication flows
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  errors?: string[];
}

export function validateFullName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Full name is required' };
  }
  if (trimmed.length < 2) {
    return { isValid: false, error: 'Full name must be at least 2 characters' };
  }
  if (trimmed.length > 70) {
    return { isValid: false, error: 'Full name cannot exceed 70 characters' };
  }
  return { isValid: true };
}

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Email address is required' };
  }
  // Standard RFC-compliant email regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(trimmed)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  return { isValid: true };
}

export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  if (!password) {
    return { isValid: false, error: 'Password is required', errors: ['Password is required'] };
  }
  if (password.length < 8) {
    errors.push('Must be at least 8 characters');
  }
  if (!/[A-Za-z]/.test(password)) {
    errors.push('Must include at least one letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Must include at least one number');
  }

  return {
    isValid: errors.length === 0,
    error: errors.length > 0 ? errors[0] : undefined,
    errors,
  };
}

export function validatePasswordConfirmation(password: string, confirmation: string): ValidationResult {
  if (!confirmation) {
    return { isValid: false, error: 'Please confirm your password' };
  }
  if (password !== confirmation) {
    return { isValid: false, error: 'Passwords do not match' };
  }
  return { isValid: true };
}

export function validateToken(token: string): ValidationResult {
  const trimmed = token.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Verification or reset token is required' };
  }
  if (trimmed.length < 6) {
    return { isValid: false, error: 'Invalid token format' };
  }
  return { isValid: true };
}
