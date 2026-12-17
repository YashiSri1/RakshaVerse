import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail, Phone, ShieldPlus, User } from 'lucide-react';
import BrandLogo from '../../components/ui/BrandLogo';
import Button from '../../components/ui/Button';
import { useApp } from '../../context/useApp';
import communityWomenImg from '../../assets/images/community-women-together.jpg';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useApp();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'Student & Resident',
    password: '',
    confirmPassword: '',
    consentAccepted: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordStrength =
    form.password.length >= 10 && /[A-Z]/.test(form.password) && /\d/.test(form.password)
      ? 'Strong'
      : form.password.length >= 8
      ? 'Moderate'
      : form.password.length > 0
      ? 'Weak'
      : '';

  const validate = () => {
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!/^[+\d\s-]{8,20}$/.test(form.phone.trim())) {
      errs.phone = 'Enter a valid emergency phone number.';
    }
    if (form.password.length < 8) {
      errs.password = 'Password must be at least 8 characters.';
    }
    if (form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }
    if (!form.consentAccepted) {
      errs.consentAccepted = 'Please acknowledge our consent-first privacy policy.';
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
      await register({
        name: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (err.validationErrors) {
        setErrors((prev) => ({
          ...prev,
          fullName: err.validationErrors.name || prev.fullName,
          email: err.validationErrors.email || prev.email,
          phone: err.validationErrors.phone || prev.phone,
          password: err.validationErrors.password || prev.password,
        }));
      }
      setServerError(err.message || 'Unable to complete registration.');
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
            src={communityWomenImg}
            alt="Two women walking together confidently"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2a1238]/90 via-[#4c2164]/50 to-[#2a1238]/55" />

          <div className="relative z-10">
            <BrandLogo to="/" darkText={false} showTagline />
          </div>

          <div className="relative z-10 space-y-3">
            <p className="font-serif-editorial italic text-2xl leading-snug text-[#fdf9f6]">
              &ldquo;Safety is not about limiting freedom. It&apos;s about making freedom possible.&rdquo;
            </p>
            <p className="text-xs leading-relaxed text-[#eadff7]">
              Set up your trusted circle, consent preferences, and campus support in under a minute.
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="p-6 sm:p-9 lg:col-span-7">
          <div className="mb-5 lg:hidden">
            <BrandLogo to="/" darkText showTagline />
          </div>

          <div className="mb-5">
            <h1 className="text-2xl font-extrabold text-[#2a1735]">Create your RakshaVerse account</h1>
            <p className="mt-1 text-sm text-[#6d527d]">
              Join for consent-controlled alerts, SafeRoute mapping, and campus support.
            </p>
          </div>

          {serverError && (
            <div className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#efc2ce] bg-[#fdf1f3] px-4 py-3 text-xs text-[#8f1d3e]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-[#361647]">
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reg-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-3 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.fullName && <p className="mt-1 text-xs text-[#b82d53]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#361647]">
                  Phone Number
                </label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reg-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-3 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-[#b82d53]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-[#361647]">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="ananya@example.edu"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-3 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-[#b82d53]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="reg-role" className="block text-xs font-semibold text-[#361647]">
                  Profile Type
                </label>
                <select
                  id="reg-role"
                  value={form.role}
                  onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  className="mt-1.5 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-3.5 py-2.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                >
                  <option value="Student & Resident">Student &amp; Resident</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Community Member">Community Member</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="reg-pass" className="block text-xs font-semibold text-[#361647]">
                    Password
                  </label>
                  {passwordStrength && (
                    <span
                      className={`text-[11px] font-semibold ${
                        passwordStrength === 'Strong'
                          ? 'text-emerald-600'
                          : passwordStrength === 'Moderate'
                          ? 'text-amber-600'
                          : 'text-[#b82d53]'
                      }`}
                    >
                      {passwordStrength}
                    </span>
                  )}
                </div>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reg-pass"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Min. 8 characters"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-10 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-[#b82d53]">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-xs font-semibold text-[#361647]">
                  Confirm Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    placeholder="Repeat password"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-10 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs text-[#b82d53]">{errors.confirmPassword}</p>}
              </div>
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-[#5c436b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consentAccepted}
                  onChange={(e) => setForm((p) => ({ ...p, consentAccepted: e.target.checked }))}
                  className="mt-0.5 rounded border-[#decff0] text-[#662e82]"
                />
                <span>
                  I understand that location sharing is strictly consent-based and can be disabled anytime in settings.
                </span>
              </label>
              {errors.consentAccepted && <p className="mt-1 text-xs text-[#b82d53]">{errors.consentAccepted}</p>}
            </div>

            <Button
              type="submit"
              variant="purple"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
              icon={isSubmitting ? Loader2 : ShieldPlus}
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-[#5c436b]">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#662e82] hover:text-[#b34d68]">
              Sign in here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
