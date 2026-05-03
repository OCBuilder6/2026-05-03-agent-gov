import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">AgentGov</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/demo" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
              Live Demo
            </Link>
            <a href="#pricing" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
              Pricing
            </a>
            <button className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
              Sign in
            </button>
            <Link
              href="/demo"
              className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm px-3 py-1.5 rounded-full mb-8 font-medium">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            Now monitoring 12,847 agent actions across 340 companies
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 mb-6 leading-tight">
            Stop flying blind.{" "}
            <span className="text-indigo-600">See every agent action,</span>{" "}
            in real time.
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your AI agents are making decisions 24/7. AgentGov gives your team complete visibility —
            every query, every response, every policy check — before something goes wrong.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/demo"
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              See live demo →
            </Link>
            <a
              href="#pricing"
              className="w-full sm:w-auto border border-zinc-200 text-zinc-700 px-8 py-4 rounded-xl text-base font-semibold hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
            >
              View pricing
            </a>
          </div>

          {/* Mini dashboard preview */}
          <div className="relative bg-zinc-950 rounded-2xl p-4 shadow-2xl max-w-3xl mx-auto text-left overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-zinc-400 text-xs font-mono">AgentGov — Live Monitor</span>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-green-400 text-xs font-mono">LIVE</span>
              </div>
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-3 bg-zinc-900 rounded px-3 py-2">
                <span className="text-zinc-500">05:01:42</span>
                <span className="text-indigo-400 w-20">support-bot-3</span>
                <span className="text-zinc-400 w-16">QUERY</span>
                <span className="text-green-400 bg-green-950 px-2 py-0.5 rounded text-xs">OK</span>
                <span className="text-zinc-500 truncate">User requested refund status for order #8821</span>
              </div>
              <div className="flex items-center gap-3 bg-zinc-900 rounded px-3 py-2">
                <span className="text-zinc-500">05:01:39</span>
                <span className="text-indigo-400 w-20">sales-agent-1</span>
                <span className="text-zinc-400 w-16">POLICY</span>
                <span className="text-yellow-400 bg-yellow-950 px-2 py-0.5 rounded text-xs">WARN</span>
                <span className="text-zinc-500 truncate">Pricing disclosure rule triggered</span>
              </div>
              <div className="flex items-center gap-3 bg-zinc-900 rounded px-3 py-2">
                <span className="text-zinc-500">05:01:35</span>
                <span className="text-indigo-400 w-20">onboard-ai-2</span>
                <span className="text-zinc-400 w-16">ALERT</span>
                <span className="text-red-400 bg-red-950 px-2 py-0.5 rounded text-xs">VIOLATION</span>
                <span className="text-zinc-500 truncate">PII detected in response payload</span>
              </div>
              <div className="flex items-center gap-3 bg-zinc-900 rounded px-3 py-2">
                <span className="text-zinc-500">05:01:31</span>
                <span className="text-indigo-400 w-20">support-bot-3</span>
                <span className="text-zinc-400 w-16">RESPONSE</span>
                <span className="text-green-400 bg-green-950 px-2 py-0.5 rounded text-xs">OK</span>
                <span className="text-zinc-500 truncate">Escalated to human agent as expected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-zinc-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The AI agent blind spot</h2>
            <p className="text-lg text-zinc-500 max-w-xl mx-auto">
              You&apos;ve deployed the agents. But do you actually know what they&apos;re doing right now?
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🔍",
                title: "No visibility",
                desc: "Your agents process thousands of interactions daily. Without a control plane, you're trusting them blindly.",
              },
              {
                icon: "⚠️",
                title: "Policy drift",
                desc: "Agents trained on last quarter's guidelines are responding today. Policy updates don't propagate automatically.",
              },
              {
                icon: "💸",
                title: "Costly mistakes",
                desc: "One hallucinated response to a customer, one leaked PII, one bad recommendation — and you're facing legal and reputational damage.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to govern your fleet</h2>
            <p className="text-lg text-zinc-500 max-w-xl mx-auto">
              Built for engineering teams who take AI reliability seriously.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: (
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                ),
                title: "Agent Registry",
                desc: "Central catalog of every agent in your organization — model version, owner, purpose, deployment status, and capability scope. Never lose track of what's running.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Policy Engine",
                desc: "Define guardrails in plain language. AgentGov evaluates every agent response against your policies in real time — and flags violations before they reach users.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: "Behavior Monitor",
                desc: "Real-time stream of every agent action. Spot anomalies, track trends, and drill into individual interactions with full context. Set alerts for anything unusual.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                ),
                title: "Audit Trail",
                desc: "Immutable, searchable log of everything your agents have ever done. SOC2-ready. Export to your SIEM. Perfect for compliance, post-mortems, and legal discovery.",
              },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4 p-6 rounded-2xl border border-zinc-200 bg-white hover:border-indigo-200 hover:shadow-sm transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-zinc-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Up and running in minutes</h2>
            <p className="text-lg text-zinc-500 max-w-xl mx-auto">
              No code changes to your agents. Just connect, define, and monitor.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Connect your agents",
                desc: "Point your existing agents at the AgentGov SDK or webhook. Works with OpenAI, Anthropic, LangChain, custom deployments — anything.",
              },
              {
                step: "02",
                title: "Define your policies",
                desc: "Write policies in plain English: \"Never discuss competitor pricing,\" \"Always disclose AI identity,\" \"Escalate legal questions to humans.\"",
              },
              {
                step: "03",
                title: "Monitor and enforce",
                desc: "Get a real-time view of everything happening across your fleet. Violations trigger instant alerts. Audit trail captures every event, forever.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-6xl font-bold text-indigo-100 mb-2 font-mono">{item.step}</div>
                <h3 className="font-semibold text-lg mb-3 -mt-4">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo CTA */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-indigo-950 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-violet-950 opacity-50"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-indigo-800/50 text-indigo-300 text-sm px-3 py-1.5 rounded-full mb-6 border border-indigo-700/50">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Live demo — no signup required
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                See it in action right now
              </h2>
              <p className="text-indigo-300 text-lg mb-8 max-w-lg mx-auto">
                Watch simulated agents in real time — queries, responses, policy checks, and violations streaming live.
              </p>
              <Link
                href="/demo"
                className="inline-block bg-white text-indigo-900 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors text-base"
              >
                Open live dashboard →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-zinc-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, predictable pricing</h2>
            <p className="text-lg text-zinc-500 max-w-xl mx-auto">
              Scale as your agent fleet grows. Cancel anytime.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm">
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-1">Starter</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$299</span>
                  <span className="text-zinc-400">/month</span>
                </div>
                <p className="text-zinc-500 text-sm mt-2">Up to 5 agents</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "5 AI agents",
                  "100K events/month",
                  "7-day audit log",
                  "10 policy rules",
                  "Email alerts",
                  "Slack integration",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-600">
                    <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full border border-zinc-300 text-zinc-700 py-3 rounded-xl text-sm font-semibold hover:bg-zinc-50 transition-colors">
                Get started
              </button>
            </div>

            {/* Growth */}
            <div className="bg-indigo-600 rounded-2xl border border-indigo-500 p-8 shadow-xl shadow-indigo-200 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-zinc-900 text-white text-xs font-semibold px-3 py-1 rounded-full">Most popular</span>
              </div>
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-1 text-white">Growth</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$799</span>
                  <span className="text-indigo-300">/month</span>
                </div>
                <p className="text-indigo-300 text-sm mt-2">Up to 25 agents</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "25 AI agents",
                  "1M events/month",
                  "90-day audit log",
                  "Unlimited policies",
                  "Real-time alerts",
                  "PagerDuty / Webhooks",
                  "Analytics dashboard",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-indigo-100">
                    <svg className="w-4 h-4 text-indigo-200 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white text-indigo-700 py-3 rounded-xl text-sm font-semibold hover:bg-indigo-50 transition-colors">
                Get started
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm">
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-1">Enterprise</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <p className="text-zinc-500 text-sm mt-2">Unlimited agents</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited agents",
                  "Unlimited events",
                  "Indefinite audit log",
                  "SSO / SAML",
                  "On-premise option",
                  "SOC2 Type II",
                  "SLA guarantees",
                  "Dedicated CSM",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-600">
                    <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full border border-zinc-300 text-zinc-700 py-3 rounded-xl text-sm font-semibold hover:bg-zinc-50 transition-colors">
                Contact sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Your agents are running right now.
            <br />
            <span className="text-indigo-600">Do you know what they&apos;re doing?</span>
          </h2>
          <p className="text-lg text-zinc-500 mb-10 max-w-lg mx-auto">
            Get full visibility into your AI agent fleet in under 15 minutes. No code changes required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/demo"
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              See live demo →
            </Link>
            <a
              href="#pricing"
              className="w-full sm:w-auto border border-zinc-200 text-zinc-700 px-8 py-4 rounded-xl text-base font-semibold hover:bg-zinc-50 transition-colors"
            >
              View pricing
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">AgentGov</div>
                <div className="text-xs text-zinc-400">The control plane for your AI agent fleet</div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
              <div>
                <div className="font-semibold text-zinc-800 mb-3">Product</div>
                <ul className="space-y-2 text-zinc-500">
                  <li><Link href="/demo" className="hover:text-zinc-900 transition-colors">Live Demo</Link></li>
                  <li><a href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Changelog</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-zinc-800 mb-3">Company</div>
                <ul className="space-y-2 text-zinc-500">
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Careers</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-zinc-800 mb-3">Legal</div>
                <ul className="space-y-2 text-zinc-500">
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Terms</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Security</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-zinc-100 text-center text-zinc-400 text-sm">
            © 2026 AgentGov. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
