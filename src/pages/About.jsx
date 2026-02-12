import { Link } from 'react-router-dom';
import { Code, Database, Globe, Server, User, GraduationCap, Briefcase, Linkedin, Github } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* 1. Hero Section */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            About <span className="text-blue-600">RKBlog</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            A modern social blogging platform built to connect writers and readers. 
            Designed with performance, accessibility, and clean aesthetics in mind.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        
        {/* 2. The Creator Section (Based on your CV) */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          
          {/* Left: Text Details */}
          <div className="order-2 md:order-1 space-y-6">
            <div className="flex items-center gap-2 text-blue-600 font-bold tracking-wide uppercase text-sm">
              <User size={18} />
              <span>The Creator</span>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              Hi, I'm Raja Kumar.
            </h2>
            
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              I am a <strong>Full-Stack Web Developer</strong> and a Computer Science Engineering student at 
              <span className="text-blue-600"> Heritage Institute of Technology</span>, Kolkata.
            </p>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I specialize in the <strong>MERN Stack</strong>. I built RKBlog to demonstrate how modern web technologies (React, Node.js, MongoDB) can create seamless, secure, and fast user experiences.
            </p>
            
            {/* Experience & Education Badges */}
            <div className="space-y-4 pt-4">
               {/* Experience */}
               <div className="flex items-start gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">Web Development Intern</h4>
                    <p className="text-gray-500">Aagaaz Training Centre Pvt. Ltd (Patna)</p>
                    <p className="text-xs text-blue-600 mt-1">Developed internal dashboards using MERN Stack</p>
                  </div>
               </div>

               {/* Education */}
               <div className="flex items-start gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">B.Tech in Computer Science</h4>
                    <p className="text-gray-500">Heritage Institute of Technology, Kolkata</p>
                    <p className="text-xs text-green-600 mt-1">2023 - 2026 (Expected)</p>
                  </div>
               </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              <a 
                href="https://www.linkedin.com/in/raja-sahani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0077b5] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-lg hover:shadow-blue-500/30"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
              <a 
                href="https://github.com/sahni-raja" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-900 dark:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-black transition-all shadow-lg"
              >
                <Github size={20} /> GitHub
              </a>
            </div>
          </div>
          
          {/* Right: Creative Visual */}
          <div className="order-1 md:order-2 flex justify-center relative">
            <div className="absolute w-80 h-80 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative w-80 h-80 bg-white dark:bg-gray-900 border-4 border-white dark:border-gray-800 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                 {/* Placeholder for your photo */}
                 <User size={120} className="text-gray-300 dark:text-gray-600" />
            </div>
          </div>
        </div>

        {/* 3. Tech Stack Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Built with Modern Tech
            </h2>
            <p className="text-gray-600 dark:text-gray-400">The core technologies powering RKBlog.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <TechCard icon={<Globe className="text-cyan-500" />} name="React (Vite)" desc="Frontend UI" />
            <TechCard icon={<Server className="text-green-500" />} name="Node.js & Express" desc="Backend API" />
            <TechCard icon={<Database className="text-green-600" />} name="MongoDB Atlas" desc="Database" />
            <TechCard icon={<Code className="text-blue-500" />} name="Tailwind CSS" desc="Styling" />
          </div>
        </div>

        {/* 4. Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-4">Join the Community</h2>
             <p className="text-blue-100 mb-8 max-w-lg mx-auto text-lg">
               Whether you are a writer or a reader, there is a place for you here.
             </p>
             <Link 
               to="/register" 
               className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all shadow-lg inline-block transform hover:scale-105"
             >
               Get Started Free
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}

// Helper Component for Tech Cards
function TechCard({ icon, name, desc }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 mx-auto mb-4 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-bold text-gray-900 dark:text-white">{name}</h3>
      <p className="text-xs text-gray-500 mt-1">{desc}</p>
    </div>
  );
}