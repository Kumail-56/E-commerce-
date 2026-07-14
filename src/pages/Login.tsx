import { useState, useEffect, type FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ArrowRight, ShoppingBag, Truck, ShieldCheck, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const features = [
  { icon: Truck, title: 'Free & Fast Shipping', desc: 'On all orders over $50' },
  { icon: ShieldCheck, title: 'Secure Checkout', desc: '256-bit SSL encryption' },
  { icon: Sparkles, title: 'Exclusive Deals', desc: 'Member-only pricing' },
];

export default function Login() {
  const { signIn, user, loading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const from = (location.state as { from?: string } | null)?.from ?? '/';

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      navigate(from, { replace: true });
    }
  }, [user, loading, from, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setSubmitting(true);
    const { error: signInError } = await signIn(email, password);
    setSubmitting(false);

    if (signInError) {
      setError(signInError);
      toast(signInError, 'error');
      return;
    }

    toast('Welcome back! You are now signed in.', 'success');
    navigate(from, { replace: true });
  };

  const isLoading = submitting || loading;

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex">
      {/* Left: Branding / Hero (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 dark:from-primary-900 dark:via-primary-800 dark:to-neutral-950">
        {/* Decorative blurs */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-primary-500 blur-3xl" />
          <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent-500 blur-3xl" />
          <div className="absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-primary-400 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-white w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 w-fit">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur border border-white/20">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">LUXE</span>
          </Link>

          {/* Hero copy */}
          <div className="max-w-md">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span className="badge bg-white/10 text-primary-100 backdrop-blur border border-white/10 mb-5">
                <Sparkles className="h-3 w-3" /> Welcome back
              </span>
              <h1 className="font-display text-4xl xl:text-5xl font-bold leading-tight text-balance">
                Shop premium products, <span className="clip-text bg-gradient-to-r from-primary-200 to-accent-300 bg-clip-text">seamlessly.</span>
              </h1>
              <p className="mt-5 text-lg text-primary-100/90 leading-relaxed">
                Sign in to access your orders, wishlist, and exclusive member deals curated just for you.
              </p>
            </motion.div>

            {/* Feature highlights */}
            <div className="mt-10 space-y-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 backdrop-blur border border-white/10">
                    <f.icon className="h-5 w-5 text-accent-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{f.title}</p>
                    <p className="text-sm text-primary-100/70">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-sm text-primary-100/60">
            &copy; {new Date().getFullYear()} LUXE. Crafted for modern shopping.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-12">
        <div className="w-full max-w-md mx-auto">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-neutral-900 dark:text-white">LUXE</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h2 className="font-display text-3xl font-bold text-neutral-900 dark:text-white">Sign in</h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              New to LUXE?{' '}
              <Link to="/signup" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                Create an account
              </Link>
            </p>
          </motion.div>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 flex items-start gap-3 rounded-lg border border-error-200 dark:border-error-500/30 bg-error-50 dark:bg-error-500/10 px-4 py-3"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-error-500 mt-0.5" />
              <p className="text-sm text-error-700 dark:text-error-300">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="label">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-neutral-500 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input pl-11"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="label mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-neutral-500 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input pl-11 pr-11"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition p-0.5"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 dark:border-neutral-600 text-primary-600 focus:ring-primary-500/50 focus:ring-2"
                />
                <span className="text-sm text-neutral-700 dark:text-neutral-300">Remember me</span>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full py-3 text-base" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-500">
            By signing in you agree to our{' '}
            <a href="#" className="font-medium text-neutral-700 dark:text-neutral-300 hover:underline">Terms</a>
            {' '}and{' '}
            <a href="#" className="font-medium text-neutral-700 dark:text-neutral-300 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
