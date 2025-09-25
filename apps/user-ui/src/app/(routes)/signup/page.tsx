"use client";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { useForm } from "react-hook-form";
import { FaLock, FaEnvelope, FaUser } from "react-icons/fa";

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [canResend, setCanResend] = React.useState(true);
  const [timer, setTimer] = React.useState(0);
  const [otp, setOtp] = React.useState("");
  const [userData, setUserData] = React.useState<FormData | null>(null);
  const inputRefs = React.useRef<HTMLInputElement[]>([]);
  const [showOtp,setShowOtp]=React.useState(true);




  const handleOtpChange = (index: number, value: string) => {
    if (/^[0-9]$/.test(value) || value === "") {
      const newOtp = otp.split("");
      newOtp[index] = value;
      setOtp(newOtp.join(""));

      // Move to next input if value is entered
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  }


  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const resendOtp = () => {
    setShowOtp(false);
    setOtp("");
    setCanResend(true);
    setTimer(0);
  }


  const startResendTimer = () => {
    setTimer(30);
    setCanResend(false);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          setCanResend(true);
        }
        return prev - 1;
      });
    }, 1000);
  };

  const signupMutation = useMutation({

    mutationFn: async (data: FormData) => {
      const response = await axios.post('/api/signup', data);
      return response.data;
    },
    onSuccess(data) {
      setUserData(data);
      setShowOtp(true);
      setCanResend(false);
      setTimer(60);
      startResendTimer();
    }
  });


  const verifyOtpMutation = useMutation({

    mutationFn: async () => {
      if(!userData) throw new Error("User data not found");
      const response = await axios.post('/api/verify-otp', { ...userData, otp:otp.join('') });
      return response.data;
    },
    onSuccess(data) {
      // Handle successful OTP verification (e.g., redirect to dashboard)
      alert("OTP verified! Account created successfully.");
    }})

  const onSubmit = async (data: FormData) => {
    setError("");
    setLoading(true);

    signupMutation.mutate(data);
  };

  return (
    <div className="h-[75vh] overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-xl shadow-2xl p-8 mx-2">
        <h2 className="text-3xl font-bold text-center text-purple-600 mb-6 drop-shadow">
          Sign Up
        </h2>

        {!showOtp ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="name"
              >
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400">
                  <FaUser />
                </span>
                <input
                  id="name"
                  type="text"
                  className={`w-full pl-10 pr-4 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${
                    errors.name
                      ? "border-red-400 focus:border-red-500"
                      : "border-purple-200 focus:border-purple-400"
                  }`}
                  placeholder="Enter your full name"
                  {...register("name", { required: "Name is required" })}
                />
              </div>
              {errors.name && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="email"
              >
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400">
                  <FaEnvelope />
                </span>
                <input
                  id="email"
                  type="email"
                  className={`w-full pl-10 pr-4 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${
                    errors.email
                      ? "border-red-400 focus:border-red-500"
                      : "border-purple-200 focus:border-purple-400"
                  }`}
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /.+@.+\..+/,
                      message: "Invalid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400">
                  <FaLock />
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className={`w-full pl-10 pr-10 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${
                    errors.password
                      ? "border-red-400 focus:border-red-500"
                      : "border-purple-200 focus:border-purple-400"
                  }`}
                  placeholder="Create a password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-purple-600 text-sm focus:outline-none"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="confirmPassword"
              >
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400">
                  <FaLock />
                </span>
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  className={`w-full pl-10 pr-10 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${
                    errors.confirmPassword
                      ? "border-red-400 focus:border-red-500"
                      : "border-purple-200 focus:border-purple-400"
                  }`}
                  placeholder="Confirm password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  })}
                />
              </div>
              {errors.confirmPassword && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg hover:scale-[1.03] transition-transform duration-200"
              disabled={signupMutation.isPending}
            >
              {signupMutation.isPending ? "Signing up..." : "Sign Up"}
            </button>
          </form>
        ) : (

  <div className="space-y-6">
    <h3 className="text-xl font-bold text-purple-600 text-center mb-2">Enter OTP</h3>
    <p className="text-gray-600 text-center mb-4">We have sent a verification code to your email.</p>
    <form
      onSubmit={e => {
        e.preventDefault();
        // Add OTP submit logic here
      }}
      className="space-y-4"
    >
<div className="flex justify-center gap-2">
  {[0, 1, 2, 3, 4, 5].map((i) => (
    <input
      key={i}
      type="text"
      maxLength={1}
      ref={el => inputRefs.current[i] = el!}   // store each input in refs array
      className="w-10 h-12 text-center text-xl border rounded-md focus:outline-none focus:border-purple-400 bg-white shadow-sm"
      value={otp[i] || ""}
      onChange={e => handleOtpChange(i, e.target.value)}
      onKeyDown={e => handleOtpKeyDown(i, e)}
    />
  ))}
</div>

      <button
        type="submit"
        className="w-full py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg hover:scale-[1.03] transition-transform duration-200"
        disabled={verifyOtpMutation.isPending || otp.length < 6}
        onClick={() => verifyOtpMutation.mutate()}
     >
      {verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"}
      </button>
    </form>
    <div className="flex justify-between items-center mt-2">
      <button
        className="text-purple-500 font-semibold hover:underline text-sm"
        disabled={!canResend || timer > 0}
        onClick={() => {
          // Add resend OTP logic here
          setCanResend(false);
          setTimer(30); // Example: 30s cooldown
        }}
      >
        Resend OTP {timer > 0 ? `(${timer}s)` : ""}
      </button>

      <div>
        {verifyOtpMutation.isError && verifyOtpMutation.error instanceof AxiosError && (
          <span className="text-red-500 text-sm font-semibold">
            {verifyOtpMutation.error.response.data.message}
          </span>
        )}
      </div>
      <button
        className="text-gray-500 text-sm hover:underline"
        onClick={() => resendOtp()}
      >
        Back to Signup
      </button>
    </div>
  </div>
)}
        
      </div>
    </div>
  );
};

export default Signup;