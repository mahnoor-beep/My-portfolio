"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const [showMore, setShowMore] = useState(false);
  const { isDark } = useTheme();

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background - Theme aware */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-black' 
          : 'bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50'
      }`}></div>
      
      {/* Animated gradient blobs - Theme aware */}
      <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob transition-opacity duration-300 ${
        isDark ? 'bg-purple-900/30' : 'bg-purple-200/40'
      }`}></div>
      <div className={`absolute top-40 right-10 w-72 h-72 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 transition-opacity duration-300 ${
        isDark ? 'bg-purple-800/20' : 'bg-pink-200/30'
      }`}></div>
      <div className={`absolute -bottom-8 left-1/2 w-72 h-72 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000 transition-opacity duration-300 ${
        isDark ? 'bg-gray-800/30' : 'bg-indigo-200/30'
      }`}></div>

      <div className="container mx-auto px-5 lg:px-10 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left space-y-6">
            {/* Greeting */}
            <div className="inline-block">
              <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-4 transition-colors duration-300 ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>
                Hi, I&apos;m Mahnoor 👋
              </h1>
            </div>
            
            {/* Subheading */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              Software Engineer
            </h2>
            
            {/* Description */}
            <div className="space-y-4">
              <p className={`text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 transition-colors duration-300 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                I build scalable, user-focused digital solutions by combining strong engineering principles with a passion for clean, intuitive experiences. I love turning complex problems into elegant software.
              </p>
              
              {/* Expanded Content */}
              {showMore && (
                <div className={`text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 space-y-3 animate-fadeIn transition-colors duration-300 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <p>
                    I have gained valuable professional experience through a <span className={`font-semibold transition-colors duration-300 ${
                      isDark ? 'text-purple-400' : 'text-purple-600'
                    }`}>3-month internship at Arfa Tower</span>, where I worked on real-world projects and honed my technical skills in a professional environment.
                  </p>
                  <p>
                    Currently, I&apos;m working as an <span className={`font-semibold transition-colors duration-300 ${
                      isDark ? 'text-purple-400' : 'text-purple-600'
                    }`}>Associate Software Engineer at Taar Consultant</span> for the past 6 months, contributing to enterprise-level applications and collaborating with cross-functional teams to deliver high-quality software solutions.
                  </p>
                </div>
              )}
            </div>
            
            {/* Learn More Button */}
            <div className="flex justify-center lg:justify-start mt-10">
              <button
                onClick={() => setShowMore(!showMore)}
                className="group px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 flex items-center justify-center gap-2"
              >
                {showMore ? 'Show Less' : 'Learn More'}
                <svg 
                  className={`w-5 h-5 transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Side - Image Section */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
              {/* Enhanced background effects container - Dark purple theme */}
              <div className="absolute inset-0 rounded-[40%] overflow-hidden">
                {/* Dark purple animated gradient blob */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-gray-800/40 opacity-50 animate-pulse rounded-[40%]"></div>
                
                {/* Dark gradient mesh */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-gray-800/30 to-purple-800/30 animate-gradient rounded-[40%] blur-xl"></div>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/10 to-transparent animate-shimmer transform -skew-x-12 rounded-[40%]"></div>
                
                {/* Multiple animated orbs - Purple theme */}
                <div className="absolute top-8 left-1/4 w-3 h-3 bg-purple-600 rounded-full animate-float opacity-60 blur-sm"></div>
                <div className="absolute bottom-8 right-1/4 w-3 h-3 bg-purple-500 rounded-full animate-float-reverse opacity-60 blur-sm"></div>
                <div className="absolute top-1/2 left-0 w-2 h-2 bg-purple-700 rounded-full animate-float opacity-50 blur-sm animation-delay-2000"></div>
                <div className="absolute top-1/3 right-0 w-2.5 h-2.5 bg-purple-600 rounded-full animate-float-reverse opacity-50 blur-sm animation-delay-4000"></div>
                
                {/* Dark layered gradient backgrounds */}
                <div className="absolute inset-0 rounded-[40%] bg-gradient-to-br from-purple-900/30 via-gray-800/30 to-purple-800/30 backdrop-blur-xl border border-purple-700/30 shadow-2xl transform rotate-6"></div>
                <div className="absolute inset-4 rounded-[40%] bg-gradient-to-br from-gray-900/40 via-purple-900/20 to-gray-800/40 backdrop-blur-md transform -rotate-3"></div>
              </div>
              
              {/* Dark enhanced glow effects */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-gray-800/40 opacity-30 blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-gray-800/30 via-purple-900/20 to-purple-800/30 blur-2xl"></div>
              
              {/* Image container with animated border */}
              <div className="relative w-full h-full rounded-[40%]">
                {/* Rotating animated border wrapper - Purple gradient */}
                <div 
                  className="absolute inset-0 rounded-[40%] animate-border-rotate pointer-events-none"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent, #7c3aed, #9333ea, #a855f7, #7c3aed, transparent)',
                    padding: '4px',
                    zIndex: 1,
                  }}
                >
                  <div className="w-full h-full rounded-[40%] bg-gradient-to-br from-gray-800 via-purple-900 to-gray-800"></div>
                </div>
                {/* Image container - static, positioned inside border, visible on top */}
                <div className="absolute inset-[4px] rounded-[40%] overflow-hidden bg-gradient-to-br from-gray-800 via-purple-900/50 to-gray-800 p-4 shadow-2xl transform hover:scale-105 transition-transform duration-500" style={{ zIndex: 10 }}>
                  <div className="relative w-full h-full rounded-[35%] overflow-hidden">
                    <Image
                      src="/assets/profile.jpg"
                      alt="Mahnoor - Software Engineer"
                      fill
                      className="object-cover object-center"
                      priority
                    />
                  </div>
                </div>
              </div>
              
              {/* Enhanced floating decorative elements - Purple theme */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-purple-800/40 rounded-full opacity-40 blur-2xl animate-float z-0"></div>
              <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-gray-800/40 rounded-full opacity-40 blur-2xl animate-float-reverse z-0"></div>
              <div className="absolute top-1/4 -left-12 w-16 h-16 bg-purple-900/30 rounded-full opacity-30 blur-xl animate-float animation-delay-2000 z-0"></div>
              <div className="absolute bottom-1/4 -right-12 w-20 h-20 bg-purple-800/30 rounded-full opacity-30 blur-xl animate-float-reverse animation-delay-4000 z-0"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className={`w-6 h-6 transition-colors duration-300 ${
          isDark ? 'text-purple-400' : 'text-purple-600'
        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Header;
