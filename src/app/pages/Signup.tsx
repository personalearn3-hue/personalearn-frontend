import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { signupSchema, SIGNUP_ROLE_IDS, type SignupValues } from "../lib/auth";
import { ROLE_CONFIGS } from "../context/RoleContext";
import { signupUser } from "../lib/api/resources/auth";
import { setToken } from "../lib/api/client";

const ROLE_DESCRIPTIONS: Record<(typeof SIGNUP_ROLE_IDS)[number], string> = {
  Student: "I want to learn from avatars",
  Teacher: "I deliver lessons to students",
  Parent: "I'm tracking my child's progress",
  Admin: "I run a school or institution",
  Creator: "I license my avatar to learners",
};

export function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
  });

  const selectedRole = watch("role");

  async function onSubmit(values: SignupValues) {
    setFormError("");
    try {
      const response = await signupUser(values);
      setToken(response.data.token);
      navigate("/verify-email", {
        state: { email: values.email, role: values.role },
      });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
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
            Start learning from<br />
            <span className="font-bold">people you trust.</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm mx-auto">
            Choose your teacher, pick your style, and learn the way that actually works for you.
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

          <h2 className="text-3xl mb-2 text-gray-900 dark:text-white">Create your account</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Already have an account?{" "}
            <Link to="/login" className="text-orange-600 hover:text-pink-600 transition-colors">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Role selector */}
            <fieldset>
              <legend className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                I am a…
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
                    <label
                      key={roleId}
                      className="relative cursor-pointer"
                    >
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
              {errors.role ? (
                <p className="mt-2 text-sm text-red-500">{errors.role.message}</p>
              ) : selectedRole ? (
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  {ROLE_DESCRIPTIONS[selectedRole]}
                </p>
              ) : null}
            </fieldset>

            {/* First name */}
            <div>
              <label htmlFor="firstName" className="block text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                First name
              </label>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="Enter your first name"
                aria-invalid={!!errors.firstName}
                {...register("firstName")}
                className={fieldClass(!!errors.firstName)}
              />
              {errors.firstName && (
                <p className="mt-1.5 text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>

            {/* Last name */}
            <div>
              <label htmlFor="lastName" className="block text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                Last name
              </label>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Enter your last name"
                aria-invalid={!!errors.lastName}
                {...register("lastName")}
                className={fieldClass(!!errors.lastName)}
              />
              {errors.lastName && (
                <p className="mt-1.5 text-sm text-red-500">{errors.lastName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-700 dark:text-gray-300 mb-1.5">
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

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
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
              {errors.password ? (
                <p className="mt-1.5 text-sm text-red-500">{errors.password.message}</p>
              ) : (
                <p className="mt-1.5 text-xs text-gray-400">
                  At least 8 characters, including a number.
                </p>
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
              {isSubmitting ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            By signing up you agree to our{" "}
            <a href="#terms" className="underline hover:text-gray-600 transition-colors">Terms of Service</a>
            {" "}and{" "}
            <a href="#privacy" className="underline hover:text-gray-600 transition-colors">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
