"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useTheme } from '../contexts/ThemeContext';

const Work = () => {
  const { isDark } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Fitness Website",
      category: "Web Application",
      description: "A comprehensive fitness platform featuring BMI calculator with personalized diet suggestions, user reviews, and an interactive dashboard for tracking daily exercises and meals. Built with Next.js, TypeScript, MongoDB, and Node.js for optimal performance and scalability.",
      image: "/assets/fitness-project.jpg",
      technologies: ["Next.js", "TypeScript", "MongoDB", "Node.js"],
      gradient: "from-purple-600 to-purple-800",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400",
      hasDetails: true,
      details: {
        images: [
          "/assets/projet1.PNG",
         
          "/assets/project2.PNG",
          "/assets/project3.PNG"
        ],
        features: [
          "BMI Calculator - Calculate BMI and get instant feedback on weight status (underweight, healthy, or overweight)",
          "Personalized Diet Suggestions - AI-powered diet recommendations based on BMI results and health goals",
          "User Reviews System - Community-driven reviews and ratings for workouts, meal plans, and fitness programs",
          "Interactive Dashboard - Daily exercise and meal tracking with visual progress indicators",
          "Exercise Logging - Record and track daily workouts with detailed exercise history",
          "Meal Recording - Log daily meals with nutritional information and calorie tracking"
        ]
      }
    },
    {
      id: 2,
      title: "ECR Machine Integration",
      category: "Desktop Application",
      description: "C# desktop application that integrates with POS machines through API communication. The EXE application runs seamlessly, hits the API endpoints, and sends transaction data to ECR machines using .NET framework for reliable enterprise-level integration.",
      image: "/assets/ecr-project.jpg",
      technologies: ["C#", ".NET", "API Integration", "Windows Forms"],
      gradient: "from-purple-700 to-purple-600",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400",
      hasDetails: true,
      details: {
        images: [],
        features: [
          "C# Desktop Application - Standalone EXE application for easy deployment",
          "API Integration - Seamless communication with POS machine APIs",
          "Transaction Processing - Real-time transaction data transmission to ECR machines",
          ".NET Framework - Built on robust .NET architecture for reliability",
          "POS Machine Integration - Direct integration with Point of Sale hardware",
          "Data Synchronization - Automatic sync of sales and transaction data"
        ]
      }
    },
    {
      id: 3,
      title: "Retail Pro Prism Integration",
      category: "Desktop Application",
      description: "Desktop application built with WinForms that integrates with Retail Pro Prism API. The application creates items through the API and runs as an executable, providing seamless integration between systems for efficient retail management.",
      image: "/assets/retail-pro-project.jpg",
      technologies: ["C#", "WinForms", "Retail Pro API", ".NET"],
      gradient: "from-purple-600 to-gray-700",
      bgGradient: "from-gray-800 to-purple-900/50",
      textColor: "text-purple-400",
      hasDetails: true,
      details: {
        images: [
          "/assets/inven1.PNG",
          "/assets/inven3.PNG",
          "/assets/inven4.PNG",
          "/assets/inven5.PNG"
        ],
        features: [
          "WinForms Application - User-friendly desktop interface built with Windows Forms",
          "Retail Pro API Integration - Direct integration with Retail Pro Prism API",
          "Item Creation - Automated item creation and management through API",
          "EXE Deployment - Standalone executable for easy installation and distribution",
          "Data Management - Efficient handling of retail inventory and product data",
          ".NET Framework - Robust backend built on .NET for enterprise reliability"
        ]
      }
    }
  ];

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="work" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-5 lg:px-10">
        {/* Background - Theme aware */}
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDark 
            ? 'bg-gradient-to-br from-black via-gray-950 to-gray-900' 
            : 'bg-gradient-to-br from-slate-50 via-white to-slate-50'
        }`}></div>
        
        {/* Animated gradient blobs - Theme aware */}
        <div className={`absolute top-20 left-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob transition-opacity duration-300 ${
          isDark ? 'bg-purple-900/20' : 'bg-purple-200/20'
        }`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 transition-opacity duration-300 ${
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
              My Work
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto transition-colors duration-300 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Showcasing innovative projects and solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:-translate-y-2 border cursor-pointer ${
                  isDark 
                    ? 'bg-gray-900 border-gray-800' 
                    : 'bg-white border-gray-200'
                }`}
                onClick={() => project.hasDetails && setSelectedProject(project)}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-50`}></div>
                  {/* Icon display for all projects */}
                  <div className={`w-full h-full flex items-center justify-center transition-colors duration-300 ${
                    isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-200 to-gray-300'
                  }`}>
                    <div className="text-center">
                      <div className={`w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white text-4xl font-bold`}>
                        {project.id === 1 ? "💪" : project.id === 2 ? "🖥️" : "🛒"}
                      </div>
                      <p className={`font-semibold transition-colors duration-300 ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>{project.title}</p>
                    </div>
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex items-center justify-center`}>
                    {project.hasDetails ? (
                      <span className="text-white text-lg font-semibold">View Details →</span>
                    ) : (
                      <span className="text-white text-lg font-semibold">View Project</span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 bg-gradient-to-r ${project.bgGradient} ${project.textColor}`}>
                    {project.category}
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-3 ${project.textColor}`}>
                    {project.title}
                  </h3>
                  
                  <p className={`leading-relaxed mb-4 transition-colors duration-300 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors duration-300 ${
                          isDark 
                            ? 'bg-gray-800 text-purple-400 border-purple-600/30' 
                            : 'bg-purple-100 text-purple-700 border-purple-300/50'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${project.gradient} rounded-full opacity-10 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Project Details */}
      {selectedProject && selectedProject.hasDetails && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className={`rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-scaleIn border transition-colors duration-300 ${
              isDark 
                ? 'bg-gray-900 border-gray-800' 
                : 'bg-white border-gray-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`sticky top-0 border-b px-8 py-6 flex items-center justify-between z-10 transition-colors duration-300 ${
              isDark 
                ? 'bg-gray-900 border-gray-800' 
                : 'bg-white border-gray-200'
            }`}>
              <div>
                <h3 className={`text-3xl font-bold transition-colors duration-300 ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>{selectedProject.title}</h3>
                <p className={`mt-1 transition-colors duration-300 ${
                  isDark ? 'text-purple-400' : 'text-purple-600'
                }`}>{selectedProject.category}</p>
              </div>
              <button
                onClick={closeModal}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              {/* Project Images Gallery - Only show if images exist */}
              {selectedProject.details.images && selectedProject.details.images.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {selectedProject.details.images.map((img, index) => (
                    <div key={index} className={`relative h-64 rounded-2xl overflow-hidden transition-colors duration-300 ${
                      isDark ? 'bg-gray-800' : 'bg-gray-200'
                    }`}>
                      <img
                        src={img}
                        alt={`${selectedProject.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          const fallback = e.target.nextElementSibling;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div className={`w-full h-full bg-gradient-to-br ${selectedProject.bgGradient} flex items-center justify-center hidden`}>
                        <div className="text-center">
                          <div className={`w-20 h-20 mx-auto mb-3 rounded-xl bg-gradient-to-br ${selectedProject.gradient} flex items-center justify-center text-white text-3xl`}>
                            {selectedProject.id === 1 ? "💪" : selectedProject.id === 2 ? "🖥️" : "🛒"}
                          </div>
                          <p className={`font-semibold transition-colors duration-300 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>Image {index + 1}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Features */}
              <div className="mb-8">
                <h4 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Key Features</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedProject.details.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${selectedProject.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className={`transition-colors duration-300 ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Technologies Used</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className={`px-4 py-2 bg-gradient-to-r ${selectedProject.bgGradient} ${selectedProject.textColor} rounded-full font-semibold`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Work;
