'use client'

import React, { useState } from 'react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { doc, setDoc } from 'firebase/firestore'
import { Coins, AlertCircle, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react'
import { validateEmail, sanitizeInput } from '@/lib/security'

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address')
      }

      const sanitizedName = sanitizeInput(name)
      const sanitizedEmail = sanitizeInput(email)

      if (isSignUp) {
        if (!sanitizedName) {
          throw new Error('Please enter your name')
        }
        if (password.length < 8) {
          throw new Error('Password must be at least 8 characters')
        }

        const userCredential = await createUserWithEmailAndPassword(auth, sanitizedEmail, password)
        const uid = userCredential.user.uid

        await setDoc(doc(db, 'users', uid), {
          uid,
          email: sanitizedEmail,
          name: sanitizedName,
          isAdmin: false,
          createdAt: new Date(),
          isFrozen: false,
          wallet: {
            balance: 100,
            totalSent: 0,
            totalReceived: 0,
            transactions: [],
          },
        })
      } else {
        await signInWithEmailAndPassword(auth, sanitizedEmail, password)
      }

      router.push('/dashboard')
    } catch (err: any) {
      const errorMessage = err.message || 'Authentication failed'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-500/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 -right-4 w-72 h-72 bg-violet-500/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      <Card className="w-full max-w-md bg-slate-900/40 backdrop-blur-xl border-slate-800 shadow-2xl relative z-10 overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent" />

        <CardHeader className="space-y-4 pb-8 text-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-slate-900 p-3 rounded-2xl border border-slate-800">
                <Coins className="w-8 h-8 text-indigo-400" />
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <CardTitle className="text-3xl font-black tracking-tight text-white">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </CardTitle>
            <CardDescription className="text-slate-400 text-sm">
              {isSignUp ? 'Start your journey with Dog Coin today' : 'Manage your digital assets securely'}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleAuth} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Full Name</label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-950/50 border-slate-800 focus:border-indigo-500/50 focus:ring-indigo-500/20 transition-all h-11"
                  required={isSignUp}
                  disabled={loading}
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
              <Input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-950/50 border-slate-800 focus:border-indigo-500/50 focus:ring-indigo-500/20 transition-all h-11"
                required
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950/50 border-slate-800 focus:border-indigo-500/50 focus:ring-indigo-500/20 transition-all h-11 pr-10"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {isSignUp && password && (
                <p className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1.5 ml-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Min. 8 characters with numbers and symbols
                </p>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                <p className="text-xs font-medium text-rose-200">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold h-11 shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {isSignUp ? 'Launch Wallet' : 'Secure Sign In'}
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900/40 px-2 text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp)
                setError('')
              }}
              className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {isSignUp ? (
                <span className="flex items-center justify-center gap-2">
                  Already have an account? <span className="text-white underline underline-offset-4 decoration-indigo-500/50">Sign In</span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  New to Dog Coin? <span className="text-white underline underline-offset-4 decoration-indigo-500/50">Register App</span>
                </span>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800 text-center space-y-3">
            <p className="text-[10px] text-slate-500 leading-relaxed max-w-[280px] mx-auto">
              By continuing, you agree to our{' '}
              <a href="/terms" className="text-slate-300 hover:text-indigo-400 hover:underline">Terms</a>
              {' '}and{' '}
              <a href="/privacy" className="text-slate-300 hover:text-indigo-400 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
