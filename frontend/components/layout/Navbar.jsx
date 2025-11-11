"use client";

import { useState, useEffect } from "react";
import Link from "next/link"; // ✅ Correct Link import
import { Menu, X, ChevronDown, Sparkles } from "lucide-react"; // ✅ Removed Link from here

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Internships", href: "/internships" },
    { name: "Mentorship", href: "/mentorship" },
    { name: "Contact", href: "/contact" },
  ];

  const courseLinks = [
    { name: "All Courses", href: "/courses", icon: "📚" },
    { name: "Web Development", href: "/courses/web-dev", icon: "💻" },
    { name: "Data Science", href: "/courses/data-science", icon: "📊" },
    { name: "UX/UI Design", href: "/courses/ux-ui", icon: "🎨" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl shadow-lg shadow-black/5"
          : "bg-gradient-to-b from-white/90 to-white/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* ✅ Fixed Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group hover:scale-105 transition-transform duration-300"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-r from-violet-600 to-indigo-600 p-2 rounded-lg shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>

            <span className="text-2xl font-extrabold bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
              CourseX
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <div className="relative group">
              <button
                onMouseEnter={() => setCoursesOpen(true)}
                onMouseLeave={() => setCoursesOpen(false)}
                className="flex items-center gap-1 px-4 py-2 rounded-full text-gray-700 hover:text-violet-600 font-medium transition-all duration-200 hover:bg-violet-50"
              >
                Courses
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    coursesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                onMouseEnter={() => setCoursesOpen(true)}
                onMouseLeave={() => setCoursesOpen(false)}
                className={`absolute left-0 mt-2 w-56 transition-all duration-300 origin-top ${
                  coursesOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/10 border border-gray-100 overflow-hidden">
                  <div className="p-2">
                    {courseLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:text-violet-600 hover:bg-violet-50 transition-all duration-200 group"
                        onClick={() => setCoursesOpen(false)}
                      >
                        <span className="text-xl group-hover:scale-110 transition-transform duration-200">
                          {link.icon}
                        </span>
                        <span className="font-medium text-sm">{link.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-full text-gray-700 hover:text-violet-600 font-medium transition-all duration-200 hover:bg-violet-50"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/verify-certificate"
              className="px-4 py-2 rounded-full text-gray-700 hover:text-violet-600 font-medium text-sm transition-all duration-200 hover:bg-violet-50"
            >
              Verify
            </a>
            <a
              href="/login"
              className="px-4 py-2 rounded-full text-gray-700 hover:text-violet-600 font-medium text-sm transition-all duration-200 hover:bg-violet-50"
            >
              Login
            </a>
            <a
              href="/signup"
              className="relative px-6 py-2.5 rounded-full font-semibold text-sm text-white overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 transition-transform duration-300 group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative">Sign Up</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-xl text-gray-700 hover:text-violet-600 hover:bg-violet-50 transition-all duration-200"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 pt-2 bg-gradient-to-b from-white/50 to-white/90 backdrop-blur-xl">
          <div className="space-y-1">
            {/* Mobile Courses */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-100">
              <button
                onClick={() => setCoursesOpen(!coursesOpen)}
                className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:text-violet-600 font-medium transition-colors duration-200"
              >
                Courses
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    coursesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  coursesOpen ? "max-h-64" : "max-h-0"
                }`}
              >
                <div className="px-2 pb-2 space-y-1 bg-violet-50/50">
                  {courseLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-700 hover:text-violet-600 hover:bg-white/80 transition-all duration-200"
                      onClick={() => {
                        setCoursesOpen(false);
                        setIsOpen(false);
                      }}
                    >
                      <span className="text-lg">{link.icon}</span>
                      <span className="text-sm font-medium">{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Other Mobile Links */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-white/80 font-medium transition-all duration-200 backdrop-blur-sm border border-gray-100 bg-white/60"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Auth Links */}
            <div className="pt-4 space-y-2">
              <a
                href="/verify-certificate"
                className="block px-4 py-3 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-white/80 font-medium transition-all duration-200 backdrop-blur-sm border border-gray-100 bg-white/60"
                onClick={() => setIsOpen(false)}
              >
                Verify Certificate
              </a>
              <a
                href="/login"
                className="block px-4 py-3 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-white/80 font-medium transition-all duration-200 backdrop-blur-sm border border-gray-100 bg-white/60"
                onClick={() => setIsOpen(false)}
              >
                Login
              </a>
              <a
                href="/signup"
                className="block text-center px-4 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/30"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
