'use client'

import { useState } from 'react'
import { ScanLine, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

// Mock data for a successful verification
const mockCertificate = {
  id: '12345',
  studentName: 'Priya Sharma',
  courseName: 'Advanced Web Development',
  issueDate: 'October 25, 2024',
}

export default function VerifyCertificateForm() {
  const [certificateId, setCertificateId] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [certificateDetails, setCertificateDetails] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!certificateId) return

    // Reset previous states
    setStatus('loading')
    setCertificateDetails(null)
    setErrorMessage('')

    // Simulate API call
    setTimeout(() => {
      if (certificateId === mockCertificate.id) {
        setCertificateDetails(mockCertificate)
        setStatus('success')
      } else {
        setErrorMessage('Certificate not found or invalid. Please double-check the ID.')
        setStatus('error')
      }
    }, 1500) // 1.5 second delay
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 px-4 py-12">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Certificate Verification
            </h1>
            <p className="text-lg text-gray-600">
              Enter the certificate ID to verify its authenticity.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="certificateId"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Certificate ID
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <ScanLine className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    id="certificateId"
                    name="certificateId"
                    type="text"
                    autoComplete="off"
                    required
                    value={certificateId}
                    onChange={(e) => setCertificateId(e.target.value)}
                    className="form-input"
                    placeholder="e.g., 12345"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="btn-primary w-full group"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="inline-block mr-2 w-5 h-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify Certificate
                      <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Result Section */}
          <div className="mt-8 w-full">
            {/* Success Message */}
            {status === 'success' && certificateDetails && (
              <div className="result-card bg-green-50 border-green-500 text-green-800">
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-8 h-8 mr-3 text-green-600" />
                  <h3 className="text-2xl font-semibold">
                    Certificate Verified!
                  </h3>
                </div>
                <div className="space-y-2 text-lg">
                  <p>
                    <strong>Student Name:</strong> {certificateDetails.studentName}
                  </p>
                  <p>
                    <strong>Course Name:</strong> {certificateDetails.courseName}
                  </p>
                  <p>
                    <strong>Issue Date:</strong> {certificateDetails.issueDate}
                  </p>
                  <p>
                    <strong>Certificate ID:</strong> {certificateDetails.id}
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
              <div className="result-card bg-red-50 border-red-500 text-red-800">
                <div className="flex items-center">
                  <AlertCircle className="w-8 h-8 mr-3 text-red-600" />
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Verification Failed</h3>
                    <p>{errorMessage}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Self-contained styling */}
      <style jsx global>{`
        .form-input {
          display: block;
          width: 100%;
          padding-left: 2.75rem; /* 44px */
          padding-top: 0.75rem; /* 12px */
          padding-bottom: 0.75rem; /* 12px */
          border-radius: 0.5rem; /* 8px */
          border: 1px solid #d1d5db; /* border-gray-300 */
          background-color: #f9fafb; /* bg-gray-50 */
          color: #111827; /* text-gray-900 */
          transition: border-color 0.2s ease-in-out,
            box-shadow 0.2s ease-in-out;
        }
        .form-input:focus {
          outline: none;
          border-color: #2563eb; /* border-blue-600 */
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2); /* ring-blue-600/20 */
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
        .btn-primary:disabled {
          background-color: #475569; /* bg-slate-600 */
          cursor: not-allowed;
          transform: none;
        }
        .result-card {
          border-left-width: 4px;
          border-radius: 0.5rem;
          padding: 1.5rem; /* p-6 */
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1),
            0 2px 4px -2px rgb(0 0 0 / 0.1);
        }
      `}</style>
    </>
  )
}