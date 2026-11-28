"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getClientDeviceId, requestPreciseLocation } from "@/lib/client-device";
import { apiFetch } from "@/lib/api/client";
import { startAuthentication } from "@simplewebauthn/browser";

/* ================================================================== */
/*  Types                                                              */
/* ================================================================== */
type Stage =
  | "logo"
  | "welcome"
  | "methods"
  | "google"
  | "email"
  | "two_factor"
  | "token"
  | "passkey"
  | "qr"
  | "success";

/* ================================================================== */
/*  Field class                                                        */
/* ================================================================== */
const fieldClass =
  "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white placeholder-white/40 outline-none transition-all duration-300 focus:border-white/40 focus:bg-white/10 focus:ring-2 focus:ring-white/10";

type AuthSession = { access_token?: unknown; refresh_token?: unknown };

function extractAuthSession(payload: unknown, depth = 0): AuthSession | null {
  if (!payload || typeof payload !== "object" || depth > 4) return null;
  const value = payload as Record<string, unknown>;
  const accessToken = value.access_token ?? value.accessToken;
  const refreshToken = value.refresh_token ?? value.refreshToken;
  if (accessToken !== undefined || refreshToken !== undefined) {
    return { access_token: accessToken, refresh_token: refreshToken };
  }
  return extractAuthSession(value.session, depth + 1) ?? extractAuthSession(value.data, depth + 1);
}

/* ================================================================== */
/*  Icons                                                              */
/* ================================================================== */
function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconKey() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="8" cy="15" r="4" />
      <path d="m10.85 12.15 8-8" />
      <path d="M18 5 21 8" />
      <path d="M15 8 18 11" />
    </svg>
  );
}

function IconGoogle() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function IconFingerprint() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
      <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
      <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
      <path d="M2 12a10 10 0 0 1 18-6" />
      <path d="M2 16h.01" />
      <path d="M21.8 16c.2-2 .131-5.354 0-6" />
      <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
      <path d="M8.65 22c.21-.66.45-1.32.57-2" />
      <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
    </svg>
  );
}

function IconQR() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 14h3v3h-3z" />
      <path d="M21 14v3" />
      <path d="M14 21h3" />
      <path d="M21 21h-3" />
    </svg>
  );
}

function IconArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ================================================================== */
/*  Brand logo                                                         */
/* ================================================================== */
function BrandLogo({ big = false }: { big?: boolean }) {
  return (
    <Image
      src="/logo.svg"
      alt="BINZEO"
      width={big ? 200 : 132}
      height={big ? 48 : 31}
      priority
      className={`mx-auto w-auto invert transition-all duration-700 ${
        big ? "h-12 sm:h-14" : "h-8"
      }`}
    />
  );
}

