'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log('Contact form submitted:', formData)
    // You would typically send this data to an API endpoint
    alert('Message sent successfully!')
    setFormData({ fullName: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <div className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We&apos;d love to hear from you. Whether you have a question about
              our courses, internships, or anything else, our team is ready to
              answer all your questions.
            </p>
          </div>

          {/* Main Content: Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Column 1: Contact Info */}
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold text-gray-800">
                Contact Information
              </h2>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600">
                    <MapPin className="h-6 w-6" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Address</h3>
                  <p className="text-gray-600">
                    123 Tech Avenue, Suite 400
                    <br />
                    Bangalore, KA 560001
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600">
                    <Mail className="h-6 w-6" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Email</h3>
                  <p className="text-gray-600 hover:text-blue-600 transition">
                    <a href="mailto:hello@coursex.com">hello@coursex.com</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600">
                    <Phone className="h-6 w-6" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Phone</h3>
                  <p className="text-gray-600 hover:text-blue-600 transition">
                    <a href="tel:+911234567890">+91 123 456 7890</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 p-8 md:p-10 rounded-xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Question about courses"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Your message..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="text-right">
                    <button type="submit" className="btn-primary group">
                      Send Message
                      <Send className="inline-block ml-2 w-5 h-5 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Self-contained styling */}
      <style jsx global>{`
        .form-input {
          display: block;
          width: 100%;
          padding: 0.75rem 1rem; /* 12px 16px */
          border-radius: 0.5rem; /* 8px */
          border: 1px solid #d1d5db; /* border-gray-300 */
          background-color: #ffffff; /* bg-white */
          color: #111827; /* text-gray-900 */
          transition: border-color 0.2s ease-in-out,
            box-shadow 0.2s ease-in-out;
        }
        .form-input:focus {
          outline: none;
          border-color: #2563eb; /* border-blue-600 */
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2); /* ring-blue-600/20 */
        }
        textarea.form-input {
          padding-left: 1rem; /* Reset padding for textarea */
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          color: white;
          background-color: #0f172a; /* bg-slate-900 */
          transition: background-color 0.2s ease-in-out, transform 0.2s ease;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1),
            0 2px 4px -2px rgb(0 0 0 / 0.1);
        }
        .btn-primary:hover {
          background-color: #1e293b; /* bg-slate-800 */
          transform: translateY(-2px);
        }
        .btn-primary:hover .group-hover\\:translate-x-1 {
          transform: translateX(4px);
        }
      `}</style>
    </>
  )
}