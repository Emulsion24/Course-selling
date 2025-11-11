"use client"

import { motion } from 'framer-motion'
import { BookOpen, Award, Briefcase, Rocket } from 'lucide-react'

// Sample features data using the icons
const features = [
  {
    icon: Rocket,
    title: 'Expert-led Courses',
    description: 'Launch your new career with guidance from industry professionals.',
  },
  {
    icon: Award,
    title: 'Real-world Internships',
    description: 'Gain practical experience and build a portfolio that stands out.',
  },
  {
    icon: Briefcase,
    title: '1-on-1 Mentorship',
    description: 'Get personalized feedback and career advice to land your dream job.',
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Library',
    description: 'Access our full library of on-demand courses and resources.',
  },
]

// Array of colors for the card icons, pulled from your theme
const iconColors = [
  { from: 'from-emerald-500', to: 'to-teal-600', shadow: 'shadow-emerald-500/30' },
  { from: 'from-teal-500', to: 'to-cyan-600', shadow: 'shadow-teal-500/30' },
  { from: 'from-cyan-500', to: 'to-sky-600', shadow: 'shadow-cyan-500/30' },
  { from: 'from-sky-500', to: 'to-indigo-600', shadow: 'shadow-sky-500/30' },
]

/**
 * FeatureCard Component
 * This new component creates the "ultra-modern" card effect.
 */
const FeatureCard = ({ icon: Icon, title, description, index }) => {
  const colors = iconColors[index % iconColors.length];

  return (
    <div className="bg-white/90 backdrop-blur-md border border-emerald-200/50 shadow-xl shadow-emerald-500/10 rounded-3xl p-8 h-full
                    hover:scale-105 hover:shadow-emerald-500/20 transition-all duration-300">
      
      {/* Colorful Icon Background */}
      <div className={`mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.from} ${colors.to} ${colors.shadow} shadow-lg`}>
        <Icon className="w-8 h-8 text-white" />
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};


export default function FeaturesSection() {
  return (
    <>
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        
        {/* === Background Elements (Copied from Login.jsx) === */}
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


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Heading */}
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
            >
              Everything You Need to <br className="sm:hidden" />
              <span className="gradient-text-enhanced">Succeed</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Comprehensive programs designed to launch your career, led by
              industry experts.
            </motion.p>
          </div>

          {/* Features Grid */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              show: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <FeatureCard {...feature} index={i} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === Styles (Copied from Login.jsx for animations) === */}
      <style jsx global>{`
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
      `}</style>
    </>
  )
}