// export default function Education() {
//   return (
//     <div className="card">
//       <h1>Education</h1>
//       <ul style={{ textAlign: "left" }}>
//         <li><strong>Bachelor of Technology (B.Tech) in Computer Science</strong> — XYZ University, 2020–2024</li>
//         <li><strong>Higher Secondary Education</strong> — ABC School, 2018–2020</li>
//         <li><strong>High School</strong> — ABC School, 2016–2018</li>
//       </ul>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';

const Education = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const educationData = [
    {
      degree: "Master of Computer Application",
      institution: "Rajiv Gandhi Institute of Technology Government Engineering College Kottayam",
      duration: "2023 - 2025",
      status: "Pursuing",
      icon: "🎓",
      color: "from-purple-500 to-pink-500",
      description: "Comprehensive study of computer applications, software development, and advanced programming concepts."
    },
    {
      degree: "BSc Mathematics",
      institution: "Government College Mokeri",
      duration: "2020 - 2023",
      cgpa: "6.1 / 10.0",
      icon: "📐",
      color: "from-blue-500 to-cyan-500",
      description: "Strong foundation in mathematical concepts, analytical thinking, and problem-solving skills."
    }
  ];

  const certifications = [
    {
      title: "NPTEL Database Management System Course",
      year: "2024",
      provider: "NPTEL",
      icon: "🏆",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Complete WordPress Website Developer Course",
      provider: "Udemy",
      icon: "🌐",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "HTML5, Python, Flask Framework Course",
      provider: "Udemy",
      icon: "💻",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-20">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Education</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            My educational journey and continuous learning path in technology and mathematics
          </p>
        </div>

        {/* Education Timeline */}
        <div className={`mb-20 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center text-white mb-12">Academic Background</h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
            
            <div className="space-y-12">
              {educationData.map((edu, index) => (
                <div key={index} className={`relative ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''} lg:flex items-center`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full border-4 border-slate-900 z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'} transform transition-all duration-700 delay-${(index + 1) * 200} hover:scale-105`}>
                    <div className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 transform hover:-rotate-1 shadow-2xl ${index % 2 === 0 ? 'lg:ml-12' : 'lg:mr-12'}`}>
                      {/* Duration Badge */}
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${edu.color} text-white text-sm font-bold rounded-full mb-4`}>
                        {edu.duration}
                      </div>
                      
                      {/* Icon */}
                      <div className="text-6xl mb-4 animate-bounce">{edu.icon}</div>
                      
                      {/* Degree */}
                      <h3 className="text-2xl font-bold text-white mb-3">{edu.degree}</h3>
                      
                      {/* Institution */}
                      <h4 className="text-lg text-indigo-400 mb-3 font-semibold">{edu.institution}</h4>
                      
                      {/* CGPA or Status */}
                      {edu.cgpa && (
                        <div className="mb-4">
                          <span className="bg-slate-700 text-cyan-400 px-3 py-1 rounded-full text-sm font-semibold">
                            CGPA: {edu.cgpa}
                          </span>
                        </div>
                      )}
                      
                      {edu.status && (
                        <div className="mb-4">
                          <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                            {edu.status}
                          </span>
                        </div>
                      )}
                      
                      {/* Description */}
                      <p className="text-gray-300 leading-relaxed">{edu.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div className={`transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center text-white mb-12">Certifications & Courses</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className={`group bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer delay-${index * 100}`}>
                {/* Certificate Icon */}
                <div className="text-center mb-6">
                  <div className={`w-20 h-20 mx-auto bg-gradient-to-r ${cert.color} rounded-full flex items-center justify-center text-4xl group-hover:animate-spin transition-all duration-300`}>
                    {cert.icon}
                  </div>
                </div>
                
                {/* Certificate Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <div className="space-y-2">
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      <span className="font-semibold">Provider:</span> {cert.provider}
                    </p>
                    
                    {cert.year && (
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                        <span className="font-semibold">Year:</span> {cert.year}
                      </p>
                    )}
                  </div>
                  
                  {/* Certificate Badge */}
                  <div className="mt-4">
                    <span className={`inline-block px-4 py-2 bg-gradient-to-r ${cert.color} text-white text-sm font-bold rounded-full opacity-80 group-hover:opacity-100 transition-opacity`}>
                      Certified
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className={`mt-20 transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
            <h2 className="text-3xl font-bold text-center text-white mb-8">Academic Highlights</h2>
            
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div className="group">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Degrees</h3>
                <p className="text-gray-400">Academic Qualifications</p>
              </div>
              
              <div className="group">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Certifications</h3>
                <p className="text-gray-400">Professional Courses</p>
              </div>
              
              <div className="group">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <span className="text-2xl font-bold text-white">5+</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Years</h3>
                <p className="text-gray-400">Learning Journey</p>
              </div>
              
              <div className="group">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <span className="text-2xl font-bold text-white">8+</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Skills</h3>
                <p className="text-gray-400">Technical Expertise</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
      `}</style>
    </div>
  );
};

export default Education;