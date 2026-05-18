import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, MailCheck, Sparkles } from "lucide-react";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../lib/auth";

export function ForgotPassword() {
  const [formError, setFormError] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setFormError("");

    // TODO: Replace with real "request password reset" call.
    // The success state below shows regardless of whether the email
    // exists — this avoids leaking which addresses are registered.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSentTo(values.email);
    } catch {
      setFormError("Something went wrong. Please try again.");
    }
  }

  const fieldClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl border bg-gray-50 focus:bg-white focus:ring-2 outline-none transition-all text-gray-900 placeholder:text-gray-400 ${
      hasError
        ? "border-red-300 focus:border-red-400 focus:ring-red-100"
        : "border-gray-200 focus:border-orange-400 focus:ring-orange-100"
    }`;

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
            Locked out?<br />
            <span className="font-bold">We'll get you back in.</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm mx-auto">
            Enter your email and we'll send a secure link to reset your password.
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

          {sentTo ? (
            /* ── Success state ──────────────────────────────────────────── */
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
                <MailCheck className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-3xl mb-2 text-gray-900">Check your email</h2>
              <p className="text-gray-500 mb-8">
                If an account exists for{" "}
                <span className="font-medium text-gray-700">{sentTo}</span>, a password
                reset link is on its way. It expires in 30 minutes.
              </p>

              <button
                type="button"
                onClick={() => onSubmit({ email: getValues("email") })}
                disabled={isSubmitting}
                className="w-full py-3.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Resending…" : "Resend email"}
              </button>

              <Link
                to="/login"
                className="mt-4 inline-flex items-center justify-center gap-2 text-sm text-orange-600 hover:text-pink-600 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </Link>
            </div>
          ) : (
            /* ── Request form ──────────────────────────────────────────── */
            <>
              <h2 className="text-3xl mb-2 text-gray-900">Forgot password?</h2>
              <p className="text-gray-500 mb-8">
                No worries — enter the email tied to your account and we'll send a
                reset link.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                    className={fieldClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-red-500">{errors.email.message}</p>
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
                  className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none mt-2"
                >
                  {isSubmitting ? "Sending link…" : "Send reset link"}
                </button>
              </form>

              <Link
                to="/login"
                className="mt-8 inline-flex items-center justify-center gap-2 text-sm text-orange-600 hover:text-pink-600 transition-colors"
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