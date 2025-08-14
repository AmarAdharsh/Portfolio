// export default function About() {
//   return (
//     <div className="card">
//       <h1>About Me</h1>
//       <p>
//         Hello! I’m <strong>Amar Adharsh</strong>, a passionate web developer with experience in
//         React, Node.js, and Python. I love creating interactive and user-friendly
//         web applications that solve real-world problems.
//       </p>
//       <p>
//         In my free time, I enjoy exploring new technologies, contributing to open
//         source projects, and mentoring budding developers.
//       </p>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = [
    { name: 'HTML', level: 90, color: 'from-orange-500 to-red-500' },
    { name: 'CSS', level: 85, color: 'from-blue-500 to-purple-500' },
    { name: 'JavaScript', level: 80, color: 'from-yellow-500 to-orange-500' },
    { name: 'PHP', level: 75, color: 'from-purple-500 to-indigo-500' },
    { name: 'Python', level: 85, color: 'from-green-500 to-blue-500' },
    { name: 'Java', level: 70, color: 'from-red-500 to-pink-500' },
    { name: 'C', level: 75, color: 'from-gray-500 to-gray-700' },
    { name: 'MySQL', level: 80, color: 'from-cyan-500 to-blue-500' }
  ];

  const languages = [
    { name: 'Malayalam', level: 'Native', percentage: 100 },
    { name: 'English', level: 'Proficient', percentage: 85 },
    { name: 'Hindi', level: 'Proficient', percentage: 80 }
  ];

  const interests = [
    { title: 'Software Development', icon: '💻', description: 'Building innovative applications' },
    { title: 'Database Administration', icon: '🗄️', description: 'Managing and optimizing databases' },
    { title: 'Python Developer', icon: '🐍', description: 'Creating powerful Python solutions' },
    { title: 'Web UI/UX Designer', icon: '🎨', description: 'Designing beautiful user experiences' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Profile Section */}
        <div className={`grid lg:grid-cols-2 gap-12 mb-20 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Profile Image & Contact */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <div className="w-64 h-64 mx-auto bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full p-1 transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">AA</span>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full blur opacity-30 animate-pulse"></div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105">
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <span className="text-purple-400">📞</span>
                  <span>9645743713</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <span className="text-cyan-400">✉️</span>
                  <span>adharshamar95@gmail.com</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <span className="text-pink-400">📍</span>
                  <span>Revathinivas(ho), Vadakara, Kozhikode</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Description */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              <h3 className="text-3xl font-bold text-white mb-6">Profile</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Motivated MCA student with a strong foundation in computer applications and a BSc in Mathematics. 
                Proficient in Python, C, Java, MySQL, and web development (PHP, HTML, CSS, JavaScript). 
                Certified in Database Management Systems and actively engaged in community service.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg mt-4">
                Strong problem-solving, communication, and teamwork skills, with a keen interest in 
                software development, database management, and data analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className={`mb-20 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center text-white mb-12">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-semibold text-lg">{skill.name}</span>
                  <span className="text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transform transition-all duration-1000 delay-${index * 100}`}
                    style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages Section */}
        <div className={`mb-20 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center text-white mb-12">Languages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {languages.map((lang, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105 hover:rotate-1">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{lang.name}</h3>
                  <p className="text-gray-400 mb-4">{lang.level}</p>
                  <div className="relative w-24 h-24 mx-auto">
                    <svg className="transform -rotate-90 w-24 h-24">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-slate-700" transform="translate(36, 36)"/>
                      <circle 
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        fill="transparent"
                        strokeLinecap="round"
                        className="text-cyan-400"
                        transform="translate(36, 36)"
                        style={{
                          strokeDasharray: `${2 * Math.PI * 10}`,
                          strokeDashoffset: isVisible ? `${2 * Math.PI * 10 * (1 - lang.percentage / 100)}` : `${2 * Math.PI * 10}`,
                          transition: 'stroke-dashoffset 1s ease-in-out'
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-bold">{lang.percentage}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Interest */}
        <div className={`transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center text-white mb-12">Areas of Interest</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <div key={index} className="group bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer">
                <div className="text-center">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">{interest.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{interest.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{interest.description}</p>
                </div>
              </div>
            ))}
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
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-700 {
          animation-delay: 0.7s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
      `}</style>
    </div>
  );
};

export default About;
