"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  Loader2Icon,
  LogOutIcon,
  ShieldCheckIcon,
  UsersIcon,
  WifiOffIcon,
} from "lucide-react";
import {
  AuthApiError,
  loginRequest,
  logoutRequest,
  restoreSession,
  type AuthUser,
  type UserRole,
} from "@/lib/auth-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RoleConfig {
  id: UserRole;
  label: string;
  heading: string;
  subheading: string;
  identifierLabel: string;
  identifierPlaceholder: string;
  autoComplete: string;
  emptyIdentifierError: string;
  inputType: "text";
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: "parent",
    label: "Parent",
    heading: "Parent Login",
    subheading: "Use your registered mobile number or email to sign in.",
    identifierLabel: "Registered Mobile Number or Email",
    identifierPlaceholder: "e.g. +91 98000 00000 or parent@example.com",
    autoComplete: "username",
    emptyIdentifierError: "Please enter your registered mobile number or email.",
    inputType: "text",
    icon: UsersIcon,
  },
  {
    id: "student",
    label: "Student",
    heading: "Student Login",
    subheading: "Sign in using your school-issued admission number.",
    identifierLabel: "Admission Number",
    identifierPlaceholder: "e.g. RIS-2026-001",
    autoComplete: "username",
    emptyIdentifierError: "Please enter your admission number.",
    inputType: "text",
    icon: GraduationCapIcon,
  },
  {
    id: "staff",
    label: "Staff",
    heading: "Staff Login",
    subheading: "Sign in using your assigned Raynott Staff ID.",
    identifierLabel: "Staff ID",
    identifierPlaceholder: "e.g. STF-1042",
    autoComplete: "username",
    emptyIdentifierError: "Please enter your staff ID.",
    inputType: "text",
    icon: ShieldCheckIcon,
  },
];

function parseRole(param: string | null): UserRole {
  if (param === "student" || param === "staff" || param === "parent") {
    return param;
  }
  return "parent";
}

