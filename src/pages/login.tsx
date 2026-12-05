
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Login authentication is not connected yet.");
  }

  return (
    <main className="micho-container min-h-[75vh] flex items-center justify-center py-16">
      <section className="bg-white border border-[#E6E3DC] rounded-xl w-full max-w-md p-7 md:p-10">
        <div className="text-center mb-9">
          <Link href="/" className="text-3xl font-bold tracking-[0.18em] text-[#303D33]">
            MICHO<span className="text-[#B18B70]">.</span>
          </Link>

          <h1 className="text-2xl font-semibold text-[#303D33] mt-7">
            Welcome back
          </h1>

          <p className="text-sm text-[#77786F] mt-2">
            Sign in to your MICHO account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Email address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-[#E6E3DC] rounded-md px-4 py-3"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">
                Password
              </label>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter your password"
                className="w-full border border-[#E6E3DC] rounded-md px-4 py-3 pr-20"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#77786F]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="micho-button w-full">
            Sign In
          </button>
        </form>

        <p className="text-sm text-center text-[#77786F] mt-7">
          Don't have an account?{" "}
          <span className="text-[#303D33] font-semibold">
            Registration coming soon
          </span>
        </p>

        <Link
          href="/"
          className="block text-center text-sm text-[#77786F] mt-6 underline"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