function OAuthConnectionMark({
  clientName,
  logoUrl,
}: {
  clientName: string;
  logoUrl: string | null;
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const name = clientName.trim() || "Application";

  return (
    <div className="mx-auto w-full max-w-[360px] rounded-2xl border border-white/12 bg-white/[0.035] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.14em] text-white/45">
        Secure sign-in request
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center gap-2">
        <div className="flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] px-2">
          <Image
            src="/logo.svg"
            alt="BINZEO"
            width={92}
            height={24}
            className="h-5 w-auto invert"
          />
        </div>
        <svg
          viewBox="0 0 64 32"
          fill="none"
          className="h-8 w-16 text-white/70"
          aria-label="Secure connection"
          role="img"
        >
          <path d="M1 16h17M46 16h17" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 3" />
          <path d="M27 10h-2a6 6 0 0 0 0 12h4M37 10h2a6 6 0 0 1 0 12h-4M28 16h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="flex h-12 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-1.5">
          {logoUrl && !logoFailed ? (
            <Image
              src={logoUrl}
              alt={`${name} logo`}
              width={40}
              height={40}
              unoptimized
              loading="eager"
              referrerPolicy="no-referrer"
              className="h-10 w-10 object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <span
              aria-label={`${name} logo placeholder`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-lg font-semibold text-slate-700"
            >
              {name.charAt(0).toUpperCase() || "A"}
            </span>
          )}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center gap-2 text-[11px] text-white/65">
        <span className="truncate text-center font-medium">BINZEO</span>
        <span aria-hidden="true" />
        <span className="truncate text-center font-medium" title={name}>
          {name}
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] text-white/45">
        Your identity is verified by BINZEO and securely returned to this website.
      </p>
    </div>
  );
}

/* ================================================================== */
/*  Method definitions                                                 */
/* ================================================================== */
const METHODS = [
  {
    key: "email" as Stage,
    icon: <IconMail />,
    label: "Continue with Email",
    sub: "Email and password",
  },
  {
    key: "google" as Stage,
    icon: <IconGoogle />,
    label: "Continue with Google",
    sub: "Use your Google account",
  },
  {
    key: "token" as Stage,
    icon: <IconKey />,
    label: "Temporary Token",
    sub: "One-time access code",
  },
  {
    key: "passkey" as Stage,
    icon: <IconFingerprint />,
    label: "Continue with Passkey",
    sub: "Biometric or security key",
  },
  {
    key: "qr" as Stage,
    icon: <IconQR />,
    label: "Scan QR Code",
    sub: "Use your camera",
  },
];

/* ================================================================== */
/*  Main                                                               */
/* ================================================================== */
export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const next = requestedNext?.startsWith("/") && !requestedNext.startsWith("//") ? requestedNext : "/account";
  const oauthClientId = searchParams.get("client_id") ?? "";
  const oauthRedirectUri = searchParams.get("redirect_uri") ?? "";
  const oauthState = searchParams.get("state") ?? "";
  const oauthOneTimeHandoff = searchParams.get("handoff") === "one-time";
  const oauthCodeChallenge = searchParams.get("code_challenge") ?? "";
  const oauthCodeChallengeMethod = searchParams.get("code_challenge_method") ?? "";
  const requestedMethod = searchParams.get("method");
  const oauthHandoff = Boolean(oauthClientId);
  const requestedStage: Stage = requestedMethod === "email" || requestedMethod === "token" || requestedMethod === "passkey" || requestedMethod === "qr"
    ? requestedMethod
    : "methods";
  const oauthRequestShapeValid = Boolean(
    oauthClientId &&
    /^https:\/\//.test(oauthRedirectUri) &&
    /^[A-Za-z0-9_-]{32,128}$/.test(oauthState) &&
    /^[A-Za-z0-9_-]{43}$/.test(oauthCodeChallenge) &&
    oauthCodeChallengeMethod === "S256",
  );

  const [stage, setStage] = useState<Stage>(
    oauthHandoff ? requestedStage : "logo",
  );
  const [logoExiting, setLogoExiting] = useState(false);
  const [welcomeExiting, setWelcomeExiting] = useState(false);
  const [oauthClientName, setOAuthClientName] = useState("");
  const [oauthClientLogoUrl, setOAuthClientLogoUrl] = useState<string | null>(null);
  const [oauthMetadataStatus, setOAuthMetadataStatus] = useState<"none" | "loading" | "valid" | "invalid">(
    oauthHandoff ? (oauthRequestShapeValid ? "loading" : "invalid") : "none",
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [twoFactorChallengeId, setTwoFactorChallengeId] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [temporaryToken, setTemporaryToken] = useState("");
  const [tokenLoading, setTokenLoading] = useState(false);

  const [passkeyLoading, setPasskeyLoading] = useState(false);

  const [scanningQr, setScanningQr] = useState(false);
  const qrScannerRef = useRef<{ stop: () => Promise<void>; clear: () => void } | null>(null);

  const [error, setError] = useState(
    oauthHandoff && !oauthRequestShapeValid
      ? "This Central Auth request is incomplete or invalid. Return to the application and try again."
      : "",
  );
  const [loginLocked, setLoginLocked] = useState(false);

  /* ------------------------------------------------------------- */
  /*  Cinematic transitions with fade-out + fade-in overlap        */
  /* ------------------------------------------------------------- */
  useEffect(() => {
    if (stage === "logo") {
      // Logo shows for 1.4s, then starts fading out at 1.4s
      const fadeOutTimer = setTimeout(() => setLogoExiting(true), 1400);
      // Logo fully gone by 2.0s, welcome starts
      const nextTimer = setTimeout(() => {
        setStage("welcome");
        setLogoExiting(false);
      }, 2000);
      return () => {
        clearTimeout(fadeOutTimer);
        clearTimeout(nextTimer);
      };
    }

    if (stage === "welcome") {
      // Welcome shows, then starts fading out at 1.8s
      const fadeOutTimer = setTimeout(() => setWelcomeExiting(true), 1800);
      // Welcome fully gone by 2.4s, methods appear
      const nextTimer = setTimeout(() => {
        setStage("methods");
        setWelcomeExiting(false);
      }, 2400);
      return () => {
        clearTimeout(fadeOutTimer);
        clearTimeout(nextTimer);
      };
    }
  }, [stage]);

  useEffect(() => {
    if (!oauthHandoff) return;
    if (!oauthRequestShapeValid) return;

    let cancelled = false;
    const query = new URLSearchParams({ client_id: oauthClientId, redirect_uri: oauthRedirectUri });
    void apiFetch<{ client_id: string; client_name: string; brand_name: string; project_name: string; logo_url: string | null }>(`/api/auth/oauth-client?${query.toString()}`)
      .then((result) => {
        if (cancelled) return;
        if (!result.success || result.data.client_id !== oauthClientId) {
          setOAuthMetadataStatus("invalid");
          setError(result.success ? "The application identity did not match." : result.error.message);
          return;
        }
        setOAuthClientName(result.data.client_name || result.data.brand_name || result.data.project_name);
        setOAuthClientLogoUrl(typeof result.data.logo_url === "string" ? result.data.logo_url : null);
        setOAuthMetadataStatus("valid");
      })
      .catch(() => {
        if (cancelled) return;
        setOAuthMetadataStatus("invalid");
        setError("Could not verify the application return address. Please retry from the application.");
      });
    return () => { cancelled = true; };
  }, [oauthHandoff, oauthRequestShapeValid, oauthClientId, oauthRedirectUri]);

  /* ------------------------------------------------------------- */
  /*  Success                                                       */
  /* ------------------------------------------------------------- */
  const handleSuccess = useCallback(async (
    payload?: unknown,
    source = "unknown",
    requestId?: string | null,
  ) => {
    if (!oauthHandoff) {
      setStage("success");
      setTimeout(() => {
        router.push(next);
        router.refresh();
      }, 1800);
      return;
    }

    if (!oauthRequestShapeValid || oauthMetadataStatus !== "valid") {
      setError("The application sign-in request could not be verified. Return to the application and try again.");
      setStage("methods");
      return;
    }
    const session = extractAuthSession(payload);
    const accessToken = session?.access_token;
    if (typeof accessToken !== "string" || accessToken.length === 0) {
      const reference = requestId ? ` Reference: ${requestId}.` : "";
      setError(`Authentication completed, but a secure application handoff could not be created. Please sign in again. [${source}] Missing/invalid: access_token.${reference}`);
      setStage("methods");
      return;
    }

    setStage("success");
    try {
      if (oauthOneTimeHandoff) {
        const result = await apiFetch<{ redirect_url: string; expires_in: number }>("/api/auth/handoff/issue", {
          method: "POST",
          headers: { Authorization: `Bearer ${accessToken}` },
          body: JSON.stringify({
            client_id: oauthClientId,
            redirect_uri: oauthRedirectUri,
            state: oauthState,
            code_challenge: oauthCodeChallenge,
          }),
        });
        if (!result.success) {
          const reference = result.error.request_id ? ` (reference ${result.error.request_id})` : "";
          throw new Error(`${result.error.message}${reference}`);
        }
        const destination = new URL(result.data.redirect_url);
        const callback = new URL(oauthRedirectUri);
        const handoff = new URLSearchParams(destination.hash.replace(/^#/, ""));
        if (
          destination.origin !== callback.origin ||
          destination.pathname !== callback.pathname ||
          destination.search !== callback.search ||
          handoff.get("state") !== oauthState ||
          !/^h1\.[A-Za-z0-9_-]{43}\.\d{13}\.[A-Za-z0-9_-]{43}$/.test(handoff.get("handoff_token") ?? "")
        ) {
          throw new Error("Central Auth returned an invalid application handoff.");
        }
        window.location.replace(destination.toString());
        return;
      }

      const refreshToken = session?.refresh_token;
      if (typeof refreshToken !== "string" || refreshToken.length === 0 || refreshToken.length > 16_384) {
        const reference = requestId ? ` Reference: ${requestId}.` : "";
        setError(`Authentication completed, but a secure application session was not returned. Please sign in again. [${source}] Missing/invalid: refresh_token.${reference}`);
        setStage("methods");
        return;
      }
      const result = await apiFetch<{ redirect_url: string; expires_in: number }>("/api/auth/authorize", {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({
          client_id: oauthClientId,
          redirect_uri: oauthRedirectUri,
          state: oauthState,
          code_challenge: oauthCodeChallenge,
          refresh_token: refreshToken,
        }),
      });
      if (!result.success) {
        const reference = result.error.request_id ? ` (reference ${result.error.request_id})` : "";
        throw new Error(`${result.error.message}${reference}`);
      }
      const destination = new URL(result.data.redirect_url);
      const callback = new URL(oauthRedirectUri);
      if (destination.origin !== callback.origin || destination.pathname !== callback.pathname || destination.searchParams.get("state") !== oauthState || !destination.searchParams.get("code")) {
        throw new Error("Central Auth returned an invalid application callback.");
      }
      window.location.replace(destination.toString());
    } catch (error) {
      setError(error instanceof Error ? error.message : "Application sign-in could not be completed. Please try again.");
      setStage("methods");
    }
  }, [oauthHandoff, oauthRequestShapeValid, oauthMetadataStatus, oauthOneTimeHandoff, oauthClientId, oauthRedirectUri, oauthState, oauthCodeChallenge, next, router]);

  /* ------------------------------------------------------------- */
  /*  Email login                                                   */
  /* ------------------------------------------------------------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (oauthHandoff && oauthMetadataStatus !== "valid") {
      setError("Please wait while Central Auth verifies the application return address.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const preciseLocation = await requestPreciseLocation();
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-binzeo-device-id": getClientDeviceId(),
        },
        body: JSON.stringify({ email, password, location: preciseLocation }),
      });
      const data = await res.json();
      if (!data.success) {
        if (data.error?.code === "LOGIN_RATE_LIMITED") setLoginLocked(true);
        setError(data.error?.message ?? "Login failed");
        setLoading(false);
        return;
      }
      if (data.data?.requires_two_factor) {
        setTwoFactorChallengeId(data.data.challenge_id);
        setTwoFactorCode("");
        setStage("two_factor");
        setLoading(false);
        return;
      }
      void handleSuccess(data, "email_password", res.headers.get("x-request-id"));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Precise location permission is required"
      );
      setLoading(false);
    }
  };

  const handleTwoFactorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (oauthHandoff && oauthMetadataStatus !== "valid") {
      setError("The application return address could not be verified. Restart sign-in from the application.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/two-factor/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-binzeo-device-id": getClientDeviceId() },
        body: JSON.stringify({ challenge_id: twoFactorChallengeId, code: twoFactorCode }),
      });
      const data = await res.json();
      if (!data.success) { setError(data.error?.message ?? "2FA verification failed"); setLoading(false); return; }
      void handleSuccess(data, "email_otp", res.headers.get("x-request-id"));
    } catch { setError("2FA verification failed. Please request a new code."); setLoading(false); }
  };

  /* ------------------------------------------------------------- */
  /*  Temporary token                                               */
  /* ------------------------------------------------------------- */
  const exchangeTemporaryToken = useCallback(
    async (token: string) => {
      if (oauthHandoff && oauthMetadataStatus !== "valid") {
        setError("Please wait while Central Auth verifies the application return address.");
        return;
      }
      setTokenLoading(true);
      setError("");
      try {
        const res = await fetch("/api/auth/temporary-login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-binzeo-device-id": getClientDeviceId(),
          },
          body: JSON.stringify({ token: token.trim() }),
        });
        const data = await res.json();
        if (!data.success) {
          setError(data.error?.message ?? "Temporary login failed");
          setTokenLoading(false);
          return;
        }
        if (data.data?.requires_two_factor) {
          if (!data.data.challenge_id) {
            setError("The 2FA challenge could not be started. Please request a new token.");
            return;
          }
          setTwoFactorChallengeId(data.data.challenge_id);
          setTwoFactorCode("");
          setStage("two_factor");
          return;
        }
        void handleSuccess(data, "temporary_token", res.headers.get("x-request-id"));
      } catch {
        setError("Temporary login failed. Please try again.");
      } finally {
        setTokenLoading(false);
      }
    },
    [handleSuccess, oauthHandoff, oauthMetadataStatus]
  );

  useEffect(() => {
    const hashToken = new URLSearchParams(
      window.location.hash.replace(/^#/, "")
    ).get("temporary_token");
    if (!hashToken) return;
    window.history.replaceState(null, document.title, "/signin");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void exchangeTemporaryToken(hashToken);
  }, [exchangeTemporaryToken]);

  const handleTemporaryLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await exchangeTemporaryToken(temporaryToken);
  };

  /* ------------------------------------------------------------- */
  /*  QR scanner                                                    */
  /* ------------------------------------------------------------- */
  const scanQrToken = async () => {
    setError("");
    setScanningQr(true);
    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode("binzeo-qr-reader");
      qrScannerRef.current = scanner;
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        async (decodedText) => {
          const token = decodedText.startsWith("BINZEO_TEMP_TOKEN:")
            ? decodedText.slice("BINZEO_TEMP_TOKEN:".length)
            : decodedText;
          await scanner.stop().catch(() => undefined);
          scanner.clear();
          qrScannerRef.current = null;
          setScanningQr(false);
          setTemporaryToken(token);
          await exchangeTemporaryToken(token);
        },
        () => undefined
      );
    } catch (err) {
      setScanningQr(false);
      setError(
        err instanceof Error ? err.message : "Camera access was unavailable"
      );
    }
  };

  const stopQrScan = async () => {
    await qrScannerRef.current?.stop().catch(() => undefined);
    qrScannerRef.current?.clear();
    qrScannerRef.current = null;
    setScanningQr(false);
  };

  /* ------------------------------------------------------------- */
  /*  Passkey                                                       */
  /* ------------------------------------------------------------- */
  const handlePasskeyLogin = async () => {
    if (oauthHandoff && oauthMetadataStatus !== "valid") {
      setError("Please wait while Central Auth verifies the application return address.");
      return;
    }
    setPasskeyLoading(true);
    setError("");
    try {
      const optionsRes = await fetch("/api/auth/passkey/options", {
        method: "POST",
      });
      const optionsData = await optionsRes.json();
      if (!optionsData.success)
        throw new Error(optionsData.error?.message ?? "Passkey login failed");
      const response = await startAuthentication({
        optionsJSON: optionsData.data.options,
      });
      const verifyRes = await fetch("/api/auth/passkey/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-binzeo-device-id": getClientDeviceId(),
        },
        body: JSON.stringify({
          challenge_id: optionsData.data.challenge_id,
          challenge: optionsData.data.challenge,
          response,
          oauth_handoff: oauthHandoff,
        }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success)
        throw new Error(verifyData.error?.message ?? "Passkey login failed");
      if (verifyData.data?.requires_two_factor) {
        if (!verifyData.data.challenge_id)
          throw new Error("The 2FA challenge could not be started. Please try again.");
        setTwoFactorChallengeId(verifyData.data.challenge_id);
        setTwoFactorCode("");
        setStage("two_factor");
        return;
      }
      void handleSuccess(verifyData, "passkey", verifyRes.headers.get("x-request-id"));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Passkey login was cancelled"
      );
    } finally {
      setPasskeyLoading(false);
    }
  };

  /* ------------------------------------------------------------- */
  /*  Navigation helpers                                            */
  /* ------------------------------------------------------------- */
  const handleGoogleLogin = async () => {
    window.location.assign(`/api/auth/google?next=${encodeURIComponent(next)}`);
  };

  const selectMethod = (m: Stage) => {
    setError("");
    if (m === "google") {
      void handleGoogleLogin();
      return;
    }
    setStage(m);
  };

  const goBack = () => {
    setError("");
    setStage("methods");
  };

  /* ================================================================== */
  /*  RENDER                                                            */
  /* ================================================================== */
  return (
    <div className="relative w-full min-h-[100dvh] overflow-x-hidden">
      {/* ============ Keyframes ============ */}
      

      {/* ============ Fixed background ============ */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-static.jpg')",
          backgroundColor: "#000",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.38) 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 45%, transparent 0%, rgba(0,0,0,0.38) 100%)",
        }}
      />

      {/* ============================================================ */}
      {/*  STAGE 1 · LOGO — cinematic fade in/out                       */}
      {/* ============================================================ */}
      {stage === "logo" && (
        <div className="absolute inset-0 z-20 flex min-h-[100dvh] items-center justify-center overflow-hidden">
          {/* Breathing radial halo */}
          <div
            className="absolute w-[440px] h-[440px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 68%)",
              animation: logoExiting
                ? "bn-logo-halo-out 0.6s cubic-bezier(0.55, 0, 1, 0.45) both"
                : "bn-logo-halo-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) both, bn-halo-breathe 3.4s ease-in-out 1.2s infinite",
            }}
          />

          {/* Rotating conic glow */}
          <div
            className="absolute w-[720px] h-[720px] rounded-full pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.4) 25%, transparent 55%)",
              filter: "blur(48px)",
              animation: logoExiting
                ? "bn-conic-out 0.6s cubic-bezier(0.55, 0, 1, 0.45) both"
                : "bn-conic-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both, bn-halo-rotate 9s linear 1.4s infinite",
            }}
          />

          {/* Orbiting accent dots */}
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-white/80"
              style={{
                left: `${48 + Math.cos((i * Math.PI) / 2) * 8}%`,
                top: `${48 + Math.sin((i * Math.PI) / 2) * 8}%`,
                animation: logoExiting
                  ? "bn-fade-in 0.3s reverse both"
                  : `bn-orbit ${3.2 + i * 0.5}s ease-in-out ${
                      i * 0.4
                    }s infinite, bn-dot-pulse 2s ease-in-out ${
                      i * 0.3
                    }s infinite`,
                transition: "opacity 0.5s ease-out",
              }}
            />
          ))}

          {/* Logo */}
          <div
            className="relative"
            style={{
              animation: logoExiting
                ? "bn-logo-fade-out 0.6s cubic-bezier(0.55, 0, 1, 0.45) both"
                : "bn-logo-fade-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both",
            }}
          >
            <BrandLogo big />
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/*  STAGE 2 · WELCOME — fade in/out with word reveal             */}
      {/* ============================================================ */}
      {stage === "welcome" && (
        <div
          className="absolute inset-0 z-20 flex min-h-[100dvh] items-center justify-center px-6"
          style={{
            animation: welcomeExiting
              ? "bn-welcome-out 0.6s cubic-bezier(0.55, 0, 1, 0.45) both"
              : undefined,
          }}
        >
          <div className="text-center max-w-[560px]">
            {/* Small logo mark */}
            <div
              style={{
                animation: welcomeExiting
                  ? "bn-welcome-out 0.6s cubic-bezier(0.55, 0, 1, 0.45) both"
                  : "bn-welcome-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
              }}
            >
              <BrandLogo />
            </div>

            {/* Welcome word-by-word */}
            <h1 className="mt-10 text-[42px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.02] text-white">
              {["Welcome", "back"].map((word, i) => (
                <span
                  key={word}
                  className="inline-block"
                  style={{
                    animation: welcomeExiting
                      ? "bn-welcome-out 0.5s cubic-bezier(0.55, 0, 1, 0.45) both"
                      : `bn-word-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${
                          0.15 + i * 0.14
                        }s both`,
                  }}
                >
                  {word}
                  {i === 0 && "\u00A0"}
                </span>
              ))}
            </h1>

            {/* Underline accent */}
            <div
              className="mx-auto mt-6 h-[2px] w-16 bg-white/60 rounded-full origin-center"
              style={{
                animation: welcomeExiting
                  ? "bn-fade-in 0.3s reverse both"
                  : "bn-underline 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both",
              }}
            />

            {/* Subtitle */}
            <p
              className="mt-8 text-[16px] sm:text-[17px] text-white/75 leading-relaxed"
              style={{
                animation: welcomeExiting
                  ? "bn-welcome-out 0.5s cubic-bezier(0.55, 0, 1, 0.45) both"
                  : "bn-word-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.7s both",
              }}
            >
              Let&apos;s get you into your BINZEO account.
            </p>

            {/* Security note */}
            <p
              className="mt-7 text-[12px] text-white/45 leading-relaxed max-w-[380px] mx-auto"
              style={{
                animation: welcomeExiting
                  ? "bn-welcome-out 0.5s cubic-bezier(0.55, 0, 1, 0.45) both"
                  : "bn-word-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.95s both",
              }}
            >
              For account security, your browser will ask permission to share
              your precise location during sign-in.
            </p>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/*  STAGE 3-7 · METHODS + FORMS                                 */}
      {/* ============================================================ */}
      {(stage === "methods" ||
        stage === "email" ||
        stage === "two_factor" ||
        stage === "token" ||
        stage === "passkey" ||
        stage === "qr") && (
        <div className="relative z-10 flex min-h-[100dvh] items-center justify-center px-4 py-8 sm:py-12">
          <div
            className="w-full max-w-[460px] rounded-[32px] border border-white/12 bg-white/[0.06] backdrop-blur-2xl shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.15)] px-6 py-8 sm:px-8 sm:py-9 text-white"
            style={{
              animation:
                "bn-card-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
            }}
          >
            {oauthHandoff && (
              <div className="mb-6">
                <OAuthConnectionMark
                  clientName={oauthClientName || "Verifying application…"}
                  logoUrl={oauthMetadataStatus === "valid" ? oauthClientLogoUrl : null}
                />
              </div>
            )}
            {/* ============================================================ */}
            {/*  METHODS VIEW — ONLY options                                   */}
            {/* ============================================================ */}
            {stage === "methods" && (
              <div>
                <div className="grid gap-2.5">
                  {METHODS.filter((method) => !oauthHandoff || method.key !== "google").map((m, i) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => selectMethod(m.key)}
                      className="group flex items-center gap-4 w-full rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-xl px-4 py-4 text-left transition-all duration-500 hover:bg-white/[0.12] hover:border-white/25 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
                      style={{
                        animation: `bn-method-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${
                          0.08 + i * 0.08
                        }s both`,
                      }}
                    >
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white/90 group-hover:bg-white/20 group-hover:scale-105 transition-all duration-500">
                        {m.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[14.5px] font-medium text-white">
                          {m.label}
                        </div>
                        <div className="text-[12px] text-white/50 mt-0.5">
                          {m.sub}
                        </div>
                      </div>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-white/40 group-hover:text-white/80 group-hover:translate-x-1 transition-all duration-500"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  ))}
                </div>

                {!oauthHandoff && (
                  <>
                {/* Social separator */}
                <div
                  className="my-6 flex items-center gap-3 text-[10.5px] text-white/40 uppercase tracking-[0.12em]"
                  style={{
                    animation: `bn-fade-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both`,
                  }}
                >
                  <span className="h-px flex-1 bg-white/12" />
                  <span>or continue with</span>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                {/* Social buttons */}
                <div
                  className="grid grid-cols-2 gap-3"
                  style={{
                    animation: `bn-method-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setError("Apple sign-in is not available yet.")
                    }
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl py-3 text-sm font-medium text-white transition-all duration-500 hover:bg-white/12 hover:border-white/25 hover:-translate-y-0.5"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Apple
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setError("Phone sign-in is not available yet.")
                    }
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl py-3 text-sm font-medium text-white transition-all duration-500 hover:bg-white/12 hover:border-white/25 hover:-translate-y-0.5"
                  >
                    <Image
                      src="/icons/phone.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="invert"
                    />
                    Phone
                  </button>
                </div>
                  </>
                )}

                {error && (
                  <div
                    className="mt-5 rounded-2xl border border-red-400/25 bg-red-500/10 backdrop-blur-xl px-4 py-3 text-sm text-red-200"
                    style={{
                      animation:
                        "bn-fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
                    }}
                  >
                    {error}
                  </div>
                )}

                <p
                  className="mt-7 text-center text-[13px] text-white/60"
                  style={{
                    animation: `bn-fade-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.75s both`,
                  }}
                >
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-medium text-white hover:text-white/80 transition-colors"
                  >
                    Create one
                  </Link>
                </p>
              </div>
            )}

            {/* ============================================================ */}
            {/*  EMAIL VIEW                                                   */}
            {/* ============================================================ */}
            {stage === "email" && (
              <div
                style={{
                  animation:
                    "bn-slide-in-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
              >
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Back"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-2.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 mb-5"
                >
                  <IconArrowLeft />
                  <span className="text-[12px]">Back</span>
                </button>

                <h2 className="text-[24px] font-semibold tracking-[-0.03em]">
                  Sign in with email
                </h2>
                <p className="mt-1.5 text-[13px] text-white/55">
                  Enter your credentials to continue.
                </p>

                {error && (
                  <div className={`mt-5 rounded-2xl border backdrop-blur-xl px-4 py-3 text-sm ${loginLocked ? "border-white/30 bg-white/10 text-white" : "border-red-400/25 bg-red-500/10 text-red-200"}`}>
                    {loginLocked && <div className="mb-1 font-semibold">Sign-in temporarily locked</div>}
                    <div>{error}</div>
                    {loginLocked && <div className="mt-1 text-xs text-white/60">Access resets automatically 24 hours after the fifth failed attempt.</div>}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loginLocked}
                    autoComplete="email"
                    placeholder="Your Email"
                    aria-label="Email"
                    className={fieldClass}
                  />
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={loginLocked}
                      autoComplete="current-password"
                      placeholder="Your Password"
                      aria-label="Password"
                      className={`${fieldClass} pr-16`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-white/60 hover:text-white transition-colors uppercase tracking-wider"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  <div className="pt-1 text-center">
                    <Link
                      href="/forgot-password"
                      className="text-[13px] text-white/60 hover:text-white transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || loginLocked || (oauthHandoff && oauthMetadataStatus !== "valid")}
                    className="mt-2 w-full rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,0.4)] hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </button>
                </form>
              </div>
            )}

            {stage === "two_factor" && (
              <div style={{ animation: "bn-slide-in-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) both" }}>
                <button type="button" onClick={() => { if (oauthHandoff) setStage(requestedStage); else setStage("email"); setError(""); }} className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-2.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 mb-5">
                  <IconArrowLeft /><span className="text-[12px]">Back</span>
                </button>
                <h2 className="text-[24px] font-semibold tracking-[-0.03em]">{oauthHandoff ? `Verify ${oauthClientName || "application"} sign-in` : "Verify your sign-in"}</h2>
                <p className="mt-1.5 text-[13px] text-white/55">{oauthHandoff ? `Enter the 6-digit code sent to your email to finish signing in to ${oauthClientName || "the application"}. It expires in 30 seconds.` : "Enter the 6-digit code sent to your email. It expires in 30 seconds."}</p>
                {error && <div className="mt-5 rounded-2xl border border-red-400/25 bg-red-500/10 backdrop-blur-xl px-4 py-3 text-sm text-red-200">{error}</div>}
                <form onSubmit={handleTwoFactorSubmit} className="mt-6 space-y-3">
                  <input type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={twoFactorCode} onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, "").slice(0, 6))} required autoFocus autoComplete="one-time-code" placeholder="000000" aria-label="2FA code" className={`${fieldClass} text-center text-2xl tracking-[0.35em]`} />
                  <button type="submit" disabled={loading || twoFactorCode.length !== 6 || (oauthHandoff && oauthMetadataStatus !== "valid")} className="mt-2 w-full rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Verifying..." : oauthHandoff ? `Verify and continue to ${oauthClientName || "application"}` : "Verify and sign in"}</button>
                </form>
              </div>
            )}

            {/* ============================================================ */}
            {/*  TOKEN VIEW                                                   */}
            {/* ============================================================ */}
            {stage === "token" && (
              <div
                style={{
                  animation:
                    "bn-slide-in-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
              >
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Back"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-2.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 mb-5"
                >
                  <IconArrowLeft />
                  <span className="text-[12px]">Back</span>
                </button>

                <h2 className="text-[24px] font-semibold tracking-[-0.03em]">
                  Temporary token
                </h2>
                <p className="mt-1.5 text-[13px] text-white/55">
                  Use a one-time token from Account → Security.
                </p>

                {error && (
                  <div className="mt-5 rounded-2xl border border-red-400/25 bg-red-500/10 backdrop-blur-xl px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}

                <form
                  onSubmit={handleTemporaryLogin}
                  className="mt-6 space-y-3"
                >
                  <input
                    type="password"
                    value={temporaryToken}
                    onChange={(e) => setTemporaryToken(e.target.value)}
                    required
                    autoComplete="one-time-code"
                    placeholder="Paste temporary token"
                    aria-label="Temporary login token"
                    className={fieldClass}
                  />

                  <button
                    type="submit"
                    disabled={tokenLoading || (oauthHandoff && oauthMetadataStatus !== "valid")}
                    className="w-full rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,0.4)] hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {tokenLoading ? "Signing in..." : "Sign in with token"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setStage("qr");
                    }}
                    className="w-full rounded-full border border-white/15 bg-transparent py-2.5 text-[12px] text-white/70 transition-all duration-300 hover:bg-white/5 hover:border-white/25"
                  >
                    Or scan QR code instead
                  </button>
                </form>
              </div>
            )}

            {/* ============================================================ */}
            {/*  PASSKEY VIEW                                                 */}
            {/* ============================================================ */}
            {stage === "passkey" && (
              <div
                style={{
                  animation:
                    "bn-slide-in-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
              >
                {!oauthHandoff && (
                  <button
                    type="button"
                    onClick={goBack}
                    aria-label="Back"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-2.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 mb-5"
                  >
                    <IconArrowLeft />
                    <span className="text-[12px]">Back</span>
                  </button>
                )}

                <div className="text-center">
                  <div
                    className="mx-auto w-20 h-20 rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center text-white/90"
                    style={{
                      animation:
                        "bn-halo-breathe 3.5s ease-in-out infinite",
                    }}
                  >
                    <div className="scale-150">
                      <IconFingerprint />
                    </div>
                  </div>

                  <h2 className="mt-6 text-[24px] font-semibold tracking-[-0.03em]">
                    {oauthHandoff ? `Verify ${oauthClientName || "application"} sign-in` : "Sign in with Passkey"}
                  </h2>
                  <p className="mt-2 text-[13px] text-white/55 max-w-xs mx-auto leading-relaxed">
                    {oauthHandoff
                      ? `Confirm with your saved passkey. Central Auth will securely return you to ${oauthClientName || "the application"} after verification.`
                      : "Use your fingerprint, face, or security key to sign in securely."}
                  </p>

                  {error && (
                    <div className="mt-5 rounded-2xl border border-red-400/25 bg-red-500/10 backdrop-blur-xl px-4 py-3 text-sm text-red-200 text-left">
                      {error}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handlePasskeyLogin}
                    disabled={passkeyLoading || (oauthHandoff && oauthMetadataStatus !== "valid")}
                    className="mt-7 w-full rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,0.4)] hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {passkeyLoading ? "Checking passkey..." : oauthHandoff ? "Verify with passkey" : "Continue"}
                  </button>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/*  QR VIEW                                                      */}
            {/* ============================================================ */}
            {stage === "qr" && (
              <div
                style={{
                  animation:
                    "bn-slide-in-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
              >
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Back"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-2.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300 mb-5"
                >
                  <IconArrowLeft />
                  <span className="text-[12px]">Back</span>
                </button>

                <h2 className="text-[24px] font-semibold tracking-[-0.03em]">
                  Scan QR token
                </h2>
                <p className="mt-1.5 text-[13px] text-white/55">
                  Point your camera at the QR code on your other device.
                </p>

                {error && (
                  <div className="mt-5 rounded-2xl border border-red-400/25 bg-red-500/10 backdrop-blur-xl px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}

                <div className="mt-6">
                  {!scanningQr ? (
                    <button
                      type="button"
                      onClick={scanQrToken}
                      disabled={tokenLoading || (oauthHandoff && oauthMetadataStatus !== "valid")}
                      className="w-full rounded-full bg-white py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,0.4)] hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Open camera
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div
                        id="binzeo-qr-reader"
                        className="overflow-hidden rounded-2xl border border-white/15"
                      />
                      <button
                        type="button"
                        onClick={stopQrScan}
                        className="w-full rounded-full border border-white/15 bg-transparent py-2.5 text-[12px] text-white/60 hover:text-white transition-colors"
                      >
                        Stop camera
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/*  STAGE · SUCCESS                                              */}
      {/* ============================================================ */}
      {stage === "success" && (
        <div className="relative z-10 flex min-h-[100dvh] items-center justify-center px-6">
          <div className="text-center max-w-md">
            {oauthHandoff && (
              <div className="mb-6">
                <OAuthConnectionMark clientName={oauthClientName || "your application"} logoUrl={oauthClientLogoUrl} />
              </div>
            )}
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full border border-white/40"
                style={{
                  animation:
                    "bn-ring 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite",
                }}
              />
              <div
                className="absolute inset-0 rounded-full border border-white/30"
                style={{
                  animation:
                    "bn-ring-2 1.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s infinite",
                }}
              />
              <div
                className="w-20 h-20 rounded-full bg-white/10 border border-white/25 backdrop-blur-xl flex items-center justify-center text-white"
                style={{
                  animation:
                    "bn-pop 0.75s cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
              >
                <IconCheck />
              </div>
            </div>

            <h1
              className="mt-8 text-[32px] sm:text-[38px] font-semibold tracking-[-0.035em] text-white"
              style={{
                animation:
                  "bn-word-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both",
              }}
            >
              {oauthHandoff ? `Sign-in verified for ${oauthClientName || "your application"}` : "Welcome to BINZEO"}
            </h1>
            <p
              className="mt-3 text-[14.5px] text-white/70"
              style={{
                animation:
                  "bn-word-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both",
              }}
            >
              {oauthHandoff ? "Returning to the application securely…" : "You&apos;re signed in. Taking you in…"}
            </p>

            <div
              className="mt-8 flex items-center justify-center gap-1.5"
              style={{
                animation:
                  "bn-fade-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/70"
                  style={{
                    animation: `bn-dot 1.4s ease-in-out ${
                      i * 0.15
                    }s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
