import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 py-12 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
        
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FileText className="text-blue-600" /> Terms of Service
          </h1>
        </div>

        <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">1. Acceptance of Terms</h2>
            <p>By accessing RKBlog, you agree to these terms. If you do not agree, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. Content Ownership</h2>
            <p>You retain all rights to the content you create. However, by posting on RKBlog, you grant us a non-exclusive license to display your content to the public.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">3. User Conduct</h2>
            <p>We believe in free speech, but we do not tolerate:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Hate speech or harassment.</li>
              <li>Spam or misleading content.</li>
              <li>Posting content you do not own (Copyright infringement).</li>
            </ul>
            <p className="mt-2">We reserve the right to remove any post that violates these rules.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">4. Account Security</h2>
            <p>You are responsible for keeping your login credentials safe. Any activity under your account is your responsibility.</p>
          </section>
        </div>
      </div>
    </div>
  );
}