function displayIdentifier(user: AuthUser): string {
  if (user.role === "parent") return user.mobile ?? user.email ?? "Registered parent";
  if (user.role === "student") return user.admissionNumber ?? "Student account";
  return user.staffId ?? "Staff account";
}

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeRole = parseRole(searchParams.get("role"));

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<{
    identifier?: string;
    password?: string;
  }>({});
  const [formError, setFormError] = useState<{
    kind: "invalid" | "network" | "server" | "rate_limited";
    message: string;
  } | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [sessionState, setSessionState] = useState<"checking" | "guest" | "authenticated">(
    "checking"
  );
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  const isSubmittingRef = useRef(false);

  // Restore authenticated state from HTTP-only cookie via GET /api/auth/me
  useEffect(() => {
    let cancelled = false;

    restoreSession()
      .then((user) => {
        if (cancelled) return;
        if (user) {
          setCurrentUser(user);
          setSessionState("authenticated");
        } else {
          setCurrentUser(null);
          setSessionState("guest");
        }
      })
      .catch(() => {
        if (cancelled) return;
        setCurrentUser(null);
        setSessionState("guest");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const roleConfig =
    ROLE_CONFIGS.find((item) => item.id === activeRole) ?? ROLE_CONFIGS[0];

  const handleSelectRole = (nextRole: UserRole) => {
    if (submitting) return;
    setIdentifier("");
    setPassword("");
    setFieldErrors({});
    setFormError(null);
    router.replace(`/login?role=${nextRole}`, { scroll: false });
  };

  const validate = (): boolean => {
    const errors: { identifier?: string; password?: string } = {};
    if (!identifier.trim()) {
      errors.identifier = roleConfig.emptyIdentifierError;
    }
    if (!password) {
      errors.password = "Please enter your password.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || submitting) return;

    setFormError(null);
    if (!validate()) return;

    isSubmittingRef.current = true;
    setSubmitting(true);

    try {
      const user = await loginRequest({
        role: activeRole,
        identifier: identifier.trim(),
        password,
      });
      setCurrentUser(user);
      setSessionState("authenticated");
      setPassword("");
      setFieldErrors({});
      setFormError(null);
    } catch (err) {
      if (err instanceof AuthApiError) {
        if (err.kind === "network") {
          setFormError({ kind: "network", message: err.message });
        } else if (err.kind === "rate_limited") {
          setFormError({ kind: "rate_limited", message: err.message });
        } else if (err.kind === "invalid_credentials" || err.kind === "validation") {
          setFormError({ kind: "invalid", message: err.message });
        } else {
          setFormError({ kind: "server", message: err.message });
        }
      } else {
        setFormError({
          kind: "server",
          message: "Something went wrong on our side. Please try again later.",
        });
      }
    } finally {
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutRequest();
    } catch {
      // Clear local UI state even if network is interrupted
    } finally {
      setCurrentUser(null);
      setSessionState("guest");
      setIdentifier("");
      setPassword("");
      setFieldErrors({});
      setFormError(null);
      setLoggingOut(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-140px)] bg-mist py-6 sm:py-10 lg:py-0 lg:flex lg:items-stretch overflow-x-clip">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 mx-auto max-w-[1600px] lg:min-h-[calc(100vh-140px)]">
        {/* Left Panel: Indigo Welcome Banner + Arch Photo */}
        <div className="lg:col-span-6 bg-dark text-white px-5 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-primary/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-24 size-72 rounded-full bg-accent/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center max-w-md w-full">
            <div className="relative w-44 sm:w-52 lg:w-[270px] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[16px] border-4 border-white/20 bg-primary/30 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] mb-6 lg:mb-8">
              <Image
                src="/images/hero-campus.jpg"
                alt="Students walking across Raynott International School campus"
                fill
                priority
                sizes="(max-width: 1024px) 208px, 270px"
                className="object-cover"
              />
            </div>

            <h1 className="font-display text-[28px] sm:text-[34px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-white text-balance">
              Welcome back to Raynott
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.6] text-white/80 max-w-[36ch]">
              A connected school community starts here.
            </p>
          </div>
        </div>

        {/* Right Panel: White Login Card */}
        <div className="lg:col-span-6 bg-mist flex items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-14">
          <div className="w-full max-w-[460px] rounded-[20px] border border-line bg-white p-6 sm:p-8 shadow-[0_18px_46px_-26px_rgba(27,22,80,0.22)]">
            {/* Brand mark matching Header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="relative flex h-11 w-10 shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] bg-primary text-white shadow-sm"
                aria-hidden="true"
              >
                <span className="font-display text-[20px] font-bold leading-none mt-0.5">
                  R
                </span>
                <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[15px] sm:text-[16px] font-bold leading-tight text-dark truncate">
                  RAYNOTT INTERNATIONAL SCHOOL
                </p>
                <p className="text-[12px] text-muted-foreground">
                  Secure School Portal Sign-In
                </p>
              </div>
            </div>

            {sessionState === "checking" ? (
              <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
                <Loader2Icon className="size-6 animate-spin text-primary" />
                <p className="text-[14px] text-muted-foreground">
                  Checking your session...
                </p>
              </div>
            ) : sessionState === "authenticated" && currentUser ? (
              <div className="flex flex-col gap-5 py-2">
                <div className="rounded-[14px] border border-[#C6F0D6] bg-[#ECFDF3] p-5 flex items-start gap-3">
                  <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-display text-[18px] font-bold text-dark">
                      Signed in as {currentUser.name}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <Badge variant="default" className="capitalize">
                        {currentUser.role}
                      </Badge>
                      <span className="text-[13px] font-medium text-muted-foreground truncate">
                        {displayIdentifier(currentUser)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[13.5px] leading-[1.6] text-muted-foreground">
                  Your session is active and protected with an HTTP-only cookie. Role-specific dashboards will be connected in the next phase.
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button asChild variant="outline" size="lg" className="flex-1 h-11">
                    <Link href="/">Return home</Link>
                  </Button>
                  <Button
                    type="button"
                    variant="accent"
                    size="lg"
                    className="flex-1 h-11"
                    disabled={loggingOut}
                    onClick={handleLogout}
                  >
                    {loggingOut ? (
                      <>
                        <Loader2Icon className="size-4 animate-spin" />
                        <span>Logging out...</span>
                      </>
                    ) : (
                      <>
                        <LogOutIcon className="size-4" />
                        <span>Log out</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <h2 className="font-display text-[24px] sm:text-[26px] font-bold leading-tight text-dark">
                    {roleConfig.heading}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    {roleConfig.subheading}
                  </p>
                </div>

                {/* Role Tabs */}
                <div
                  role="tablist"
                  aria-label="Select login role"
                  className="grid grid-cols-3 gap-1.5 rounded-[12px] bg-mist border border-line p-1 mb-6"
                >
                  {ROLE_CONFIGS.map((role) => {
                    const Icon = role.icon;
                    const isActive = activeRole === role.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        disabled={submitting}
                        onClick={() => handleSelectRole(role.id)}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-[9px] py-2.5 px-2 text-[13.5px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60",
                          isActive
                            ? "bg-primary text-white shadow-sm"
                            : "text-dark hover:bg-white/70 hover:text-primary"
                        )}
                      >
                        <Icon className="size-4 shrink-0" />
                        <span>{role.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Form Error Alert */}
                {formError && (
                  <div
                    role="alert"
                    className={cn(
                      "mb-4 rounded-[11px] border px-3.5 py-3 flex items-start gap-2.5 text-[13.5px] leading-[1.5]",
                      formError.kind === "network"
                        ? "border-amber-300 bg-amber-50 text-amber-900"
                        : "border-red-200 bg-red-50 text-[#991B1B]"
                    )}
                  >
                    {formError.kind === "network" ? (
                      <WifiOffIcon className="size-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircleIcon className="size-4 shrink-0 mt-0.5" />
                    )}
                    <span>{formError.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="login-identifier">
                      {roleConfig.identifierLabel}
                    </Label>
                    <Input
                      id="login-identifier"
                      name="identifier"
                      type={roleConfig.inputType}
                      autoComplete={roleConfig.autoComplete}
                      value={identifier}
                      disabled={submitting}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (fieldErrors.identifier) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            identifier: undefined,
                          }));
                        }
                        if (formError) setFormError(null);
                      }}
                      placeholder={roleConfig.identifierPlaceholder}
                      aria-invalid={Boolean(fieldErrors.identifier)}
                      aria-describedby={
                        fieldErrors.identifier ? "login-identifier-error" : undefined
                      }
                      className={cn(
                        "h-11",
                        fieldErrors.identifier &&
                          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                      )}
                    />
                    {fieldErrors.identifier && (
                      <p
                        id="login-identifier-error"
                        className="text-[12.5px] font-medium text-destructive"
                      >
                        {fieldErrors.identifier}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        disabled={submitting}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (fieldErrors.password) {
                            setFieldErrors((prev) => ({
                              ...prev,
                              password: undefined,
                            }));
                          }
                          if (formError) setFormError(null);
                        }}
                        placeholder="Enter your password"
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={
                          fieldErrors.password ? "login-password-error" : undefined
                        }
                        className={cn(
                          "h-11 pr-11",
                          fieldErrors.password &&
                            "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        disabled={submitting}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-[8px] text-muted-foreground hover:bg-mist hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOffIcon className="size-4" />
                        ) : (
                          <EyeIcon className="size-4" />
                        )}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p
                        id="login-password-error"
                        className="text-[12.5px] font-medium text-destructive"
                      >
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={submitting}
                    className="w-full h-11 text-[15px] mt-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2Icon className="size-4 animate-spin" />
                        <span>Logging in...</span>
                      </>
                    ) : (
                      <span>Log in</span>
                    )}
                  </Button>
                </form>

                <p className="mt-6 pt-5 border-t border-line text-center text-[13px] text-muted-foreground">
                  Need help?{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-primary hover:underline"
                  >
                    Contact the school office.
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
