/**
 * Security utilities for the Dog Coin wallet application
 */

// Validate email format
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate wallet address format (basic validation)
export const validateAddress = (address: string): boolean => {
  return address.length > 0 && address.length <= 256
}

// Validate transaction amount
export const validateAmount = (amount: number, maxAmount: number): boolean => {
  return amount > 0 && amount <= maxAmount && !isNaN(amount)
}

// Sanitize user input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 256)
}

// Rate limiting helper
export const createRateLimiter = (maxAttempts: number, windowMs: number) => {
  const attempts: Map<string, number[]> = new Map()

  return (key: string): boolean => {
    const now = Date.now()
    const userAttempts = attempts.get(key) || []

    // Remove old attempts outside the window
    const recentAttempts = userAttempts.filter((time) => now - time < windowMs)

    if (recentAttempts.length >= maxAttempts) {
      return false // Rate limit exceeded
    }

    recentAttempts.push(now)
    attempts.set(key, recentAttempts)
    return true
  }
}

// Validate password strength
export const validatePasswordStrength = (password: string): { isStrong: boolean; errors: string[] } => {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain an uppercase letter')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain a lowercase letter')
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain a number')
  }

  return {
    isStrong: errors.length === 0,
    errors,
  }
}

// Secure token generation
export const generateSecureToken = (length: number = 32): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}
