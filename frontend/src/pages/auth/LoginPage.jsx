import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../components/ui/BrandLogo';
import Button from '../../components/ui/Button';
import { useApp } from '../../context/useApp';
import heroWalkingImg from '../../assets/images/hero-walking-freely.jpeg';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useApp();

  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const validate = () => {
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      errs.password = 'Password is required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      if (err.validationErrors) {
        setErrors((prev) => ({ ...prev, ...err.validationErrors }));
      }
      setServerError(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdf9f6] via-[#f6f1fc] to-[#fdeee6] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#e5d6f4] bg-white shadow-[0_25px_70px_-20px_rgba(76,33,100,0.22)] lg:grid-cols-12"
      >
        {/* Editorial Left Panel */}
        <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between p-8 text-white overflow-hidden">
          <img
            src={heroWalkingImg}
            alt="Confident woman walking freely"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2a1238]/90 via-[#4c2164]/55 to-[#2a1238]/55" />

          <div className="relative z-10">
            <BrandLogo to="/" darkText={false} showTagline />
          </div>

          <div className="relative z-10 space-y-3">
            <p className="font-serif-editorial italic text-2xl leading-snug text-[#fdf9f6]">
              &ldquo;Walk Freely. Live Fearlessly.&rdquo;
            </p>
            <p className="text-xs leading-relaxed text-[#eadff7]">
              Your safety companion for every journey—designed around consent, clarity, and people you trust.
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-center">
          <div className="mb-6 lg:hidden">
            <BrandLogo to="/" darkText showTagline />
          </div>

          <div className="mb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2a1735]">Welcome back</h1>
            <p className="mt-1 text-sm text-[#6d527d]">
              Sign in to open your Guardian Circle, SafeRoute, and SilentShield companion.
            </p>
          </div>

          {serverError && (
            <div className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#efc2ce] bg-[#fdf1f3] px-4 py-3 text-xs text-[#8f1d3e]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#361647]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-4 top-3 h-4 w-4 text-[#8d729d]" />
                <input
                  id="login-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="ananya.sharma@example.edu"
                  className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-11 pr-4 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#662e82]/15"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-[#b82d53]">{errors.email}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-semibold text-[#361647]">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold text-[#662e82] hover:text-[#b34d68]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-4 top-3 h-4 w-4 text-[#8d729d]" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-11 pr-11 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#662e82]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#b82d53]">{errors.password}</p>}
            </div>

            <label className="flex items-center gap-2 text-xs text-[#5c436b] cursor-pointer">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm((p) => ({ ...p, remember: e.target.checked }))}
                className="rounded border-[#decff0] text-[#662e82] focus:ring-[#662e82]"
              />
              <span>Keep me signed in on this trusted device</span>
            </label>

            <Button
              type="submit"
              variant="purple"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
              icon={isSubmitting ? Loader2 : ShieldCheck}
            >
              {isSubmitting ? 'Signing In...' : 'Sign In to RakshaVerse'}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-[#5c436b]">
            New to RakshaVerse?{' '}
            <Link to="/register" className="font-semibold text-[#662e82] hover:text-[#b34d68]">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
