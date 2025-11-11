"use client"
import { ArrowRight, Target, Rocket, TrendingUp, Award, Users, Briefcase } from 'lucide-react'

export default function Hero() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        {/* Enhanced animated background elements */}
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 py-24">
          <div className="text-center">
            {/* Enhanced Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 backdrop-blur-sm px-5 py-2.5 rounded-full border border-emerald-200/50 shadow-lg shadow-emerald-500/10 mb-8 animate-slide-up opacity-0 [--delay:0s]">
              <div className="relative">
                <Target className="w-4 h-4 text-emerald-600" />
                <div className="absolute inset-0 bg-emerald-600 blur-sm opacity-50"></div>
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Trusted by 10,000+ students worldwide
              </span>
              <Award className="w-4 h-4 text-amber-500" />
            </div>

            {/* Main Heading with enhanced gradient */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 mb-6 animate-fade-in opacity-0 [--delay:0.2s] leading-tight">
              Launch Your <br className="hidden md:block" />
              <span className="gradient-text-enhanced inline-block mt-2">Tech Career</span>
              <span className="inline-block ml-2 md:ml-4">Faster</span>
              <span className="text-emerald-600">.</span>
            </h1>

            {/* Enhanced subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-fade-in opacity-0 [--delay:0.4s] max-w-3xl mx-auto font-medium">
              Expert-led Courses · Real-world Internships · 1-on-1 Mentorship
            </p>

            {/* Description with icon */}
            <div className="flex items-center justify-center gap-3 text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-12 animate-fade-in opacity-0 [--delay:0.6s]">
              <Rocket className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <p>
                Get hands-on experience, industry connections, and personalized guidance to land your dream job in tech
              </p>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up opacity-0 [--delay:0.8s] mb-16">
              <a href="/signup" className="btn-primary-enhanced text-base md:text-lg group relative overflow-hidden">
                <span className="relative z-10 flex items-center">
                  Get Started Free
                  <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a href="/courses" className="btn-outline-enhanced text-green-500 text-base md:text-lg group">
                <Rocket className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Browse Courses
              </a>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 animate-fade-in opacity-0 [--delay:1s]">
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-4 shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-shadow">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">95%</div>
                <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Hiring Rate</div>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 mb-4 shadow-lg shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-shadow">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">50+</div>
                <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Expert Courses</div>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 mb-4 shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-shadow">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 to-sky-600 bg-clip-text text-transparent mb-2">200+</div>
                <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Hiring Partners</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <style jsx global>{`
        .btn-primary-enhanced {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 1rem 2rem;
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

        .btn-outline-enhanced {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 1rem 2rem;
          border-radius: 9999px;
          font-weight: 700;
          background: white;
          border: 2px solid transparent;
          background-clip: padding-box;
          position: relative;
          transition: all 0.3s ease;
        }
        .btn-outline-enhanced::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          padding: 2px;
          background: linear-gradient(135deg, #10b981, #14b8a6, #06b6d4);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .btn-outline-enhanced span {
          background: linear-gradient(135deg, #10b981, #14b8a6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .btn-outline-enhanced:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px -10px rgba(16, 185, 129, 0.3);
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
        }
      `}</style>
    </>
  )
}