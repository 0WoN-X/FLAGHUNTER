
export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#080D1A] text-white flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-[#101827] border border-white/10 rounded-2xl p-8">
        <a href="/" className="text-cyan-400 font-bold text-2xl">
          CyberArena
        </a>

        <h1 className="text-3xl font-bold mt-8">Create Account</h1>
        <p className="text-gray-400 mt-2">
          Join CyberArena and start your cybersecurity journey.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-sm mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Your full name"
              required
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Student Email</label>
            <input
              type="email"
              placeholder="student@example.com"
              required
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              required
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              required
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-lg transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-400 mt-7 text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-cyan-400 hover:underline">
            Sign In
          </a>
        </p>

        <a href="/" className="block text-center text-gray-500 text-sm mt-6 hover:text-cyan-400">
          ← Back to Home
        </a>
      </div>
    </main>
  );
}
