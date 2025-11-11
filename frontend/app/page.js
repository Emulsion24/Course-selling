
"use client"
import Hero from '@/components/layout/Hero'
import FeatureCard from '@/components/features/FeatureCard'
import TestimonialCard from '@/components/features/TestimonialCard'
import CoursesCard from '@/components/features/CoursesCard'   
import Link from 'next/link'

import { motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Users,
  Award,
  Target,
  Code,
  Star,
  ArrowRight,
  Sparkles,
  TrendingUp,
  CheckCircle,
} from 'lucide-react'



// Main Homepage Component
export default function Home() {
  

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Product Designer',
      content: 'Joining CourseX helped me land my first tech job. The UI/UX courses were engaging and industry-focused!',
      rating: 5,
    },
    {
      name: 'Rahul Kumar',
      role: 'Software Engineer',
      content: 'The 1-on-1 mentorship was a game-changer. My mentor guided me through my portfolio and interview prep.',
      rating: 5,
    },
    {
      name: 'Meera Das',
      role: 'Data Science Intern',
      content: 'The internship program gave me the real-world experience I was missing. Highly recommended!',
      rating: 5,
    },
  ]

  const howItWorksSteps = [
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Explore Courses',
      description: 'Browse top-rated courses and programs led by industry experts.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: 'Build Real Projects',
      description: 'Apply your new skills by building portfolio-worthy projects.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: 'Land Your Dream Job',
      description: 'Use your new skills, certificate, and portfolio to get hired.',
      gradient: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <div className="overflow-hidden">
      <Hero />

       <FeatureCard/>

      {/* How It Works Section - REDESIGNED */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white mb-6 border border-white/20 animate-fade-in-down">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold tracking-wider">HOW IT WORKS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up">
              Your Path to Success
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Just a few simple steps to get started on your new career path.
            </p>
          </div>

          <div className="relative">
            {/* Animated flowing connection line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 -mt-16 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full opacity-50 animate-flow"></div>
            </div>

            {/* Steps Grid */}
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {howItWorksSteps.map((step, idx) => (
                <div 
                  key={step.title} 
                  className="group relative animate-fade-in-up"
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    {/* Step number badge */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      {idx + 1}
                    </div>

                    {/* Icon with glow effect */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mx-auto`}>
                        {step.icon}
                      </div>
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4 text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-center leading-relaxed">
                      {step.description}
                    </p>

                    {/* Check mark */}
                    <div className="mt-6 flex justify-center">
                      <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                    </div>

                    {/* Bottom gradient accent */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.gradient} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                  </div>

                  {/* Arrow connector */}
                  {idx < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-8 h-8 text-purple-400 animate-bounce-horizontal" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - REDESIGNED */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-purple-50">
        {/* Decorative animated blobs */}
        <div className="absolute inset-0 overflow-hidden opacity-40">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full text-orange-600 mb-6 border border-orange-200 shadow-sm">
              <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
              <span className="text-sm font-semibold tracking-wider">TESTIMONIALS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-transparent bg-clip-text">
                Students Say
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Success stories from our growing community.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={testimonial.name}
                className="animate-fade-in-up"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 text-gray-600 text-sm">
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="font-medium">Joined by 50,000+ students worldwide</span>
            </div>
          </div>
        </div>
      </section>
  <CoursesCard/>
     

      {/* Global Styles */}
      <style jsx global>{`
        .section-title {
          font-size: 2.5rem;
          line-height: 1.2;
          font-weight: 700;
          color: #111827;
          margin-bottom: 1rem;
        }
        @media (min-width: 768px) {
          .section-title {
            font-size: 3rem;
          }
        }
        .section-subtitle {
          font-size: 1.125rem;
          line-height: 1.75rem;
          color: #4b5563;
          max-width: 42rem;
          margin-left: auto;
          margin-right: auto;
        }

        /* Keyframe Animations */
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes scale-in {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes bounce-horizontal {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(10px);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(20px);
          }
        }

        @keyframes flow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        /* Animation Classes */
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out forwards;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out forwards;
        }

        .animate-bounce-horizontal {
          animation: bounce-horizontal 2s ease-in-out infinite;
        }

        .animate-float {
          animation: float linear infinite;
        }

        .animate-flow {
          animation: flow 3s linear infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        /* Animation Delays */
        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        /* Background Patterns */
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        /* Feature Card Colors */
        .bg-blue-100 { background-color: #DBEAFE; }
        .text-blue-600 { color: #2563EB; }
        .bg-purple-100 { background-color: #EDE9FE; }
        .text-purple-600 { color: #7C3AED; }
        .bg-green-100 { background-color: #D1FAE5; }
        .text-green-600 { color: #059669; }
        .bg-yellow-100 { background-color: #FEF9C3; }
        .text-yellow-600 { color: #D97706; }
      `}</style>
    </div>
  )
}


