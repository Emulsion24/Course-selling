"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
  MapPin,
  Calendar,
  DollarSign,
  Building,
  ClipboardCheck,
  MessageSquare,
  Rocket,
} from "lucide-react";

// --- Mock Data ---

const featuredInternships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Nexus Technologies",
    location: "Remote",
    duration: "3 Months",
    stipend: "$2,000 /month",
    href: "/internships/frontend-developer",
  },
  {
    id: 2,
    title: "UI/UX Design Intern",
    company: "Aura Creatives",
    location: "New York, NY",
    duration: "6 Months",
    stipend: "$2,500 /month",
    href: "/internships/ui-ux-design",
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Quantum Analytics",
    location: "Remote",
    duration: "3 Months",
    stipend: "$3,000 /month",
    href: "/internships/data-science",
  },
  {
    id: 4,
    title: "Product Manager Intern",
    company: "Innovate Co.",
    location: "San Francisco, CA",
    duration: "3 Months",
    stipend: "Competitive",
    href: "/internships/product-manager",
  },
  {
    id: 5,
    title: "Backend Engineer Intern",
    company: "Cortex Solutions",
    location: "Remote",
    duration: "6 Months",
    stipend: "$2,800 /month",
    href: "/internships/backend-engineer",
  },
  {
    id: 6,
    title: "Digital Marketing Intern",
    company: "Growthify",
    location: "Austin, TX",
    duration: "3 Months",
    stipend: "$1,800 /month",
    href: "/internships/digital-marketing",
  },
];

const benefits = [
  {
    icon: Briefcase,
    title: "Real-World Projects",
    description:
      "Work on impactful projects. Build a portfolio that gets you hired.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Learn from industry veterans who are dedicated to your growth.",
  },
  {
    icon: TrendingUp,
    title: "Career Acceleration",
    description:
      "Our top interns often receive full-time offers from partner companies.",
  },
];

const steps = [
  {
    icon: ClipboardCheck,
    title: "1. Find & Apply",
    description:
      "Browse openings and submit your application with a single click.",
  },
  {
    icon: MessageSquare,
    title: "2. Interview",
    description:
      "Showcase your skills and passion in interviews with hiring managers.",
  },
  {
    icon: Rocket,
    title: "3. Get Hired",
    description:
      "Start your journey, gain invaluable experience, and launch your career.",
  },
];

// --- Animation Variants ---

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeInOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

// --- Page Component ---

export default function InternshipPage() {
  return (
    <div className="bg-white text-slate-900 overflow-hidden">
      {/* 1. Hero Section */}
      <motion.section
        className="bg-gradient-to-b from-white to-sky-50 py-24 sm:py-32"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
            Find Your Internship
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Gain real-world experience, build your portfolio, and kickstart your
            career with top companies.
          </p>
          <a
            href="#featured-internships"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-lg font-semibold text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
          >
            Browse Openings
            <ArrowRight className="w-5 h-5 transition-transform duration-200 ease-in-out group-hover:translate-x-1" />
          </a>
        </div>
      </motion.section>

      {/* 2. Why Choose Us Section */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why Intern with <span className="text-sky-600">CourseX</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center p-8 border border-gray-100 rounded-xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300"
                  variants={fadeIn}
                >
                  <div className="flex justify-center items-center mb-4">
                    <div className="bg-sky-100 text-sky-600 p-4 rounded-full">
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 3. Featured Internships Section */}
      <motion.section
        id="featured-internships"
        className="py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Featured Internships
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredInternships.map((internship) => (
              <motion.div
                key={internship.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 group"
                variants={fadeIn}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gray-100 p-3 rounded-lg border border-gray-200">
                      <Building className="w-8 h-8 text-gray-500" />
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        internship.location === "Remote"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {internship.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-sky-600 transition-colors">
                    {internship.title}
                  </h3>
                  <p className="text-md text-slate-600 mb-4">
                    {internship.company}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4" />
                      <span>{internship.stipend}</span>
                    </div>
                  </div>

                  <a
                    href={internship.href}
                    className="block w-full text-center bg-sky-500 text-white font-semibold py-2.5 rounded-lg transition-all duration-300 hover:bg-sky-600"
                  >
                    View Details
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. How It Works Section */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 relative">
            {/* Dashed connecting lines */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-2/3"
            >
              <div className="relative w-full flex justify-between">
                <div className="w-1/2 border-t-2 border-dashed border-gray-300"></div>
                <div className="w-1/2 border-t-2 border-dashed border-gray-300"></div>
              </div>
            </div>

            {steps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={index}
                  className="relative text-center p-6 z-10"
                  variants={fadeIn}
                >
                  <div className="flex justify-center items-center mb-4">
                    <div className="bg-sky-100 text-sky-600 p-5 rounded-full ring-8 ring-white shadow-md">
                      <StepIcon className="w-8 h-8" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
