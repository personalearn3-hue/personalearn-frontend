import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, MailOpen, Sparkles } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../components/ui/input-otp";
import { verifyEmailSchema, type VerifyEmailValues } from "../lib/auth";

const RESEND_COOLDOWN = 30; // seconds

export function VerifyEmail() {
  const location = useLocation();
  const navState = location.state as { email?: string; role?: string } | null;
  const email = navState?.email ?? "your email";
  const role = navState?.role;

  const [formError, setFormError] = useState("");
  const [verified, setVerified] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailValues>({
    resolver: zodResolver(verifyEmailSchema),
    mode: "onSubmit",
    defaultValues: { code: "" },
  });

  // Tick down the resend cooldown once per second.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function onSubmit(_values: VerifyEmailValues) {
    setFormError("");

    // TODO: Replace with real "verify email code" call.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setVerified(true);
    } catch {
      setFormError("That code didn't work. Please try again.");
    }
  }

  async function handleResend() {
    if (cooldown > 0) return;
    setFormError("");
    setCooldown(RESEND_COOLDOWN);
    // TODO: Replace with real "resend verification code" call.
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-orange-500 to-pink-600 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-200 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="relative z-10 px-16 text-white text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-4xl lg:text-5xl mb-6 leading-tight">
            One last step to<br />
            <span className="font-bold">unlock personaLearn.</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm mx-auto">
            Verifying your email keeps your account secure and your progress safe.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 text-center">
            <Link
              to="/"
              className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent"
            >
              personaLearn
            </Link>
          </div>

          {verified ? (
            /* ── Verified state ────────────────────────────────────────── */
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl mb-2 text-gray-900">Email verified</h2>
              <p className="text-gray-500 mb-8">
                You're all set. Let's personalize how you learn.
              </p>
              <Link
                to="/onboarding"
                state={role ? { role } : undefined}
                className="block w-full py-3.5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all text-center"
              >
                Continue to onboarding
              </Link>
            </div>
          ) : (
            /* ── Code entry ────────────────────────────────────────────── */
            <>
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
                <MailOpen className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-3xl mb-2 text-gray-900">Verify your email</h2>
              <p className="text-gray-500 mb-6">
                We sent a 6-digit code to{" "}
                <span className="font-medium text-gray-700">{email}</span>. Enter it
                below to confirm your account.
              </p>

              {/* DEMO MODE notice — remove once real email codes are sent (M8). */}
              <div className="mb-8 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-900">
                <span className="font-medium">Demo mode:</span> we don't send a real email yet — enter any 6 digits (e.g. <span className="font-mono">123456</span>) to continue.
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <Controller
                    name="code"
                    control={control}
                    render={({ field }) => (
                      <InputOTP
                        maxLength={6}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        containerClassName="justify-between"
                      >
                        <InputOTPGroup className="gap-2 w-full justify-between">
                          {[0, 1, 2, 3, 4, 5].map((i) => (
                            <InputOTPSlot
                              key={i}
                              index={i}
                              className="h-14 w-14 rounded-xl border text-lg"
                            />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>
                    )}
                  />
                  {errors.code && (
                    <p className="mt-2 text-sm text-red-500">{errors.code.message}</p>
                  )}
                </div>

                {formError && (
                  <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2.5">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? "Verifying…" : "Verify email"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-500">
                Didn't get the code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={cooldown > 0}
                  className="text-orange-600 hover:text-pink-600 transition-colors disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
                </button>
              </p>

              <Link
                to="/login"
                className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-orange-600 hover:text-pink-600 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </Link>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}