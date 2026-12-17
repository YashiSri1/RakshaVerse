import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, KeyRound, Loader2, Mail } from 'lucide-react';
import BrandLogo from '../../components/ui/BrandLogo';
import Button from '../../components/ui/Button';
import { forgotPasswordApi } from '../../api/authApi';
import { useApp } from '../../context/useApp';

export default function ForgotPasswordPage() {
  const { notify } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid registered email address.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await forgotPasswordApi({ email: email.trim() });
      setSent(true);
      notify({
        title: 'Reset request sent',
        message: 'If an account matches that email, reset instructions have been prepared.',
        variant: 'info',
      });
    } catch (err) {
      setServerError(err.message || 'Unable to process password reset request.');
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
          <h1 className="text-2xl font-extrabold text-[#2a1735]">Reset your password</h1>
          <p className="mt-1 text-sm text-[#6d527d]">
            Enter your account email and we&apos;ll prepare secure password recovery instructions.
          </p>

          {serverError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#efc2ce] bg-[#fdf1f3] px-4 py-3 text-xs text-[#8f1d3e]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          {sent ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="text-sm font-bold text-emerald-950">Reset Request Received</p>
              <p className="text-xs text-emerald-800 leading-relaxed">
                If <span className="font-semibold">{email}</span> is registered, a time-limited reset token has been
                generated (15-minute expiry).
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <Link to="/reset-password">
                  <Button variant="purple" size="sm">
                    Enter Reset Token
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Back to Sign In
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="forgot-email" className="block text-xs font-semibold text-[#361647]">
                  Registered Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d729d]" />
                  <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya.sharma@example.edu"
                    className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2.5 pl-10 pr-3.5 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>
                {error && <p className="mt-1 text-xs text-[#b82d53]">{error}</p>}
              </div>

              <Button
                type="submit"
                variant="purple"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                icon={isSubmitting ? Loader2 : KeyRound}
              >
                {isSubmitting ? 'Sending Request...' : 'Send Reset Instructions'}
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
