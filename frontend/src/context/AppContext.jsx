import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppContext } from './useApp';
import {
  changePasswordApi,
  getMyProfileApi,
  loginApi,
  logoutApi,
  registerApi,
  updateMyProfileApi,
} from '../api/authApi';
import {
  getStoredToken,
  isJwtExpired,
  registerUnauthorizedHandler,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from '../api/client';
import {
  SAMPLE_ALERTS,
  SAMPLE_CAMPUS_INCIDENTS,
  SAMPLE_GUARDIANS,
  SAMPLE_LOCATION_FALLBACK,
  SAMPLE_SAFESENSE_REPORTS,
  SAMPLE_USER,
} from '../data/mockData';

function mapBackendUser(apiUser) {
  if (!apiUser) return SAMPLE_USER;
  return {
    id: apiUser.id,
    fullName: apiUser.name || SAMPLE_USER.fullName,
    name: apiUser.name || SAMPLE_USER.fullName,
    email: apiUser.email || '',
    phone: apiUser.phone || '',
    role: apiUser.role || 'USER',
    campus: apiUser.campusName || SAMPLE_USER.campus,
    campusName: apiUser.campusName || '',
    hostelBlock: apiUser.hostelBlock || SAMPLE_USER.hostelBlock,
    emergencyNote: apiUser.emergencyNote || '',
    createdAt: apiUser.createdAt || null,
  };
}

function readCachedUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const [token, setToken] = useState(() => {
    const stored = getStoredToken();
    return stored && !isJwtExpired(stored) ? stored : null;
  });
  const [user, setUser] = useState(() => readCachedUser() || SAMPLE_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const stored = getStoredToken();
    return Boolean(stored && !isJwtExpired(stored));
  });
  const [isAuthChecking, setIsAuthChecking] = useState(() => {
    const stored = getStoredToken();
    return Boolean(stored && !isJwtExpired(stored));
  });

  // Privacy & consent state (explicit opt-in for location sharing)
  const [consentSettings, setConsentSettings] = useState({
    locationSharingEnabled: false,
    shareWithGuardiansOnly: true,
    autoExpireMinutes: 30,
    discreetSosMode: false,
    fcmNotificationsEnabled: false,
  });

  const [locationState, setLocationState] = useState({
    coords: SAMPLE_LOCATION_FALLBACK,
    isLiveGps: false,
    isFetching: false,
    error: null,
  });

  const [sosState, setSosState] = useState({
    status: 'IDLE',
    triggeredAt: null,
    discreet: false,
    sharedLocationIncluded: false,
    acknowledgedGuardians: [],
  });

  const [guardians, setGuardians] = useState(SAMPLE_GUARDIANS);
  const [alerts, setAlerts] = useState(SAMPLE_ALERTS);
  const [campusIncidents, setCampusIncidents] = useState(SAMPLE_CAMPUS_INCIDENTS);
  const [safeSenseReports, setSafeSenseReports] = useState(SAMPLE_SAFESENSE_REPORTS);
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    ({ title, message, variant = 'info', duration = 4200 }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, message, variant }]);
      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
    },
    [dismissToast]
  );

  const clearSession = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setToken(null);
    setIsAuthenticated(false);
    setUser(SAMPLE_USER);
  }, []);

  const persistAuthSession = useCallback((authPayload) => {
    const mapped = mapBackendUser(authPayload.user);
    try {
      localStorage.setItem(TOKEN_STORAGE_KEY, authPayload.token);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mapped));
    } catch {
      // ignore storage errors
    }
    setToken(authPayload.token);
    setUser(mapped);
    setIsAuthenticated(true);
    return mapped;
  }, []);

  // Register global 401 / expired session handler
  useEffect(() => {
    registerUnauthorizedHandler((msg) => {
      clearSession();
      notify({
        title: 'Session Expired',
        message: msg || 'Please sign in again to continue.',
        variant: 'warning',
      });
    });
  }, [clearSession, notify]);

  // Verify existing JWT on startup
  useEffect(() => {
    let active = true;
    const stored = getStoredToken();
    if (!stored || isJwtExpired(stored)) {
      return undefined;
    }

    getMyProfileApi()
      .then((res) => {
        if (!active) return;
        const mapped = mapBackendUser(res.data);
        setUser(mapped);
        setIsAuthenticated(true);
        try {
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mapped));
        } catch {
          // ignore
        }
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) {
          clearSession();
        }
      })
      .finally(() => {
        if (active) setIsAuthChecking(false);
      });

    return () => {
      active = false;
    };
  }, [clearSession]);

  const login = useCallback(
    async ({ email, password }) => {
      const res = await loginApi({ email, password });
      const mapped = persistAuthSession(res.data);
      notify({
        title: 'Welcome back',
        message: `Signed in as ${mapped.fullName}.`,
        variant: 'success',
      });
      return mapped;
    },
    [persistAuthSession, notify]
  );

  const register = useCallback(
    async ({ name, email, password, phone }) => {
      const res = await registerApi({ name, email, password, phone });
      const mapped = persistAuthSession(res.data);
      notify({
        title: 'Account created',
        message: `Welcome to RakshaVerse, ${mapped.fullName}.`,
        variant: 'success',
      });
      return mapped;
    },
    [persistAuthSession, notify]
  );

  const logout = useCallback(async () => {
    try {
      if (getStoredToken()) {
        await logoutApi();
      }
    } catch {
      // Clear local session even if token was already expired or server unreachable
    } finally {
      clearSession();
      notify({
        title: 'Signed out',
        message: 'Your session token has been invalidated.',
        variant: 'info',
      });
    }
  }, [clearSession, notify]);

  const updateProfile = useCallback(
    async ({ name, phone, campusName, hostelBlock, emergencyNote }) => {
      const res = await updateMyProfileApi({ name, phone, campusName, hostelBlock, emergencyNote });
      const mapped = mapBackendUser(res.data);
      setUser(mapped);
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mapped));
      } catch {
        // ignore
      }
      notify({
        title: 'Profile updated',
        message: 'Your profile details have been saved securely.',
        variant: 'success',
      });
      return mapped;
    },
    [notify]
  );

  const changePassword = useCallback(
    async ({ currentPassword, newPassword, confirmPassword }) => {
      const res = await changePasswordApi({ currentPassword, newPassword, confirmPassword });
      persistAuthSession(res.data);
      notify({
        title: 'Password updated',
        message: 'Previous tokens were invalidated and a fresh session token was issued.',
        variant: 'success',
      });
      return res.data;
    },
    [persistAuthSession, notify]
  );

  const updateConsent = useCallback(
    (patch) => {
      setConsentSettings((prev) => ({ ...prev, ...patch }));
      notify({
        title: 'Privacy preferences updated',
        message: 'Consent settings saved for this session.',
        variant: 'info',
      });
    },
    [notify]
  );

  const requestLiveLocation = useCallback(() => {
    if (!consentSettings.locationSharingEnabled) {
      notify({
        title: 'Location consent required',
        message: 'Enable location sharing consent before requesting browser GPS coordinates.',
        variant: 'warning',
      });
      return;
    }

    if (!navigator.geolocation) {
      setLocationState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by this browser. Showing sample coordinates.',
      }));
      return;
    }

    setLocationState((prev) => ({ ...prev, isFetching: true, error: null }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationState({
          coords: {
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
            label: 'Browser GPS Coordinates (Consent Active)',
            accuracyMeters: Math.round(pos.coords.accuracy || 25),
            source: 'browser-gps',
          },
          isLiveGps: true,
          isFetching: false,
          error: null,
        });
        notify({
          title: 'Live coordinates acquired',
          message: 'Browser GPS coordinates updated under active consent.',
          variant: 'success',
        });
      },
      (err) => {
        setLocationState((prev) => ({
          ...prev,
          isFetching: false,
          error: err.message || 'Unable to access GPS. Showing sample preview location.',
        }));
        notify({
          title: 'GPS unavailable',
          message: 'Using sample coordinates because browser location permission was declined or unavailable.',
          variant: 'warning',
        });
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [consentSettings.locationSharingEnabled, notify]);

  const triggerSosPreview = useCallback(
    ({ discreet = false, includeLocationOverride = false } = {}) => {
      const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const includeLoc = consentSettings.locationSharingEnabled || includeLocationOverride;

      setSosState({
        status: 'ACTIVE',
        triggeredAt: nowLabel,
        discreet,
        sharedLocationIncluded: includeLoc,
        acknowledgedGuardians: [],
      });

      const newAlert = {
        id: `alt-${Date.now().toString().slice(-4)}`,
        type: discreet ? 'SilentShield Discreet SOS (UI Preview)' : 'SilentShield Quick SOS (UI Preview)',
        status: 'ACTIVE',
        timestamp: `Today, ${nowLabel}`,
        locationNote: includeLoc
          ? `${locationState.coords.lat}, ${locationState.coords.lng} (Consent verified)`
          : 'Location omitted per privacy settings',
        acknowledgedBy: 'Awaiting guardian acknowledgement',
        escalated: false,
      };
      setAlerts((prev) => [newAlert, ...prev]);

      notify({
        title: discreet ? 'Silent SOS Activated (UI Preview)' : 'Emergency SOS Activated (UI Preview)',
        message: 'Deterministic alert workflow started.',
        variant: 'danger',
        duration: 5500,
      });
    },
    [consentSettings.locationSharingEnabled, locationState.coords.lat, locationState.coords.lng, notify]
  );

  const escalateSosPreview = useCallback(() => {
    setSosState((prev) => ({ ...prev, status: 'ESCALATED' }));
    setAlerts((prev) =>
      prev.map((a, idx) => (idx === 0 ? { ...a, status: 'ESCALATED', escalated: true } : a))
    );
    notify({
      title: 'Escalated to Tier-2 Guardians (Preview)',
      message: 'Secondary contacts and campus desk flagged.',
      variant: 'warning',
    });
  }, [notify]);

  const acknowledgeSosPreview = useCallback(
    (guardianName) => {
      setSosState((prev) => ({
        ...prev,
        acknowledgedGuardians: prev.acknowledgedGuardians.includes(guardianName)
          ? prev.acknowledgedGuardians
          : [...prev.acknowledgedGuardians, guardianName],
      }));
      notify({
        title: 'Guardian Acknowledgement Simulated',
        message: `${guardianName} marked alert as acknowledged.`,
        variant: 'success',
      });
    },
    [notify]
  );

  const resolveSosPreview = useCallback(() => {
    setSosState({
      status: 'RESOLVED',
      triggeredAt: null,
      discreet: false,
      sharedLocationIncluded: false,
      acknowledgedGuardians: [],
    });
    setAlerts((prev) =>
      prev.map((a, idx) => (idx === 0 && a.status !== 'RESOLVED' ? { ...a, status: 'RESOLVED' } : a))
    );
    notify({
      title: 'SOS Marked Safe / Resolved',
      message: 'Alert workflow closed.',
      variant: 'success',
    });
  }, [notify]);

  const addGuardian = useCallback(
    (guardianData) => {
      const created = {
        ...guardianData,
        id: `grd-${Date.now()}`,
        fcmReady: false,
        lastAckStatus: 'Added in session',
      };
      setGuardians((prev) => [...prev, created]);
      notify({
        title: 'Trusted contact added',
        message: `${guardianData.name} added to your Guardian Circle.`,
        variant: 'success',
      });
    },
    [notify]
  );

  const removeGuardian = useCallback(
    (id) => {
      setGuardians((prev) => prev.filter((g) => g.id !== id));
      notify({
        title: 'Trusted contact removed',
        message: 'Guardian removed from session.',
        variant: 'info',
      });
    },
    [notify]
  );

  const addSafeSenseReport = useCallback(
    (report) => {
      const newReport = {
        ...report,
        id: `ss-${Date.now()}`,
        createdAt: 'Just now (Session)',
        intensity: report.severity === 'High' ? 0.9 : report.severity === 'Medium' ? 0.7 : 0.45,
      };
      setSafeSenseReports((prev) => [newReport, ...prev]);
      notify({
        title: 'Anonymized report submitted (Preview)',
        message: 'Added to SafeSense community map and feed.',
        variant: 'success',
      });
    },
    [notify]
  );

  const addCampusIncident = useCallback(
    (incident) => {
      const newItem = {
        ...incident,
        id: `cmp-${Date.now().toString().slice(-4)}`,
        status: 'OPEN',
        reportedAt: 'Just now (Session)',
      };
      setCampusIncidents((prev) => [newItem, ...prev]);
      notify({
        title: 'Campus report logged (Preview)',
        message: 'Incident visible in CampusRakshak tracker.',
        variant: 'success',
      });
    },
    [notify]
  );

  const value = useMemo(
    () => ({
      token,
      user,
      setUser,
      isAuthenticated,
      isAuthChecking,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      consentSettings,
      updateConsent,
      locationState,
      requestLiveLocation,
      sosState,
      triggerSosPreview,
      escalateSosPreview,
      acknowledgeSosPreview,
      resolveSosPreview,
      guardians,
      setGuardians,
      addGuardian,
      removeGuardian,
      alerts,
      campusIncidents,
      addCampusIncident,
      safeSenseReports,
      addSafeSenseReport,
      toasts,
      notify,
      dismissToast,
    }),
    [
      token,
      user,
      isAuthenticated,
      isAuthChecking,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      consentSettings,
      updateConsent,
      locationState,
      requestLiveLocation,
      sosState,
      triggerSosPreview,
      escalateSosPreview,
      acknowledgeSosPreview,
      resolveSosPreview,
      guardians,
      addGuardian,
      removeGuardian,
      alerts,
      campusIncidents,
      addCampusIncident,
      safeSenseReports,
      addSafeSenseReport,
      toasts,
      notify,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
