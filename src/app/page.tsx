
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D1A] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">

        <h1 className="text-2xl font-bold text-cyan-400">
          CyberArena
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#" className="hover:text-cyan-400">Home</a>
          <a href="#competitions" className="hover:text-cyan-400">Competitions</a>
          <a href="#categories" className="hover:text-cyan-400">Categories</a>
        </div>

        <div className="flex gap-3">
          <a
            href="/login"
            className="px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400"
          >
            Login
          </a>

          <a
            href="/register"
            className="px-4 py-2 rounded-lg bg-cyan-500 text-black font-semibold"
          >
            Join Now
          </a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="px-8 py-28 text-center">

        <p className="text-cyan-400 font-semibold tracking-widest mb-5">
          THE CYBERSECURITY ARENA
        </p>

        <h2 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto leading-tight">
          Challenge Your Skills.
          <span className="text-cyan-400"> Secure The Future.</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mt-7 text-lg">
          Join cybersecurity competitions, solve technical challenges,
          and prove your skills in a competitive learning environment.
        </p>

        <div className="flex justify-center gap-4 mt-10">

          <a
            href="/register"
            className="bg-cyan-500 text-black font-bold px-7 py-3 rounded-lg hover:bg-cyan-400"
          >
            Get Started
          </a>

          <a
            href="#competitions"
            className="border border-white/20 px-7 py-3 rounded-lg hover:border-cyan-400"
          >
            Explore Challenges
          </a>

        </div>

      </section>

      {/* Categories */}
      <section id="categories" className="px-8 py-16 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-4">
          Explore Categories
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Choose your cybersecurity specialization.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            "Web Security",
            "Digital Forensics",
            "Cryptography",
            "Network Security",
            "Reverse Engineering",
          ].map((category) => (

            <div
              key={category}
              className="p-7 rounded-xl border border-white/10 bg-[#101827] hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-3">
                {category}
              </h3>

              <p className="text-gray-400">
                Test your knowledge and improve your cybersecurity skills.
              </p>
            </div>

          ))}

        </div>

      </section>

      {/* Competitions */}
      <section
        id="competitions"
        className="text-center py-20 border-t border-white/10"
      >

        <h2 className="text-3xl font-bold">
          Ready to Enter the Arena?
        </h2>

        <p className="text-gray-400 mt-4">
          Start learning, compete, and climb the leaderboard.
        </p>

        <a
          href="/register"
          className="inline-block mt-8 bg-cyan-500 text-black font-bold px-8 py-3 rounded-lg"
        >
          Create Your Account
        </a>

      </section>

      {/* Footer */}
      <footer className="text-center py-7 border-t border-white/10 text-gray-500">
        © 2026 CyberArena. All rights reserved.
      </footer>

    </main>
  );
}
