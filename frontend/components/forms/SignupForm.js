"use client"

import { ArrowRight, Mail, Lock, User } from 'lucide-react'
import { useState } from 'react'

export default function SignupComponent() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('') // Added state for error messages

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('') // Clear previous errors

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }
    // Handle signup logic here
    console.log("Signup attempt with:", { name, email, password })
    // On successful signup, you might want to redirect or clear the form
  }

  return (
    <>
      {/* This section is now a responsive block, not a full-screen page.
        - Removed `min-h-screen`
        - Changed `p-4` to `py-16 sm:py-24 px-4` for better vertical spacing as a page section.
        - Kept `flex items-center justify-center` to center the card within the section.
      */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-16 sm:py-24 px-4">
        {/* === Background Elements === */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient orbs */}
          <div
            className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-emerald-400/30 via-teal-400/20 to-transparent rounded-full blur-3xl animate-float"
            style={{ animationDuration: '15s' }}
          ></div>
          <div
            className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-cyan-400/30 via-sky-400/20 to-transparent rounded-full blur-3xl animate-float"
            style={{ animationDelay: '5s', animationDuration: '18s' }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-teal-400/10 via-emerald-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse-slow"
          ></div>
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98140_1px,transparent_1px),linear-gradient(to_bottom,#10b98140_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>

        {/* === Signup Card === */}
        {/* The `max-w-md` class makes the card itself responsive. It will be 100% width on small screens and max-out at `md` on larger ones. */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-white/90 backdrop-blur-md border border-emerald-200/50 shadow-xl shadow-emerald-500/10 rounded-3xl p-8 sm:p-10 animate-slide-up opacity-0 [--delay:0s]">
            
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 animate-fade-in opacity-0 [--delay:0.2s]">
                Create Account<span className="text-emerald-600">.</span>
              </h1>
              <p className="text-gray-600 animate-fade-in opacity-0 [--delay:0.4s]">
                Start your journey with us today.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              
              {/* Full Name Input */}
              <div className="animate-fade-in opacity-0 [--delay:0.6s]">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <User className="w-5 h-5 text-gray-400" />
                  </span>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="animate-fade-in opacity-0 [--delay:0.8s]">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </span>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="animate-fade-in opacity-0 [--delay:1.0s]">
                 <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                   <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </span>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                  />
                </div>
              </div>
              
              {/* Confirm Password Input */}
              <div className="animate-fade-in opacity-0 [--delay:1.2s]">
                 <label htmlFor="confirm-password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                   <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </span>
                  <input
                    type="password"
                    id="confirm-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Error Message Display */}
              {error && (
                <div className="rounded-md border border-red-300 bg-red-50 p-3">
                  <p className="text-sm font-medium text-center text-red-700">
                    {error}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="animate-slide-up opacity-0 [--delay:1.4s] pt-2">
                <button type="submit" className="btn-primary-enhanced text-base w-full group relative overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center">
                    Create My Account
                    <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </form>

            {/* Footer Link */}
            <p className="text-center text-sm text-gray-600 mt-8 animate-fade-in opacity-0 [--delay:1.6s]">
              Already have an account?{" "}
              <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                Sign In
              </a>
            </p>

          </div>
        </div>
      </section>

      {/* === Styles (Copied from reference) === */}
      <style jsx global>{`
        .btn-primary-enhanced {
          display: inline-flex;
          align-items: center; /* Corrected typo */
          justify-content: center;
          padding: 0.75rem 1.5rem; /* Slightly smaller padding for form button */
          border-radius: 9999px;
          font-weight: 700;
          color: white;
          background: linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%);
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px -10px rgba(16, 185, 129, 0.5);
          position: relative;
        }
        .btn-primary-enhanced::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: linear-gradient(135deg, #059669 0%, #0d9488 50%, #0891b2 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .btn-primary-enhanced:hover::before {
          opacity: 1;
        }
        .btn-primary-enhanced:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 40px -15px rgba(16, 185, 129, 0.6);
        }
        
        .gradient-text-enhanced {
          background: linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradient-shift 3s ease infinite;
          background-size: 200% 200%;
        }
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(30px) rotate(15deg);
          }
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
          animation-delay: var(--delay, 0s);
          opacity: 0; /* Ensure it starts hidden */
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          animation-delay: var(--delay, 0s);
          opacity: 0; /* Ensure it starts hidden */
        }
      `}</style>
    </>
  )
}