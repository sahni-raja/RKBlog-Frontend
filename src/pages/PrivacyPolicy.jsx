import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 py-12 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="text-blue-600" /> Privacy Policy
          </h1>
        </div>

        <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <p className="text-sm text-gray-400">Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">1. Introduction</h2>
            <p>Welcome to RKBlog. We value your privacy. This policy explains how we handle your data when you visit our open platform tailored for readers and writers.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>For Readers (Visitors):</strong> We do not collect personal data. You can read, browse, and explore stories completely anonymously without logging in.</li>
              <li><strong>For Writers (Registered Users):</strong> When you create an account to write posts, we collect your name, email address, and password (encrypted).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">3. How We Use Your Data</h2>
            <p>We use your information strictly to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Manage your account and authentication.</li>
              <li>Display your name alongside your published posts.</li>
              <li>Allow you to edit or delete your content.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">4. Public Visibility</h2>
            <p>Please note that <strong>any content you publish on RKBlog is public</strong>. Once you post an article, it is visible to anyone on the internet, even those without an account.</p>
          </section>
        </div>

      </div>
    </div>
  );
}