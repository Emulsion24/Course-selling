"use client";
import Link from 'next/link'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from 'react-icons/fa'
// NEW: Imported an icon for the newsletter input
import { FiMail } from 'react-icons/fi'

export default function Footer() {
  // Your data structures are perfect, no changes needed
  const footerSections = [
    {
      title: 'Offerings',
      links: [
        { name: 'All Courses', href: '/courses' },
        { name: 'Internships', href: '/internships' },
        { name: 'Mentorship', href: '/mentorship' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', href: '/blog' },
        { name: 'Student Help', href: '/help' },
        { name: 'Verify Certificate', href: '/verify-certificate' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms', href: '/terms' },
        { name: 'Privacy', href: '/privacy' },
        { name: 'Refunds', href: '/refunds' },
      ],
    },
  ]

  const socialLinks = [
    {
      icon: <FaFacebook size={20} />,
      href: '#',
      label: 'Facebook',
    },
    {
      icon: <FaTwitter size={20} />,
      href: '#',
      label: 'Twitter',
    },
    {
      icon: <FaInstagram size={20} />,
      href: '#',
      label: 'Instagram',
    },
    {
      icon: <FaLinkedin size={20} />,
      href: '#',
      label: 'LinkedIn',
    },
  ]

  return (
    // UPDATED: Using bg-gray-900 and text-gray-300 for a softer, modern feel
    <footer className="bg-gray-900 text-gray-300">
      {/*
        HERE IS THE CHANGE:
        The max-width is now 'max-w-5xl' (1024px) instead of 'max-w-7xl' (1280px)
        to make the footer content narrower.
      */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* Top section: Brand and Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-3xl font-bold text-white mb-4 block"
            >
              CourseX®
            </Link>
            <p className="text-sm text-gray-400 max-w-xs">
              Empowering students to build successful careers through quality
              education and mentorship.
            </p>
          </div>

          {/* Links Columns Wrapper (Your original responsive grid was great!) */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm hover:text-white hover:underline transition-all duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* NEW: Newsletter Section (Zone 2) */}
        <div className="border-t border-gray-800 pt-12 mt-12 mb-12">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-xl font-semibold text-white mb-3">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-gray-400 mb-6">
              Get the latest news, course updates, and special offers delivered
              straight to your inbox.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative flex-grow">
                <FiMail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="w-full bg-gray-800 text-white border border-gray-700 rounded-md py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-sky-500 text-white font-semibold px-6 py-2.5 rounded-md hover:bg-sky-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* UPDATED: Bottom section (Zone 3) - Copyright & Socials */}
        <div className="border-t border-gray-800 pt-8">
          {/*
            NEW: Responsive flex layout:
            - Mobile: Column (reversed, so socials are on top)
            - sm+: Row (side-by-side)
          */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-6">
            <p className="text-sm text-gray-400 text-center sm:text-left">
              &copy; {new Date().getFullYear()} CourseX®. All rights reserved.
            </p>
            
            {/* MOVED: Social links are here now */}
            <div className="flex justify-center sm:justify-end space-x-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  // NEW: Added a colorful hover effect
                  className="text-gray-500 hover:text-sky-400 transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  )
}