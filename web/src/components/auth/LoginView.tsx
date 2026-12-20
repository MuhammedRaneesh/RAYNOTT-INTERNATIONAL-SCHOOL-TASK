"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  Loader2Icon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import {
  useLoginMutation,
  useLogoutMutation,
  useSessionQuery,
} from "@/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api-client";
import { DEMO_ACCOUNTS, ROLE_REDIRECT_PATHS } from "@/lib/auth-api";
import type { UserRole } from "@/types/auth.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  loginSchema,
  type LoginFormValues,
} from "./validation/auth.validation";

interface RoleConfig {
  id: UserRole;
  label: string;
  heading: string;
  subheading: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: "parent",
    label: "Parent",
    heading: "Parent Login",
    subheading: "Sign in using your registered parent email and password.",
    icon: UsersIcon,
  },
  {
    id: "student",
    label: "Student",
    heading: "Student Login",
    subheading: "Sign in using your school-issued student email and password.",
    icon: GraduationCapIcon,
  },
  {
    id: "staff",
    label: "Staff",
    heading: "Staff Login",
    subheading: "Sign in using your assigned staff email and password.",
    icon: ShieldCheckIcon,
  },
];

function parseRole(param: string | null): UserRole {
  if (param === "student" || param === "staff" || param === "parent") {
    return param;
  }
  return "parent";
}

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeRole = parseRole(searchParams.get("role"));

  const { data: sessionData, isLoading: sessionLoading } = useSessionQuery();
  const loginMutation = useLoginMutation();
  const logoutMutation = useLogoutMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isBusy =
    isSubmitting || loginMutation.isPending || logoutMutation.isPending;

  const currentUser = sessionData?.user ?? null;

  useEffect(() => {
    if (!sessionLoading && !isBusy && currentUser) {
      router.replace(ROLE_REDIRECT_PATHS[currentUser.role]);
    }
  }, [currentUser, isBusy, router, sessionLoading]);

  const roleConfig =
    ROLE_CONFIGS.find((item) => item.id === activeRole) ?? ROLE_CONFIGS[0];
  const demoAccount = DEMO_ACCOUNTS[activeRole];

  const handleSelectRole = (nextRole: UserRole) => {
    if (isBusy) return;
    reset({ email: "", password: "" });
    setAuthError(null);
    router.replace(`/login?role=${nextRole}`, { scroll: false });
  };

  const handleUseDemoAccount = () => {
    if (isBusy) return;
    setValue("email", demoAccount.email, { shouldValidate: true });
    setValue("password", demoAccount.password, { shouldValidate: true });
    setAuthError(null);
  };

  const onSubmit = async (values: LoginFormValues) => {
    if (isBusy) return;
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const result = await loginMutation.mutateAsync(values);

      if (result.user.role !== activeRole) {
        await logoutMutation.mutateAsync();
        setAuthError(
          `This account belongs to the ${result.user.role} portal. Switch to the ${result.user.role} tab to sign in.`
        );
        setIsSubmitting(false);
        return;
      }

      setValue("password", "");
      router.replace(ROLE_REDIRECT_PATHS[result.user.role]);
    } catch (error) {
      setIsSubmitting(false);
      setAuthError(
        getApiErrorMessage(error, "Invalid email or password. Please try again.")
      );
    }
  };

  return (
    <section className="min-h-screen bg-mist flex items-stretch overflow-x-clip">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* Left Panel: Clean Typographic Indigo Welcome Panel */}
        <div className="lg:col-span-5 xl:col-span-6 bg-dark text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 flex flex-col justify-between relative overflow-hidden">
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

            {sessionLoading || (currentUser && !isBusy) ? (
              <div className="py-12 flex items-center justify-center gap-2.5 text-[14px] font-medium text-muted-foreground">
                <Loader2Icon className="size-5 animate-spin text-primary" />
                <span>
                  {currentUser
                    ? "Redirecting to your dashboard..."
                    : "Checking session..."}
                </span>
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
                        disabled={isBusy}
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

                <form
                  onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                  noValidate
                  className="space-y-4"
                >
                  {authError && (
                    <div
                      role="alert"
                      className="rounded-[10px] border border-destructive/30 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-destructive flex items-start gap-2"
                    >
                      <AlertCircleIcon className="size-4 shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <Label htmlFor="login-email">Email Address</Label>
                    <Input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      disabled={isBusy}
                      placeholder={demoAccount.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "login-email-error" : undefined
                      }
                      className={cn(
                        "h-11",
                        errors.email &&
                          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                      )}
                      {...register("email", {
                        onChange: () => {
                          if (authError) setAuthError(null);
                        },
                      })}
                    />
                    {errors.email && (
                      <p
                        id="login-email-error"
                        className="text-[12.5px] font-medium text-destructive"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        disabled={isBusy}
                        placeholder="Enter your password"
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                          errors.password ? "login-password-error" : undefined
                        }
                        className={cn(
                          "h-11 pr-11",
                          errors.password &&
                            "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                        )}
                        {...register("password", {
                          onChange: () => {
                            if (authError) setAuthError(null);
                          },
                        })}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        disabled={isBusy}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-[8px] text-muted-foreground hover:bg-mist hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOffIcon className="size-4" />
                        ) : (
                          <EyeIcon className="size-4" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p
                        id="login-password-error"
                        className="text-[12.5px] font-medium text-destructive"
                      >
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={isBusy}
                    className="w-full h-11 text-[15px] mt-2"
                  >
                    {isBusy ? (
                      <>
                        <Loader2Icon className="size-4 animate-spin" />
                        <span>Logging in...</span>
                      </>
                    ) : (
                      <span>Log in</span>
                    )}
                  </Button>
                </form>

                {/* Seeded Test Account Credentials */}
                <div className="mt-5 rounded-[12px] border border-dashed border-input bg-mist/70 p-4 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-primary">
                      Test Account ({roleConfig.label})
                    </span>
                    <button
                      type="button"
                      onClick={handleUseDemoAccount}
                      disabled={isBusy}
                      className="text-[12px] font-bold text-primary hover:underline cursor-pointer disabled:opacity-60"
                    >
                      Fill credentials
                    </button>
                  </div>
                  <div className="text-[12.5px] leading-[1.55] text-muted-foreground space-y-0.5">
                    <p>
                      Email:{" "}
                      <span className="font-semibold text-dark">
                        {demoAccount.email}
                      </span>
                    </p>
                    <p>
                      Password:{" "}
                      <span className="font-semibold text-dark">
                        {demoAccount.password}
                      </span>
                    </p>
                    <p>
                      ID:{" "}
                      <span className="font-semibold text-dark">
                        {demoAccount.identifier}
                      </span>
                    </p>
                  </div>
                </div>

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
