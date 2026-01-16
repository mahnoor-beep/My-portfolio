"use client";

import React from 'react';
import Image from 'next/image';
import { useTheme } from '../contexts/ThemeContext';

const About = () => {
  const { isDark } = useTheme();
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-5 lg:px-10">
      {/* Background - Theme aware */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-950 via-black to-gray-900' 
          : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50'
      }`}></div>
      
      {/* Animated gradient blobs - Theme aware */}
      <div className={`absolute top-20 left-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob transition-opacity duration-300 ${
        isDark ? 'bg-purple-900/20' : 'bg-indigo-200/30'
      }`}></div>
      <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 transition-opacity duration-300 ${
        isDark ? 'bg-gray-800/30' : 'bg-purple-200/30'
      }`}></div>
      <div className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000 transition-opacity duration-300 ${
        isDark ? 'bg-purple-800/20' : 'bg-pink-200/30'
      }`}></div>

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side - Image with clouds and tech icons */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Cloud background effects - Dark theme */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-900/20 rounded-full blur-2xl animate-float"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gray-800/30 rounded-full blur-2xl animate-float-reverse"></div>
              <div className="absolute top-1/2 -left-5 w-24 h-24 bg-purple-800/20 rounded-full blur-2xl animate-float animation-delay-2000"></div>
              <div className="absolute top-1/4 -right-5 w-28 h-28 bg-purple-900/15 rounded-full blur-2xl animate-float-reverse animation-delay-4000"></div>
              <div className="absolute bottom-1/4 left-0 w-20 h-20 bg-gray-800/20 rounded-full blur-2xl animate-float"></div>
              
              {/* Main image container - Theme aware */}
              <div className={`relative rounded-[30%] overflow-hidden p-6 shadow-2xl transform hover:scale-105 transition-all duration-500 z-10 ${
                isDark 
                  ? 'bg-gradient-to-br from-gray-800 via-purple-900/50 to-gray-800 border border-purple-800/30' 
                  : 'bg-gradient-to-br from-indigo-100 via-purple-100 via-pink-100 to-indigo-100 border border-purple-200/50'
              }`}>
                <div className="relative w-full aspect-square rounded-[25%] overflow-hidden">
                  <Image
                    src="/assets/about.png"
                    alt="Mahnoor - Software Engineer"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
              </div>

              {/* Floating tech icons around the image - Theme aware */}
              {/* HTML Icon */}
              <div className={`absolute -top-4 left-1/4 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float z-30 transform hover:scale-110 transition-all duration-300 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-2xl font-bold text-[#E34F26]">HTML</span>
              </div>

              {/* CSS Icon */}
              <div className={`absolute top-1/4 -right-4 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float-reverse z-30 transform hover:scale-110 transition-all duration-300 animation-delay-2000 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-2xl font-bold text-[#1572B6]">CSS</span>
              </div>

              {/* JavaScript Icon */}
              <div className={`absolute bottom-1/4 -left-4 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float z-30 transform hover:scale-110 transition-all duration-300 animation-delay-4000 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-lg font-bold text-[#F7DF1E]">JS</span>
              </div>

              {/* Node.js Icon */}
              <div className={`absolute -bottom-4 right-1/4 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float-reverse z-30 transform hover:scale-110 transition-all duration-300 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-lg font-bold text-[#339933]">Node</span>
              </div>

              {/* C# Icon */}
              <div className={`absolute top-1/2 -right-2 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float z-30 transform hover:scale-110 transition-all duration-300 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-xl font-bold text-[#239120]">C#</span>
              </div>

              {/* .NET Icon */}
              <div className={`absolute bottom-2 left-1/2 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-float-reverse z-30 transform hover:scale-110 transition-all duration-300 animation-delay-2000 border-2 ${
                isDark ? 'bg-gray-800 border-purple-600/50' : 'bg-white border-purple-300/50'
              }`}>
                <span className="text-lg font-bold text-[#512BD4]">.NET</span>
              </div>
            </div>
          </div>

          {/* Right Side - About Content */}
          <div className="text-center lg:text-left space-y-6 lg:space-y-8">
            {/* Main Heading */}
            <div className="inline-block">
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 transition-colors duration-300 ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>
                About Me
              </h2>
            </div>
            
            {/* Paragraph */}
            <div className="space-y-4">
              <p className={`text-lg md:text-xl leading-relaxed transition-colors duration-300 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                I&apos;m a Software Engineer with a passion for building robust and scalable applications. I specialize in modern web technologies and enterprise-level development.
              </p>
              
              <p className={`text-lg md:text-xl leading-relaxed transition-colors duration-300 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                My expertise includes working with C# and .NET for backend development, creating responsive and interactive user interfaces with HTML, CSS, and JavaScript, and building scalable server-side applications with Node.js.
              </p>

              <p className={`text-lg md:text-xl leading-relaxed transition-colors duration-300 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                I&apos;m dedicated to writing clean, maintainable code and delivering high-quality solutions that meet both technical requirements and user expectations. With a strong foundation in software engineering principles, I bring creativity and technical excellence to every project.
              </p>
            </div>

            {/* Tech Stack Tags - Theme aware */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-4">
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>C#</span>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>.NET</span>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>HTML</span>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>CSS</span>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>JavaScript</span>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm hover:shadow-md transition-all border ${
                isDark 
                  ? 'bg-gray-800 text-purple-400 hover:bg-gray-700 hover:shadow-purple-500/30 border-purple-600/30' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-300/50'
              }`}>Node.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
