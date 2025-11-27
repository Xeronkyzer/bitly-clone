'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here, you would verify credentials. For now, always redirect.
    // Simulate login process, then:
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="max-w-md w-full">
          <div className="mb-8">
            <Link href="/">
              <span className="text-4xl font-bold text-[#ee6c4d]">bitly</span>
            </Link>
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-bold text-[#1f3246] mb-2">
              Log in and start sharing
            </h1>
            <p className="text-[#1f3246] text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-blue-600 hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>

          <div className="space-y-3 mb-5">
            {/* Google, Apple, SSO buttons */}
            <button type="button" className="w-full flex items-center justify-center gap-3 px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-[#1f3246] bg-white text-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                {/* Google SVG Paths here */}
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            <button type="button" className="w-full flex items-center justify-center gap-3 px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-[#1f3246] bg-white text-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#000" aria-hidden="true">
                {/* Apple SVG Path here */}
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
              </svg>
              Continue with Apple
            </button>
            <button type="button" className="w-full flex items-center justify-center gap-3 px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-[#1f3246] bg-white text-sm">
              <span className="text-lg font-bold">+</span>
              Continue with Single Sign On
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-gray-50 text-gray-500 uppercase tracking-wider font-medium">
                Or
              </span>
            </div>
          </div>

          {/* Email/password login */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-[#1f3246] mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-[#1f3246] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors"
            >
              Log in
            </button>
            <p className="text-xs text-gray-600 text-center leading-relaxed pt-2">
              By logging in with an account, you agree to Bitly&apos;s{' '}
              <Link href="https://bitly.com/pages/terms-of-service" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                Terms of Service
              </Link>
              ,{' '}
              <Link href="https://bitly.com/pages/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </Link>
              {' '}and{' '}
              <Link href="https://bitly.com/pages/acceptable-use" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                Acceptable Use Policy
              </Link>
              .
            </p>
          </form>
          <div className="text-center mt-5">
            <Link href="/forgot-password" className="text-blue-600 hover:underline text-sm font-medium">
              Forgot your password?
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden lg:flex lg:w-1/2 bg-[#f7f5f2] items-center justify-center p-12">
        <div className="max-w-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://d1ayxb9ooonjts.cloudfront.net/web_sign_up_sign_in/e84dd9b6-68c2-4ff5-8f55-967c2d62ab10/images/login-integrations.png"
            alt="Connect Bitly to the tools you use every day"
            className="w-full h-auto"
          />
          <p className="text-center text-[#1f3246] font-semibold text-lg mt-8">
            Connect Bitly to the tools you use every day
          </p>
        </div>
      </div>
    </div>
  );
}
