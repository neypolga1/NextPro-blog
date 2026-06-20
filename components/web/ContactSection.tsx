'use client'

import React, { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, Loader2, Sparkles } from 'lucide-react'

// Custom Twitter icon to avoid version discrepancies
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

export default function ContactSection() {
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill in all required fields.')
      return
    }

    setErrorMsg('')
    setIsSubmitting(true)

    // Simulate server submission delay
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      // Reset form
      setFormData({
        name: '',
        email: '',
        topic: 'General Inquiry',
        message: ''
      })
    }, 1500)
  }

  return (
    <section 
      id="contact-section"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-white dark:bg-[#09090b] transition-colors duration-300 border-t border-zinc-100 dark:border-zinc-900"
    >
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 dark:bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Info & Branding */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 dark:bg-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-300 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                <span>We're Here to Help</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
                Get in touch with the{' '}
                <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 dark:from-purple-400 dark:via-violet-300 dark:to-indigo-300 bg-clip-text text-transparent">
                  NextPro team
                </span>
              </h2>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed max-w-lg">
                Have questions about our AI tools, enterprise plans, or just want to say hello? Drop us a line and we'll get back to you within 24 hours.
              </p>
            </div>

            {/* Icon Supported Details */}
            <div className="space-y-6 pt-4">
              {/* Detail 1: Email */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10 text-purple-600 dark:text-purple-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Email Us</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">support@nextpro.com</p>
                </div>
              </div>

              {/* Detail 2: HQ Location */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10 text-purple-600 dark:text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Location</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Remote-first • HQ in San Francisco, CA</p>
                </div>
              </div>

              {/* Detail 3: Social link */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10 text-purple-600 dark:text-purple-400">
                  <TwitterIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Follow Us</h4>
                  <a 
                    href="https://twitter.com/nextpro" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm text-purple-600 dark:text-purple-400 hover:underline mt-1 block"
                  >
                    @nextpro_app
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="relative">
            <div className="bg-zinc-50 dark:bg-white/5 backdrop-blur-md border border-zinc-200 dark:border-white/10 rounded-2xl p-8 shadow-xl">
              
              {submitSuccess ? (
                /* Success Message State */
                <div className="text-center py-12 space-y-4">
                  <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-500/20 text-emerald-500 mb-2">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Message Sent!</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                    Thank you! Your message has been sent successfully. We will review your request and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-6 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* Standard Contact Form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">Send us a message</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Fill out the form below and our response team will be in touch.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 text-xs rounded-lg bg-red-500/10 text-red-500 border border-red-500/20">
                      {errorMsg}
                    </div>
                  )}

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Full Name <span className="text-purple-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950/40 text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Email Address <span className="text-purple-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950/40 text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  {/* Topic Dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="topic" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Topic / Subject
                    </label>
                    <div className="relative">
                      <select
                        id="topic"
                        name="topic"
                        value={formData.topic}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950/40 text-sm text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-1 focus:ring-purple-500 appearance-none transition-all cursor-pointer"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Technical Support / Bug Report">Technical Support / Bug Report</option>
                        <option value="Enterprise & Creator Plans">Enterprise & Creator Plans</option>
                        <option value="Feedback & Feature Requests">Feedback & Feature Requests</option>
                      </select>
                      {/* Custom select down indicator chevron */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Message <span className="text-purple-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950/40 text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
