"use client";

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Service = () => {
  const { isDark } = useTheme();
  const services = [
    {
      id: 1,
      title: "Desktop Applications",
      description: "Building robust and scalable desktop applications using modern frameworks and technologies. I create efficient, user-friendly software solutions for Windows, macOS, and cross-platform environments.",
      icon: (
        <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      gradient: "from-purple-600 to-purple-700",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400"
    },
    {
      id: 2,
      title: "Web Applications",
      description: "Developing responsive and interactive web applications with cutting-edge technologies. I build fast, secure, and scalable web solutions that deliver exceptional user experiences across all devices.",
      icon: (
        <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      gradient: "from-purple-600 to-purple-800",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400"
    },
    {
      id: 3,
      title: "UI/UX Design & Frontend Development",
      description: "Creating beautiful, intuitive user interfaces with modern design principles. I combine creative design thinking with technical expertise to build engaging frontend experiences that users love.",
      icon: (
        <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      gradient: "from-purple-700 to-purple-600",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400"
    }
  ];

  return (
    <section id="service" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-5 lg:px-10">
      {/* Background - Theme aware */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-black via-gray-950 to-gray-900' 
          : 'bg-gradient-to-br from-slate-50 via-white to-slate-50'
      }`}></div>
      
      {/* Animated gradient blobs - Theme aware */}
      <div className={`absolute top-20 right-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob transition-opacity duration-300 ${
        isDark ? 'bg-purple-900/20' : 'bg-purple-200/20'
      }`}></div>
      <div className={`absolute bottom-20 left-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 transition-opacity duration-300 ${
        isDark ? 'bg-gray-800/30' : 'bg-purple-100/20'
      }`}></div>
      <div className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000 transition-opacity duration-300 ${
        isDark ? 'bg-purple-800/20' : 'bg-pink-100/20'
      }`}></div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 transition-colors duration-300 ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            My Services
          </h2>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto transition-colors duration-300 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Comprehensive solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:-translate-y-2 border overflow-hidden ${
                isDark 
                  ? 'bg-gray-900 border-gray-800' 
                  : 'bg-white border-gray-200'
              }`}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Animated border gradient */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-6 inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br ${service.gradient} text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                  {service.icon}
                </div>
                
                {/* Title */}
                <h3 className={`text-2xl font-bold mb-4 ${service.textColor} group-hover:text-purple-300 transition-colors duration-300`}>
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className={`leading-relaxed transition-colors duration-300 ${
                  isDark 
                    ? 'text-gray-400 group-hover:text-gray-300' 
                    : 'text-gray-600 group-hover:text-gray-700'
                }`}>
                  {service.description}
                </p>
              </div>

              {/* Decorative elements */}
              <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full opacity-10 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}></div>
              <div className={`absolute -top-10 -left-10 w-24 h-24 bg-gradient-to-br ${service.gradient} rounded-full opacity-5 group-hover:opacity-15 blur-xl transition-opacity duration-500`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
