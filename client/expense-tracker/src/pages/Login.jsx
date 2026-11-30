import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, AlertCircle, ArrowRight, Wallet, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to login. Please check email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-center items-center px-4 py-6 overflow-y-auto transition-colors">
      
      {/* Responsive Card */}
      <div className="w-full max-w-sm sm:max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-xl space-y-5 sm:space-y-6 my-auto overflow-hidden">
        
        {/* App Logo & Header */}
        <div className="text-center space-y-1.5 sm:space-y-2">
          <div 
            style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: '#ffffff' }}
            className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shadow-md shadow-blue-500/30 mb-1 sm:mb-2 mx-auto"
          >
            <Wallet className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" style={{ color: '#ffffff' }} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            SpendFlow
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Sign in to manage your expense tracker</p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-3 sm:p-3.5 text-xs text-red-700 font-semibold flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span className="break-words">{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          
          {/* Email Address */}
          <div className="space-y-1 sm:space-y-1.5">
            <label className="text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative flex items-center w-full">
              <div className="absolute left-3.5 inset-y-0 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4 shrink-0" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 h-11 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 rounded-xl sm:rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none transition-all font-medium"
              />
            </div>
          </div>

          {/* Password Input with Eye View Toggle */}
          <div className="space-y-1 sm:space-y-1.5">
            <label className="text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Password
            </label>
            <div className="relative flex items-center w-full">
              <div className="absolute left-3.5 inset-y-0 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4 shrink-0" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-2.5 sm:py-3 h-11 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 rounded-xl sm:rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none transition-all font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide Password" : "Show Password"}
                className="absolute right-3.5 inset-y-0 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 border-0 bg-transparent cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" /> : <Eye className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
            className="w-full py-3 sm:py-3.5 px-4 h-11 sm:h-12 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm shadow-md hover:bg-blue-700 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer border-0 mt-2"
          >
            {loading ? (
              <span>Signing In...</span>
            ) : (
              <>
                <LogIn className="w-4 h-4 stroke-[3]" style={{ color: '#ffffff' }} />
                <span>SIGN IN</span>
              </>
            )}
          </button>
        </form>

        {/* Register Link */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 font-bold underline underline-offset-4 inline-flex items-center gap-1">
              Create New Account <ArrowRight className="w-3 h-3" />
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
