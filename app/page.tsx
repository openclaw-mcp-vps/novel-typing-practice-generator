export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Education Platforms &amp; Typing Tutors
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Generate Typing Practice<br />
          <span className="text-[#58a6ff]">from Any Text Content</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
          Turn books, articles, and code into structured typing exercises with difficulty progression and real-time WPM tracking. One API call — infinite practice sessions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-white">10x</div>
            <div className="text-xs text-[#8b949e] mt-1">Faster Setup</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">WPM</div>
            <div className="text-xs text-[#8b949e] mt-1">Live Tracking</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Any</div>
            <div className="text-xs text-[#8b949e] mt-1">Text Source</div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-[#58a6ff] text-2xl mb-2">&#9998;</div>
            <h3 className="font-semibold text-white mb-1">Smart Chunking</h3>
            <p className="text-sm text-[#8b949e]">Automatically splits text into bite-sized exercises matched to skill level.</p>
          </div>
          <div>
            <div className="text-[#58a6ff] text-2xl mb-2">&#128200;</div>
            <h3 className="font-semibold text-white mb-1">Progress Tracking</h3>
            <p className="text-sm text-[#8b949e]">Session-based WPM and accuracy history stored per user.</p>
          </div>
          <div>
            <div className="text-[#58a6ff] text-2xl mb-2">&#128279;</div>
            <h3 className="font-semibold text-white mb-1">Simple REST API</h3>
            <p className="text-sm text-[#8b949e]">POST any text, get back structured exercises. Integrate in minutes.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited text processing',
              'WPM &amp; accuracy tracking',
              'Difficulty auto-progression',
              'REST API access',
              'Session history (90 days)',
              'Email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">&#10003;</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What kind of text can I use?</h3>
            <p className="text-sm text-[#8b949e]">Any plain text — novels, blog posts, documentation, source code. The API handles chunking and difficulty scoring automatically.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does WPM tracking work?</h3>
            <p className="text-sm text-[#8b949e]">Each session records keystrokes, timing, and accuracy. Results are stored per user and exposed via the API so you can build dashboards or leaderboards.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your Lemon Squeezy dashboard at any time. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} TypingForge. All rights reserved.
      </footer>
    </main>
  )
}
