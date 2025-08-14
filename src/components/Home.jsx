import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download, Eye, ArrowDown } from 'lucide-react';

const Home = () => {
  const [currentText, setCurrentText] = useState(0);
  const roles = ['MCA Graduate', 'Full Stack Developer', 'Software Engineer', 'Tech Enthusiast'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-emerald-400 rounded-full animate-ping opacity-40 animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-teal-400 rounded-full animate-ping opacity-50 animation-delay-3000"></div>
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-30 animation-delay-5000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Profile Image with Animation */}
          <div className="mb-8 animate-bounce">
            <div className="w-40 h-40 mx-auto relative">
              <div className="w-full h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full p-2 animate-spin-slow">
                <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center">
                  <span className="text-5xl font-bold text-white">AA</span>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full blur opacity-30 animate-pulse"></div>
            </div>
          </div>

          {/* Welcome Text with Slide Animation */}
          <div className="mb-6 animate-fade-in-up">
            <h2 className="text-2xl text-emerald-300 font-light mb-2">Welcome to my portfolio</h2>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Amar Adharsh
              </span>
            </h1>
          </div>

          {/* Dynamic Role Text */}
          <div className="mb-8 h-16 flex items-center justify-center">
            <p className="text-3xl md:text-4xl text-gray-300">
              I'm a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-bold animate-pulse">
                {roles[currentText]}
              </span>
            </p>
          </div>

          {/* Description */}
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-1000">
            Fresh MCA graduate with a passion for creating innovative software solutions. 
            Ready to bring fresh perspectives and modern development skills to exciting projects.
          </p>

          {/* Bouncing Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-fade-in-up animation-delay-1500">
            <button className="group bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl transform hover:scale-110 transition-all duration-300 animate-bounce hover:animate-none">
              <div className="flex items-center justify-center gap-3">
                <Eye className="group-hover:animate-spin" size={24} />
                <span>View My Work</span>
              </div>
            </button>
            
            <button className="group border-3 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-2xl transform hover:scale-110 transition-all duration-300 animate-bounce animation-delay-500 hover:animate-none">
              <div className="flex items-center justify-center gap-3">
                <Download className="group-hover:animate-bounce" size={24} />
                <span>Download CV</span>
              </div>
            </button>
          </div>

          {/* Social Links with Hover Animations */}
          <div className="flex justify-center space-x-8 mb-16 animate-fade-in-up animation-delay-2000">
            <a href="#" className="group text-gray-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-125 hover:rotate-12">
              <div className="p-4 rounded-full border-2 border-gray-600 group-hover:border-emerald-400 group-hover:shadow-lg group-hover:shadow-emerald-400/50 transition-all duration-300">
                <Github className="group-hover:animate-pulse" size={28} />
              </div>
            </a>
            <a href="#" className="group text-gray-400 hover:text-teal-400 transition-all duration-300 transform hover:scale-125 hover:rotate-12">
              <div className="p-4 rounded-full border-2 border-gray-600 group-hover:border-teal-400 group-hover:shadow-lg group-hover:shadow-teal-400/50 transition-all duration-300">
                <Linkedin className="group-hover:animate-pulse" size={28} />
              </div>
            </a>
            <a href="#" className="group text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-125 hover:rotate-12">
              <div className="p-4 rounded-full border-2 border-gray-600 group-hover:border-cyan-400 group-hover:shadow-lg group-hover:shadow-cyan-400/50 transition-all duration-300">
                <Mail className="group-hover:animate-pulse" size={28} />
              </div>
            </a>
          </div>

          {/* Scroll Down Indicator */}
          <div className="animate-bounce">
            <div className="flex flex-col items-center text-gray-500">
              <p className="text-sm mb-2">Scroll to explore</p>
              <ArrowDown className="animate-pulse" size={24} />
            </div>
          </div>

        </div>
      </div>

      {/* Custom CSS for additional animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease-in-out infinite;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-1500 {
          animation-delay: 1.5s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-3000 {
          animation-delay: 3s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-5000 {
          animation-delay: 5s;
        }
      `}</style>
    </div>
  );
};

export default Home;