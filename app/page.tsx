"use client"

export default function TeamDocs() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-black font-bold text-sm">T</span>
            </div>
            <span className="font-semibold">Trustify</span>
            <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-neutral-400">Team Docs</span>
          </div>
          <a
            href="http://localhost:3000/demo"
            target="_blank"
            className="text-sm px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-neutral-200 transition-colors"
          >
            Open Demo →
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* Hero Section */}
        <section className="mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-8">
            It's not another Fiverr or Social media for developers.
            <br />
            <span className="text-neutral-500">It's payment infrastructure. which can intergrate with any platforms or apps</span>
          </h1>

          <p className="text-xl text-neutral-400 leading-relaxed mb-8 max-w-3xl">
            Trustify is a <span className="text-white">blockchain-based escrow payment system</span> that can be integrated into any platform — freelancing, e-commerce, marketplaces, or any service that needs secure payments between two parties.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-2xl mb-2">🔗</div>
              <h3 className="font-semibold mb-1">Integration Ready</h3>
              <p className="text-sm text-neutral-500">Can plug into any platform that needs secure payments</p>
            </div>
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-2xl mb-2">⛓️</div>
              <h3 className="font-semibold mb-1">Blockchain Powered</h3>
              <p className="text-sm text-neutral-500">Smart contracts handle the money, not humans</p>
            </div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="mb-16">
          <div className="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
            <h2 className="text-lg font-semibold text-yellow-400 mb-3">⚠️ Important: Demo Only</h2>
            <ul className="space-y-2 text-neutral-300">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>The current UI is <span className="text-white font-medium">only for demonstration purposes</span>. The final product UI will be completely different.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>This demo uses <span className="text-white font-medium">Solana Devnet</span> (test network) — no real money involved.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>Full version will require <span className="text-white font-medium">blockchain verification + credit card integration</span> — coming in next phase.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Demo Walkthrough */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Demo Walkthrough</h2>
          <p className="text-neutral-500 mb-8">Follow these steps exactly when showing the demo.</p>

          {/* Step 0 */}
          <div className="mb-10 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">0</div>
              <h3 className="text-xl font-semibold">Go to Demo Page Only</h3>
            </div>
            <p className="text-neutral-300 mb-4">
              Click on <span className="px-2 py-1 rounded bg-white/10 text-white font-mono text-sm">Demo</span> button or go to <span className="px-2 py-1 rounded bg-white/10 text-white font-mono text-sm">localhost:3000/demo</span>
            </p>
            <div className="p-4 rounded-xl bg-black/30 border border-white/5">
              <p className="text-sm text-red-400">❌ Do NOT click "Launch App" or go to dashboards — those are for real wallet integration</p>
              <p className="text-sm text-green-400 mt-2">✓ Only use the Demo page for presentations</p>
            </div>
          </div>

          {/* Step 1 - Story */}
          <div className="mb-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center font-bold">1</div>
              <h3 className="text-xl font-semibold">The Story Begins</h3>
            </div>
            <p className="text-neutral-400 mb-4">
              When demo loads, you'll see an intro story. Click through all 4 slides:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-3 rounded-lg bg-black/20">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-sm font-bold">A</div>
                <div>
                  <p className="font-medium">Alice — The Client</p>
                  <p className="text-sm text-neutral-500">Has 12.5 SOL, wants to hire a developer</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg bg-black/20">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-sm font-bold">B</div>
                <div>
                  <p className="font-medium">Bob — The Freelancer</p>
                  <p className="text-sm text-neutral-500">Developer ready to take on work</p>
                </div>
              </div>
            </div>
            <p className="text-neutral-500 text-sm mt-4">
              The story explains WHY they need Trustify — they don't trust each other, and traditional escrow takes 20% fees.
            </p>
          </div>

          {/* Step 2 - Create Escrow */}
          <div className="mb-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">2</div>
              <h3 className="text-xl font-semibold">Alice Creates Escrow</h3>
            </div>
            <p className="text-neutral-400 mb-4">
              Click <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 font-medium">Create Escrow (2.5 SOL)</span>
            </p>
            <div className="p-4 rounded-xl bg-black/30 text-sm space-y-2">
              <p className="text-neutral-300">What happens:</p>
              <ul className="space-y-1 text-neutral-500">
                <li>• Terminal shows blockchain commands executing</li>
                <li>• 2.5 SOL moves from Alice → Escrow Vault</li>
                <li>• Money is now locked in smart contract</li>
                <li>• Alice's balance: 12.5 → 10.0 SOL</li>
              </ul>
            </div>
          </div>

          {/* Step 3 - Accept Job */}
          <div className="mb-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">3</div>
              <h3 className="text-xl font-semibold">Bob Accepts Job</h3>
            </div>
            <p className="text-neutral-400 mb-4">
              Click <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 font-medium">Accept Job</span>
            </p>
            <div className="p-4 rounded-xl bg-black/30 text-sm space-y-2">
              <p className="text-neutral-300">What happens:</p>
              <ul className="space-y-1 text-neutral-500">
                <li>• Bob is now assigned as freelancer on-chain</li>
                <li>• Escrow status changes to "In Progress"</li>
                <li>• Money stays locked — neither party can take it</li>
              </ul>
            </div>
          </div>

          {/* Step 4 - Submit Work */}
          <div className="mb-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">4</div>
              <h3 className="text-xl font-semibold">Bob Submits Work</h3>
            </div>
            <p className="text-neutral-400 mb-4">
              Click <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 font-medium">Submit Work</span>
            </p>
            <div className="p-4 rounded-xl bg-black/30 text-sm space-y-2">
              <p className="text-neutral-300">What happens:</p>
              <ul className="space-y-1 text-neutral-500">
                <li>• Modal shows deliverables (GitHub repos, live demo, docs)</li>
                <li>• Bob submits proof of work</li>
                <li>• Escrow status changes to "Submitted"</li>
                <li>• Now waiting for Alice to review</li>
              </ul>
            </div>
          </div>

          {/* Step 5 - Review & Release */}
          <div className="mb-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">5</div>
              <h3 className="text-xl font-semibold">Alice Reviews & Releases Payment</h3>
            </div>
            <p className="text-neutral-400 mb-4">
              Click <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 font-medium">Review Submitted Work</span> → then <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 font-medium">Approve & Release</span>
            </p>
            <div className="p-4 rounded-xl bg-black/30 text-sm space-y-2">
              <p className="text-neutral-300">What happens:</p>
              <ul className="space-y-1 text-neutral-500">
                <li>• Alice can view all deliverables submitted by Bob</li>
                <li>• Alice approves the work</li>
                <li>• 2.5 SOL instantly transfers from Escrow → Bob</li>
                <li>• Bob's balance: 0.75 → 3.25 SOL</li>
                <li>• Escrow closes — transaction complete!</li>
              </ul>
            </div>
          </div>

          {/* Final Result */}
          <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/20">
            <h3 className="text-xl font-semibold text-green-400 mb-4">🎉 Demo Complete</h3>
            <p className="text-neutral-300 mb-4">
              At the end, you'll see the success screen showing:
            </p>
            <ul className="space-y-2 text-neutral-400">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                2.5 SOL transferred instantly
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Zero platform fees
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                No middleman involved
              </li>
            </ul>
          </div>
        </section>

        {/* Key Points to Remember */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Key Points to Remember</h2>

          <div className="grid gap-4">
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold mb-2">💰 No Platform Fees</h3>
              <p className="text-sm text-neutral-500">Unlike Fiverr (20%) or Upwork (20%), Trustify charges $0. Only Solana network fee (~$0.00025).</p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold mb-2">⚡ Instant Settlement</h3>
              <p className="text-sm text-neutral-500">No 14-day holds. Funds transfer in under 1 second when approved.</p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold mb-2">🔒 Smart Contract Security</h3>
              <p className="text-sm text-neutral-500">Funds are held in a PDA (Program Derived Address) — not controlled by any human, only by code.</p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold mb-2">🌐 Devnet = Test Network</h3>
              <p className="text-sm text-neutral-500">All transactions use fake SOL on Solana's test network. No real money.</p>
            </div>
          </div>
        </section>

        {/* Technical Info */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Technical Details</h2>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-neutral-500">Blockchain</span>
              <span className="font-mono">Solana</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-neutral-500">Network</span>
              <span className="font-mono text-yellow-400">Devnet (Testnet)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-neutral-500">Smart Contract</span>
              <span className="font-mono text-sm">Anchor (Rust)</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-neutral-500">Program ID</span>
              <code className="text-xs bg-black/30 px-2 py-1 rounded font-mono">GwMcGox...z66R</code>
            </div>
          </div>
        </section>

        {/* What's Next */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">What's Coming Next</h2>

          <div className="p-6 rounded-2xl bg-purple-500/10 border border-purple-500/20">
            <h3 className="font-semibold text-purple-400 mb-4">Next Phase Requirements</h3>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span><span className="text-white font-medium">Mainnet deployment</span> — Real Solana network with actual SOL</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span><span className="text-white font-medium">KYC/Identity verification</span> — Blockchain wallet verification required</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span><span className="text-white font-medium">Fiat on-ramp</span> — Credit card to crypto integration</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span><span className="text-white font-medium">Production UI</span> — Complete redesign for real users</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/5 text-center text-neutral-600 text-sm">
          Internal documentation — Trustify Team
        </footer>

      </main>
    </div>
  )
}
