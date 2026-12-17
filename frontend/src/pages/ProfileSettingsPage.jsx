import { useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Save,
  Settings,
  Shield,
  User,
} from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { useApp } from '../context/useApp';

export default function ProfileSettingsPage() {
  const { user, updateProfile, changePassword, consentSettings, updateConsent } = useApp();

  const [form, setForm] = useState({
    fullName: user.fullName || '',
    email: user.email || '',
    phone: user.phone || '',
    campus: user.campusName || user.campus || '',
    hostelBlock: user.hostelBlock || '',
    emergencyNote: user.emergencyNote || '',
  });
  const [errors, setErrors] = useState({});
  const [profileError, setProfileError] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Change password state
  const [pwdForm, setPwdForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPwd, setShowPwd] = useState({ current: false, next: false, confirm: false });
  const [pwdErrors, setPwdErrors] = useState({});
  const [pwdServerError, setPwdServerError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState(false);
  const [isChangingPwd, setIsChangingPwd] = useState(false);

  const browserSupportsNotifications = typeof window !== 'undefined' && 'Notification' in window;
  const notificationPermission = browserSupportsNotifications ? Notification.permission : 'unsupported';

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSaved(false);
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = 'Full name is required.';
    if (!/^[+\d\s-]{8,20}$/.test(form.phone.trim())) errs.phone = 'Valid phone number is required.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSavingProfile(true);
    try {
      await updateProfile({
        name: form.fullName.trim(),
        phone: form.phone.trim(),
        campusName: form.campus.trim() || null,
        hostelBlock: form.hostelBlock.trim() || null,
        emergencyNote: form.emergencyNote.trim() || null,
      });
      setProfileSaved(true);
    } catch (err) {
      setProfileError(err.message || 'Unable to update profile.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdServerError('');
    setPwdSuccess(false);

    const errs = {};
    if (!pwdForm.currentPassword) errs.currentPassword = 'Current password is required.';
    if (pwdForm.newPassword.length < 8) errs.newPassword = 'New password must be at least 8 characters.';
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }
    setPwdErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsChangingPwd(true);
    try {
      await changePassword(pwdForm);
      setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPwdSuccess(true);
    } catch (err) {
      setPwdServerError(err.message || 'Unable to change password.');
    } finally {
      setIsChangingPwd(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
            <Settings className="h-3.5 w-3.5" />
            Account, Consent &amp; Preferences
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">Profile &amp; Privacy Settings</h1>
          <p className="mt-1 text-sm text-[#5c436b]">
            Manage personal emergency notes, password security, consent-first location defaults, and notifications.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Card>
              <CardHeader
                title="Personal & Campus Information"
                subtitle="Synced with your RakshaVerse profile"
                badge={user.role}
              />

              {profileError && (
                <div className="mb-4 flex items-start gap-2 rounded-2xl border border-[#efc2ce] bg-[#fdf1f3] px-3.5 py-2.5 text-xs text-[#8f1d3e]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{profileError}</span>
                </div>
              )}
              {profileSaved && (
                <div className="mb-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Profile saved securely.</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prof-name" className="block text-xs font-semibold text-[#361647]">
                      Full Name
                    </label>
                    <div className="relative mt-1">
                      <User className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#8d729d]" />
                      <input
                        id="prof-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                        className="w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] py-2 pl-10 pr-3 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                      />
                    </div>
                    {errors.fullName && <p className="mt-1 text-xs text-[#b82d53]">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#361647]">
                      Phone Number
                    </label>
                    <input
                      id="prof-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      className="mt-1 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-3.5 py-2 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#b82d53]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prof-email" className="block text-xs font-semibold text-[#361647]">
                      Email (Account Identifier)
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      value={form.email}
                      disabled
                      className="mt-1 w-full rounded-2xl border border-[#eadff5] bg-[#f6f1fc]/60 px-3.5 py-2 text-sm text-[#6d527d] cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label htmlFor="prof-campus" className="block text-xs font-semibold text-[#361647]">
                      Institution / Organization
                    </label>
                    <input
                      id="prof-campus"
                      type="text"
                      value={form.campus}
                      onChange={(e) => setForm((p) => ({ ...p, campus: e.target.value }))}
                      className="mt-1 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-3.5 py-2 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="prof-hostel" className="block text-xs font-semibold text-[#361647]">
                    Hostel / Residence Block
                  </label>
                  <input
                    id="prof-hostel"
                    type="text"
                    value={form.hostelBlock}
                    onChange={(e) => setForm((p) => ({ ...p, hostelBlock: e.target.value }))}
                    className="mt-1 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-3.5 py-2 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="prof-note" className="block text-xs font-semibold text-[#361647]">
                    Emergency Medical / Responder Note
                  </label>
                  <textarea
                    id="prof-note"
                    rows={2}
                    value={form.emergencyNote}
                    onChange={(e) => setForm((p) => ({ ...p, emergencyNote: e.target.value }))}
                    className="mt-1 w-full rounded-2xl border border-[#decff0] bg-[#fdf9f6] px-3.5 py-2 text-sm focus:border-[#662e82] focus:bg-white focus:outline-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="purple"
                  disabled={isSavingProfile}
                  icon={isSavingProfile ? Loader2 : Save}
                >
                  {isSavingProfile ? 'Saving Profile...' : 'Save Profile Changes'}
                </Button>
              </form>
            </Card>

            {/* Change Password */}
            <Card tone="blush">
              <CardHeader
                title="Change Password"
                subtitle="Updating your password invalidates all older JWT sessions"
              />

              {pwdServerError && (
                <div className="mb-4 flex items-start gap-2 rounded-2xl border border-[#efc2ce] bg-white px-3.5 py-2.5 text-xs text-[#8f1d3e]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{pwdServerError}</span>
                </div>
              )}
              {pwdSuccess && (
                <div className="mb-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Password updated and session token rotated.</span>
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="pwd-current" className="block text-xs font-semibold text-[#361647]">
                    Current Password
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="pwd-current"
                      type={showPwd.current ? 'text' : 'password'}
                      value={pwdForm.currentPassword}
                      onChange={(e) => setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))}
                      className="w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 pr-10 text-sm focus:border-[#662e82] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((p) => ({ ...p, current: !p.current }))}
                      aria-label="Toggle current password"
                      className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                    >
                      {showPwd.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {pwdErrors.currentPassword && (
                    <p className="mt-1 text-xs text-[#b82d53]">{pwdErrors.currentPassword}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pwd-new" className="block text-xs font-semibold text-[#361647]">
                      New Password
                    </label>
                    <div className="relative mt-1">
                      <input
                        id="pwd-new"
                        type={showPwd.next ? 'text' : 'password'}
                        value={pwdForm.newPassword}
                        onChange={(e) => setPwdForm((p) => ({ ...p, newPassword: e.target.value }))}
                        placeholder="Min. 8 characters"
                        className="w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 pr-10 text-sm focus:border-[#662e82] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((p) => ({ ...p, next: !p.next }))}
                        aria-label="Toggle new password"
                        className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                      >
                        {showPwd.next ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {pwdErrors.newPassword && (
                      <p className="mt-1 text-xs text-[#b82d53]">{pwdErrors.newPassword}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pwd-confirm" className="block text-xs font-semibold text-[#361647]">
                      Confirm New Password
                    </label>
                    <div className="relative mt-1">
                      <input
                        id="pwd-confirm"
                        type={showPwd.confirm ? 'text' : 'password'}
                        value={pwdForm.confirmPassword}
                        onChange={(e) => setPwdForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                        placeholder="Repeat new password"
                        className="w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 pr-10 text-sm focus:border-[#662e82] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((p) => ({ ...p, confirm: !p.confirm }))}
                        aria-label="Toggle confirm password"
                        className="absolute right-3 top-2.5 text-[#8d729d] hover:text-[#361647] cursor-pointer"
                      >
                        {showPwd.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {pwdErrors.confirmPassword && (
                      <p className="mt-1 text-xs text-[#b82d53]">{pwdErrors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isChangingPwd}
                  icon={isChangingPwd ? Loader2 : KeyRound}
                >
                  {isChangingPwd ? 'Updating Password...' : 'Update Password'}
                </Button>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card tone="lavender">
              <CardHeader title="Privacy & Consent Controls" subtitle="Explicit opt-in defaults" />
              <div className="space-y-3">
                <label className="flex items-center justify-between rounded-2xl border border-[#e3d3f4] bg-white/90 p-3.5 cursor-pointer hover:bg-white">
                  <div className="flex items-center gap-3">
                    <Lock className="h-4 w-4 text-[#662e82]" />
                    <div>
                      <p className="text-sm font-semibold text-[#2a1735]">Location Sharing Consent</p>
                      <p className="text-xs text-[#6d527d]">Allow sharing GPS coordinates when active</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={consentSettings.locationSharingEnabled}
                    onChange={(e) => updateConsent({ locationSharingEnabled: e.target.checked })}
                    className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-[#e3d3f4] bg-white/90 p-3.5 cursor-pointer hover:bg-white">
                  <div className="flex items-center gap-3">
                    <Shield className="h-4 w-4 text-[#c47488]" />
                    <div>
                      <p className="text-sm font-semibold text-[#2a1735]">Guardians-Only Visibility</p>
                      <p className="text-xs text-[#6d527d]">Restrict live location exclusively to approved contacts</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={consentSettings.shareWithGuardiansOnly}
                    onChange={(e) => updateConsent({ shareWithGuardiansOnly: e.target.checked })}
                    className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                  />
                </label>
              </div>
            </Card>

            <Card tone="peach">
              <CardHeader title="Push Notifications (FCM Readiness)" subtitle="Browser notification status" />
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between rounded-2xl bg-white/90 p-3.5 border border-[#f2d6c8]">
                  <div className="flex items-center gap-2.5">
                    <Bell className="h-4 w-4 text-[#662e82]" />
                    <span className="font-semibold text-[#2a1735]">Browser Notification API</span>
                  </div>
                  <span className="rounded-full bg-[#f6f1fc] px-2.5 py-0.5 font-semibold text-[#662e82] capitalize">
                    {notificationPermission}
                  </span>
                </div>

                <label className="flex items-center justify-between rounded-2xl border border-[#f2d6c8] bg-white/90 p-3.5 cursor-pointer hover:bg-white">
                  <div>
                    <p className="text-sm font-semibold text-[#2a1735]">Enable FCM Alerts (When Supported)</p>
                    <p className="text-xs text-[#6d527d]">Firebase Cloud Messaging service worker integrates with notifications.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={consentSettings.fcmNotificationsEnabled}
                    onChange={(e) => updateConsent({ fcmNotificationsEnabled: e.target.checked })}
                    className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                  />
                </label>

                <div className="flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>In-app alert inbox fallback always remains active even if push is blocked.</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
