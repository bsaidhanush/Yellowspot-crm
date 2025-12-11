// src/pages/Login.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Sun, AlertCircle, PlayCircle, Lock } from 'lucide-react';
import { AppRoutes } from '../types';
import { firebaseConfig } from '../firebaseConfig';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginWithEmail, loginWithGoogle, loginAsDemo, currentUser } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if config is using placeholder
  const isConfigMissing = firebaseConfig.apiKey.includes('PLACEHOLDER');

  // @ts-ignore
  const from = location.state?.from?.pathname || AppRoutes.DASHBOARD;

  // Reactively navigate when user is authenticated
  useEffect(() => {
    if (currentUser) {
      navigate(from, { replace: true });
    }
  }, [currentUser, navigate, from]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsSubmitting(true);
    setError(null);

    try {
      await loginWithEmail(email, password);
      // Navigation is handled by the useEffect above
    } catch (err: any) {
      console.error("Login error:", err);
      if (err.code === 'auth/api-key-not-valid' || err.message?.includes('api-key-not-valid')) {
        setError('Configuration Error: Invalid Firebase API Key.');
      } else {
        setError(err.message || 'Invalid email or password.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await loginWithGoogle();
      // Navigation is handled by the useEffect above
    } catch (err: any) {
      console.error("Google login error:", err);
      if (err.code === 'auth/api-key-not-valid' || err.message?.includes('api-key-not-valid')) {
        setError('Configuration Error: Invalid Firebase API Key.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('Sign-in cancelled by user.');
      } else {
        setError(err.message || 'Could not sign in with Google.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      await loginAsDemo();
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellowspot-primary via-yellowspot-gold to-yellowspot-orange"></div>
      
      {/* Subtle light blobs */}
      <div className="absolute -left-20 -top-20 w-96 h-96 bg-yellowspot-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -right-20 bottom-0 w-96 h-96 bg-yellowspot-gold/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="bg-yellowspot-primary p-3 rounded-2xl shadow-glow ring-4 ring-yellowspot-50">
             <Sun className="h-10 w-10 text-yellowspot-black fill-current" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          Sign in to YellowSpot
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500">
          Premium Solar CRM Platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-xl shadow-gray-200/50 sm:rounded-2xl sm:px-10 border border-gray-100">
          
          {/* If config is missing, showing ONLY Demo Mode option */}
          {isConfigMissing ? (
             <div className="text-center">
                <div className="bg-yellowspot-50 border border-yellowspot-200 rounded-xl p-5 mb-6">
                  <div className="flex flex-col items-center">
                    <AlertCircle className="h-8 w-8 text-yellowspot-orange mb-2" />
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Setup Required</h3>
                    <p className="mt-2 text-sm text-gray-600">
                      The Firebase API Key is currently missing. Standard login is disabled.
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-6">
                  Experience the full platform with our <strong>Demo Mode</strong>.
                </p>
                
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-bold rounded-lg text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-all shadow-md hover:shadow-lg transform active:scale-[0.98]"
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  {isSubmitting ? 'Entering Demo Mode...' : 'Enter Demo Mode'}
                </button>
             </div>
          ) : (
            <>
              {error && (
                <div className="mb-4 bg-red-50 border border-red-100 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleEmailLogin}>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                    Email address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary/50 focus:border-yellowspot-primary sm:text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                    Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="appearance-none block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary/50 focus:border-yellowspot-primary sm:text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>
                </div>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500 font-medium">Or continue with</span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={isSubmitting}
                    className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-colors disabled:opacity-50"
                  >
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    Sign in with Google
                  </button>
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                     type="button"
                     onClick={handleDemoLogin}
                     className="text-sm font-medium text-gray-500 hover:text-yellowspot-black underline transition-colors"
                  >
                     Or try Demo Mode
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};