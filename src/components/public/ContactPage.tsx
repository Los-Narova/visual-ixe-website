import React, { useState } from 'react';
import { Mail, MessageSquare, Building2, CheckCircle2 } from 'lucide-react';
import { validateEmail, validateFullName } from '../../lib/auth/validation.ts';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'general',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    const nameCheck = validateFullName(formData.name);
    if (!nameCheck.isValid) newErrors.name = nameCheck.error || '';

    const emailCheck = validateEmail(formData.email);
    if (!emailCheck.isValid) newErrors.email = emailCheck.error || '';

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a message with at least 10 characters.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Orbitseize Studios
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            Contact & Inquiries
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            Reach out regarding partnerships, academic collaboration, or enterprise inquiries into the Second Self framework.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Studio Contact Information */}
          <div className="md:col-span-5 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#172B45] mb-2">Direct Communications</h2>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                We review every inquiry thoughtfully. For research inquiries or confidential discussions with Orbitseize leadership, please use the direct channels below.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
                <Mail className="w-5 h-5 text-[#2865AD] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#172B45]">
                    General Inquiries
                  </div>
                  <div className="text-sm text-[#2865AD] font-medium mt-0.5">
                    inquiry@orbitseize.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
                <Building2 className="w-5 h-5 text-[#2865AD] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#172B45]">
                    Studio Operations
                  </div>
                  <div className="text-sm text-[#4E6A8C] mt-0.5">
                    Orbitseize Studios · Digital Systems
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
                <MessageSquare className="w-5 h-5 text-[#2865AD] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#172B45]">
                    Application Support
                  </div>
                  <div className="text-sm text-[#2865AD] font-medium mt-0.5">
                    support@orbitseize.com
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="md:col-span-7 bg-white/80 p-8 rounded-2xl border border-[rgba(23,62,112,0.12)] shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#172B45]">Inquiry Dispatched</h3>
                <p className="text-sm text-[#4E6A8C] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Orbitseize Studios. A member of our team will review your message and reply via email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', inquiryType: 'general', message: '' });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#2865AD] bg-[#EAF5FF] rounded-lg hover:bg-[#D8ECFF] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-lg font-bold text-[#172B45] mb-4">Send an Inquiry</h2>

                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Vance"
                    className={`w-full px-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                      errors.name ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className={`w-full px-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                      errors.email ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Inquiry Type */}
                <div>
                  <label htmlFor="inquiry-type" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Nature of Inquiry
                  </label>
                  <select
                    id="inquiry-type"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                  >
                    <option value="general">General Studio Inquiry</option>
                    <option value="partnership">Institutional / Academic Partnership</option>
                    <option value="press">Press & Media</option>
                    <option value="support">Application Feedback</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry..."
                    className={`w-full px-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                      errors.message ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors shadow-sm"
                >
                  {isSubmitting ? 'Transmitting Inquiry...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
