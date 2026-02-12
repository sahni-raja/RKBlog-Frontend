import { Link } from 'react-router-dom';
import { Github, Linkedin, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white pt-20 pb-10 mt-20">
      
      {/* 1. Creative Wave Divider (Top) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg 
          className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          {/* This path creates the wave shape. Fill matches the footer background (gray-900) */}
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-gray-50 dark:fill-gray-950" 
          ></path>
        </svg>
      </div>

      {/* 2. Main Footer Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
               <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                 RKBlog
               </span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              A space where ideas flow and stories come to life. 
              Join our community of creative writers and passionate readers today.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-blue-400 transition-colors">Register</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                  <Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                  <Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link>
              </li>
              <li>
                  <Link to="/cookies" className="hover:text-blue-400 transition-colors">Cookie Policy</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter / Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
              
              {/* GitHub Link */}
              <a 
                href="https://github.com/sahni-raja" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110"
              >
                <Github size={18} />
              </a>

              {/* Instagram Link (Replaced Twitter) */}
              <a 
                href="https://www.instagram.com/lost_stranger_x?igsh=MWF3emp5ZTducjI2NQ==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-all hover:scale-110"
              >
                <Instagram size={18} />
              </a>

              {/* LinkedIn Link */}
              <a 
                href="https://www.linkedin.com/in/raja-sahani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
              >
                <Linkedin size={18} />
              </a>

            </div>
            <p className="text-xs text-gray-500">
              Subscribe to our newsletter for weekly updates.
            </p>
          </div>

        </div>

        {/* 3. Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RKBlog. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
            <span>by Raja Kumar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}