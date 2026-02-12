import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 py-12 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
        
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Cookie className="text-blue-600" /> Cookie Policy
          </h1>
        </div>

        <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">1. What are Cookies?</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They help the website remember who you are.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. How We Use Cookies</h2>
            <p>At RKBlog, we use cookies sparingly. We primarily use <strong>Strictly Necessary Cookies</strong>.</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li><strong>Authentication:</strong> If you log in to write a post, we use a cookie (or local storage token) to keep you logged in as you navigate between pages.</li>
              <li><strong>Preferences:</strong> We may store your choice of "Dark Mode" or "Light Mode" so you don't have to switch it every time.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">3. Third-Party Cookies</h2>
            <p>We do not sell your data to advertisers. We do not use aggressive tracking cookies.</p>
          </section>
        </div>
      </div>
    </div>
  );
}