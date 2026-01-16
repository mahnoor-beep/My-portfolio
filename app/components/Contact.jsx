"use client";

import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Contact = () => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-5 lg:px-10">
      {/* Background - Theme aware */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-black via-gray-950 to-gray-900' 
          : 'bg-gradient-to-br from-indigo-50 via-purple-50 via-pink-50 to-indigo-50'
      }`}></div>
      
      {/* Animated gradient blobs - Theme aware */}
      <div className={`absolute top-20 left-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob transition-opacity duration-300 ${
        isDark ? 'bg-purple-900/20' : 'bg-indigo-200/20'
      }`}></div>
      <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 transition-opacity duration-300 ${
        isDark ? 'bg-gray-800/30' : 'bg-pink-200/20'
      }`}></div>
      <div className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000 transition-opacity duration-300 ${
        isDark ? 'bg-purple-800/20' : 'bg-purple-200/20'
      }`}></div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 transition-colors duration-300 ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Get In Touch
            </h2>
            <p className={`text-lg md:text-xl leading-relaxed transition-colors duration-300 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Have a project in mind or want to collaborate? I&apos;d love to hear from you. Let&apos;s create something amazing together!
            </p>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className={`backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-2xl border transition-colors duration-300 ${
              isDark 
                ? 'bg-gray-900/90 border-gray-800/50' 
                : 'bg-white/90 border-gray-200/50'
            }`}>
              <h3 className={`text-3xl font-bold mb-6 transition-colors duration-300 ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:border-purple-500 focus:outline-none transition-colors duration-300 ${
                      isDark 
                        ? 'border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-500' 
                        : 'border-gray-200 bg-white text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:border-purple-500 focus:outline-none transition-colors duration-300 ${
                      isDark 
                        ? 'border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-500' 
                        : 'border-gray-200 bg-white text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="john@example.com"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:border-purple-500 focus:outline-none transition-colors duration-300 ${
                      isDark 
                        ? 'border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-500' 
                        : 'border-gray-200 bg-white text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="Project Inquiry"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:border-purple-500 focus:outline-none transition-colors duration-300 resize-none ${
                      isDark 
                        ? 'border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-500' 
                        : 'border-gray-200 bg-white text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold text-lg shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>

                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-xl bg-green-900/30 border-2 border-green-700/50 text-green-400 flex items-center gap-3 animate-fadeIn">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-semibold">Message sent successfully! I'll get back to you soon.</span>
                  </div>
                )}
              </form>
            </div>

            {/* Decorative elements - Dark purple theme */}
            <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-purple-900/30 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -z-10 -bottom-10 -left-10 w-32 h-32 bg-gray-800/30 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
