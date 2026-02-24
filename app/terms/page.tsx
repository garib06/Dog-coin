export default function Terms() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 selection:bg-indigo-500/30">
      <div className="max-w-3xl mx-auto px-6 py-20 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-slate-800 to-transparent" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Terms of Service</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-12 flex items-center gap-2">
            <span className="w-8 h-px bg-slate-800" />
            Operational Framework v4.0.1
          </p>

          <div className="space-y-12">
            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-violet-500/40 font-black text-xl leading-none mt-1 group-hover:text-violet-400 transition-colors">01</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Contractual Acceptance</h2>
                  <p className="leading-relaxed text-slate-400">
                    By initializing the Dog Coin wallet interface, you enter into a binding agreement with the protocol. Accessing the dashboard or bridge functions constitutes full acceptance of these operational constraints.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-violet-500/40 font-black text-xl leading-none mt-1 group-hover:text-violet-400 transition-colors">02</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Account Integrity</h2>
                  <p className="leading-relaxed text-slate-400">
                    Credential security remains the sole responsibility of the user. The protocol is not liable for assets lost due to compromised authentication vectors or unauthorized cross-chain bridge activity.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-violet-500/40 font-black text-xl leading-none mt-1 group-hover:text-violet-400 transition-colors">03</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Operational Restrictions</h2>
                  <p className="leading-relaxed text-slate-400">Users strictly agree to:</p>
                  <ul className="mt-4 space-y-3">
                    {['Zero-tolerance for automated arbitrage exploits', 'Prohibition of cross-chain bridge manipulation', 'Strict adherence to localized asset regulations'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                        <div className="w-1 h-1 rounded-full bg-violet-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-violet-500/40 font-black text-xl leading-none mt-1 group-hover:text-violet-400 transition-colors">04</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Asset Valuation Notice</h2>
                  <p className="leading-relaxed text-slate-400 italic">
                    Dog Coins are generated for entertainment and protocol demonstration. They hold zero fiat value and cannot be redeemed for legal tender. All bridge operations are final.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-violet-500/40 font-black text-xl leading-none mt-1 group-hover:text-violet-400 transition-colors">05</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Liability Limitation</h2>
                  <p className="leading-relaxed text-slate-400">
                    The service operates on an "as-is" basis. We disclaim all liability for technical interruptions, data inconsistencies, or unintended ledger forks resulting from network volatility.
                  </p>
                </div>
              </div>
            </section>

            <div className="mt-20 pt-10 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">Protocol Hash: 4Wp9D...22S</p>
              <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">Revision Level: 4.0.1 (Feb 2026)</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
