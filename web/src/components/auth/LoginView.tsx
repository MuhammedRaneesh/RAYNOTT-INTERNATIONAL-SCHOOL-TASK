"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  Loader2Icon,
  LogOutIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import {
  AUTH_STORAGE_KEY,
  clearLocalSession,
  getStoredUser,
  ROLE_REDIRECT_PATHS,
  saveLocalSession,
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
  emptyIdentifierError: string;
  destinationLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: "parent",
    label: "Parent",
    heading: "Parent Login",
    subheading: "Use your registered mobile number or email to continue.",
    identifierLabel: "Registered Mobile Number or Email",
    identifierPlaceholder: "e.g. +91 98000 00000 or parent@example.com",
    emptyIdentifierError: "Please enter your registered mobile number or email.",
    destinationLabel: "Open Parent Dashboard",
    icon: UsersIcon,
  },
  {
    id: "student",
    label: "Student",
    heading: "Student Login",
    subheading: "Continue using your school-issued admission number.",
    identifierLabel: "Admission Number",
    identifierPlaceholder: "e.g. RIS-2026-001",
    emptyIdentifierError: "Please enter your admission number.",
    destinationLabel: "Open Student Dashboard",
    icon: GraduationCapIcon,
  },
  {
    id: "staff",
    label: "Staff",
    heading: "Staff Login",
    subheading: "Continue using your assigned Raynott Staff ID.",
    identifierLabel: "Staff ID",
    identifierPlaceholder: "e.g. STF-1042",
    emptyIdentifierError: "Please enter your staff ID.",
    destinationLabel: "Open Staff Dashboard",
    icon: ShieldCheckIcon,
  },
];

function parseRole(param: string | null): UserRole {
  if (param === "student" || param === "staff" || param === "parent") {
    return param;
  }
  return "parent";
}

function subscribeAuthStorage(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (e: StorageEvent) => {
    if (e.key === null || e.key === AUTH_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function getSnapshotString(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeRole = parseRole(searchParams.get("role"));

  // Sync cleanly with localStorage without triggering cascading effect renders
  const storedRaw = useSyncExternalStore(
    subscribeAuthStorage,
    getSnapshotString,
    () => null
  );
  const [localUserOverride, setLocalUserOverride] = useState<AuthUser | null | undefined>(
    undefined
  );

  const currentUser: AuthUser | null =
    localUserOverride !== undefined
      ? localUserOverride
      : storedRaw
        ? getStoredUser()
        : null;

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    identifier?: string;
    password?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const roleConfig =
    ROLE_CONFIGS.find((item) => item.id === activeRole) ?? ROLE_CONFIGS[0];

  const handleSelectRole = (nextRole: UserRole) => {
    if (submitting) return;
    setIdentifier("");
    setPassword("");
    setFieldErrors({});
    router.replace(`/login?role=${nextRole}`, { scroll: false });
  };

  const validate = (): boolean => {
    const errors: { identifier?: string; password?: string } = {};
    if (!identifier.trim()) {
      errors.identifier = roleConfig.emptyIdentifierError;
    }
    if (!password) {
      errors.password = "Please enter your password.";
    } else if (password.length < 4) {
      errors.password = "Password must be at least 4 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || submitting) return;
    if (!validate()) return;

    isSubmittingRef.current = true;
    setSubmitting(true);

    const user = saveLocalSession({
      role: activeRole,
      identifier: identifier.trim(),
    });
    setLocalUserOverride(user);
    setPassword("");
    setFieldErrors({});

    router.push(ROLE_REDIRECT_PATHS[activeRole]);
  };

  const handleLogout = () => {
    clearLocalSession();
    setLocalUserOverride(null);
    setIdentifier("");
    setPassword("");
    setFieldErrors({});
    setSubmitting(false);
    isSubmittingRef.current = false;
  };

  const currentRoleConfig = currentUser
    ? ROLE_CONFIGS.find((item) => item.id === currentUser.role) ?? ROLE_CONFIGS[0]
    : roleConfig;

  return (
    <section className="min-h-screen bg-mist flex items-stretch overflow-x-clip">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* Left Panel: Clean Typographic Indigo Welcome Panel (no image) */}
        <div className="lg:col-span-5 xl:col-span-6 bg-dark text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 flex flex-col justify-between relative overflow-hidden">
          {/* Quiet geometric arch linework echoing Raynott's brand shape */}
          <div
            className="pointer-events-none hidden lg:block absolute -bottom-24 right-12 w-[360px] h-[520px] rounded-t-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none hidden lg:block absolute -bottom-16 right-20 w-[280px] h-[440px] rounded-t-full border border-accent/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-28 -left-28 size-80 rounded-full bg-primary/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/85 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              <ArrowLeftIcon className="size-4" />
              <span>Back to website</span>
            </Link>
          </div>

          <div className="relative z-10 my-10 lg:my-0 max-w-lg">
            <div
              className="mb-7 relative flex h-12 w-11 items-center justify-center rounded-t-full rounded-b-[5px] bg-primary text-white border border-white/15"
              aria-hidden="true"
            >
              <span className="font-display text-[22px] font-bold leading-none mt-0.5">
                R
              </span>
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
            </div>

            <h1 className="font-display text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance">
              Welcome back to Raynott
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.62] text-white/75 max-w-[38ch]">
              A connected school community starts here.
            </p>
          </div>

          <p className="relative z-10 hidden lg:block text-[13px] text-white/55">
            Raynott International School &bull; Inspiring Young Minds. Building Global Leaders.
          </p>
        </div>

        {/* Right Panel: White Login Card */}
        <div className="lg:col-span-7 xl:col-span-6 bg-mist flex items-center justify-center px-4 py-10 sm:px-8 sm:py-12 lg:px-14">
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
                  School Portal Sign-In
                </p>
              </div>
            </div>

            {currentUser ? (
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
                        {currentUser.identifier}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[13.5px] leading-[1.6] text-muted-foreground">
                  Demo session saved locally in your browser. Continue to your section or log out to switch accounts.
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button asChild variant="accent" size="lg" className="flex-1 h-11">
                    <Link href={ROLE_REDIRECT_PATHS[currentUser.role]}>
                      <span>{currentRoleConfig.destinationLabel}</span>
                      <ArrowRightIcon className="size-4" />
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1 h-11"
                    onClick={handleLogout}
                  >
                    <LogOutIcon className="size-4" />
                    <span>Log out</span>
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

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="login-identifier">
                      {roleConfig.identifierLabel}
                    </Label>
                    <Input
                      id="login-identifier"
                      name="identifier"
                      type="text"
                      autoComplete="username"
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

                <p className="mt-4 text-center text-[12px] text-muted-foreground">
                  Frontend demo mode: user details are stored locally in your browser (passwords are not stored).
                </p>

                <p className="mt-5 pt-5 border-t border-line text-center text-[13px] text-muted-foreground">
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
