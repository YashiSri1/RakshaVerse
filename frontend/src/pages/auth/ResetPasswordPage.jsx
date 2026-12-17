import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Lock } from 'lucide-react';
import BrandLogo from '../../components/ui/BrandLogo';
import Button from '../../components/ui/Button';
import { resetPasswordApi } from '../../api/authApi';
import { useApp } from '../../context/useApp';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const { notify } = useApp();

  const [form, setForm] = useState({
    token: searchParams.get('token') || '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = {};
    if (!form.token.trim()) errs.token = 'Reset token is required.';
    if (form.newPassword.length < 8) errs.newPassword = 'Password must be at least 8 characters.';
    if (form.newPassword !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    try {
      await resetPasswordApi({
        token: form.token.trim(),
        newPassword: form.newPassword,
        confirmPassword: form.confirmPassword,
      });
      setDone(true);
      notify({
        title: 'Password reset complete',
        message: 'You can now sign in with your new password.',
        variant: 'success',
      });
    } catch (err) {
      setServerError(err.message || 'Unable to reset password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdf9f6] via-[#f6f1fc] to-[#fdeee6] flex flex-col justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto w-full max-w-md"
      >
        <div className="mb-6 flex justify-center">
          <BrandLogo to="/" darkText showTagline size="lg" />
        </div>

        <div className="rounded-3xl border border-[#e5d6f4] bg-white p-7 sm:p-8 shadow-[0_22px_60px_-20px_rgba(76,33,100,0.2)]">
          <h1 className="text-2xl font-extrabold text-[#2a1735]">Set a new password</h1>
          <p className="mt-1 text-sm text-[#6d527d]">
            Paste your password reset token and choose a strong new password.
          </p>

          {serverError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#efc2ce] bg-[#fdf1f3] px-4 py-3 text-xs text-[#8f1d3e]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          {done ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="text-sm font-bold text-emerald-950">Password Reset Successful</p>
              <p className="text-xs text-emerald-800">
                All older sessions have been invalidated. Please sign in with your new password.
              </p>
              <Link to="/login" className="inline-block">
                <Button variant="purple" size="sm">
                  Go to Sign In
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="reset-token" className="block text-xs font-semibold text-[#361647]">
                  Reset Token
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reset-token"
                    type="text"
                    value={form.token}
                    onChange={(e) => setForm((p) => ({ ...p, token: e.target.value }))}
                    placeholder="Paste your reset token"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-3.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.token && <p className="mt-1 text-xs text-[#b82d53]">{errors.token}</p>}
              </div>

              <div>
                <label htmlFor="reset-new" className="block text-xs font-semibold text-[#361647]">
                  New Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reset-new"
                    type={showNew ? 'text' : 'password'}
                    value={form.newPassword}
                    onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))}
                    placeholder="Min. 8 characters"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-10 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    aria-label="Toggle new password visibility"
                    className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.newPassword && <p className="mt-1 text-xs text-[#b82d53]">{errors.newPassword}</p>}
              </div>

              <div>
                <label htmlFor="reset-confirm" className="block text-xs font-semibold text-[#361647]">
                  Confirm New Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="reset-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    placeholder="Repeat new password"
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

              <Button
                type="submit"
                variant="purple"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                icon={isSubmitting ? Loader2 : KeyRound}
              >
                {isSubmitting ? 'Resetting Password...' : 'Update Password'}
              </Button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6d527d] hover:text-[#662e82]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
