import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Info, Sparkles } from "lucide-react";
import {
  DEMO_CREDENTIALS,
  loginSchema,
  SIGNUP_ROLE_IDS,
  type LoginValues,
} from "../lib/auth";
import { ROLE_CONFIGS, ROLE_DESTINATIONS, useRole, type RoleId } from "../context/RoleContext";

export function Login() {
  const navigate = useNavigate();
  const { signIn } = useRole();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  const selectedRole = watch("role");

  async function onSubmit(values: LoginValues) {
    setFormError("");

    // DEMO MODE: accept the shared demo credentials and route straight to the
    // chosen role's dashboard. Remove once real auth is wired (M8).
    await new Promise((resolve) => setTimeout(resolve, 600));
    const emailMatches =
      values.email.trim().toLowerCase() === DEMO_CREDENTIALS.email;
    const passwordMatches = values.password === DEMO_CREDENTIALS.password;

    if (emailMatches && passwordMatches) {
      // Demo account holds every role so the role switcher can be exercised.
      // Real auth (M8) will derive availableRoles from the user's account.
      signIn(SIGNUP_ROLE_IDS as readonly RoleId[] as RoleId[], values.role);
      navigate(ROLE_DESTINATIONS[values.role]);
      return;
    }

    setFormError(
      "Those credentials don't match the demo account. Use the credentials shown above."
    );
  }

  const fieldClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-800 focus:ring-2 outline-none transition-all text-gray-900 dark:text-white placeholder:text-gray-400 ${
      hasError
        ? "border-red-300 dark:border-red-500/60 focus:border-red-400 focus:ring-red-100"
        : "border-gray-200 dark:border-gray-700 focus:border-orange-400 focus:ring-orange-100"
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
            Welcome back to<br />
            <span className="font-bold">personaLearn</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm mx-auto">
            Your personalized learning journey continues here. Pick up right where you left off.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-white/70 text-sm mt-1">Avatars</p>
            </div>
            <div>
              <p className="text-3xl font-bold">10k+</p>
              <p className="text-white/70 text-sm mt-1">Learners</p>
            </div>
            <div>
              <p className="text-3xl font-bold">95%</p>
              <p className="text-white/70 text-sm mt-1">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-white dark:bg-gray-950">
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

          <h2 className="text-3xl mb-2 text-gray-900 dark:text-white">Sign in</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-orange-600 hover:text-pink-600 transition-colors"
            >
              Get started
            </Link>
          </p>

          {/* Demo credentials notice */}
          <div className="mb-6 rounded-xl border border-orange-200 dark:border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 p-4">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-orange-600 mt-0.5 shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-orange-900 dark:text-orange-200">
                  Demo credentials
                </p>
                <p className="text-orange-800/90 dark:text-orange-200/80 mt-1">
                  Email: <span className="font-mono">{DEMO_CREDENTIALS.email}</span>
                  <br />
                  Password: <span className="font-mono">{DEMO_CREDENTIALS.password}</span>
                </p>
                <p className="text-xs text-orange-700/80 dark:text-orange-200/60 mt-2">
                  Pick any role below to view that dashboard.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Role selector */}
            <fieldset>
              <legend className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Sign in as…
              </legend>
              <div
                className="grid grid-cols-2 md:grid-cols-3 gap-2.5"
                aria-invalid={!!errors.role}
              >
                {SIGNUP_ROLE_IDS.map((roleId) => {
                  const config = ROLE_CONFIGS[roleId];
                  const Icon = config.Icon;
                  const isSelected = selectedRole === roleId;
                  return (
                    <label key={roleId} className="relative cursor-pointer">
                      <input
                        type="radio"
                        value={roleId}
                        {...register("role")}
                        className="sr-only peer"
                      />
                      <div
                        className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition-all
                          peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400 peer-focus-visible:border-orange-400
                          ${
                            isSelected
                              ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 dark:border-orange-400"
                              : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-500/60 bg-gray-50 dark:bg-gray-900"
                          }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-white ${config.gradient}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {config.label}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
              {errors.role && (
                <p className="mt-2 text-sm text-red-500">{errors.role.message}</p>
              )}
            </fieldset>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={DEMO_CREDENTIALS.email}
                aria-invalid={!!errors.email}
                {...register("email")}
                className={fieldClass(!!errors.email)}
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-sm text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-orange-600 hover:text-pink-600 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                  className={`${fieldClass(!!errors.password)} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Form-level error */}
            {formError && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2.5">
                {formError}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none mt-2"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            By signing in you agree to our{" "}
            <a href="#terms" className="underline hover:text-gray-600 transition-colors">Terms of Service</a>
            {" "}and{" "}
            <a href="#privacy" className="underline hover:text-gray-600 transition-colors">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
