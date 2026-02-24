export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 selection:bg-indigo-500/30">
      <div className="max-w-3xl mx-auto px-6 py-20 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-slate-800 to-transparent" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Security & Privacy</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-12 flex items-center gap-2">
            <span className="w-8 h-px bg-slate-800" />
            V4.0 Compliance Protocols
          </p>

          <div className="space-y-12">
            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-indigo-500/40 font-black text-xl leading-none mt-1 group-hover:text-indigo-400 transition-colors">01</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Telemetry & Data Acquisition</h2>
                  <p className="leading-relaxed text-slate-400">
                    We exclusively collect high-fidelity telemetry required for secure wallet operation, including encrypted email identifiers, user credentials, and distributed ledger addresses.
                    Your cryptographic keys are never stored on our infrastructure.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-indigo-500/40 font-black text-xl leading-none mt-1 group-hover:text-indigo-400 transition-colors">02</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Operational Utilization</h2>
                  <p className="leading-relaxed text-slate-400">
                    Information acquisition is strictly limited to transaction verification, bridge protocol security, and platform performance optimization. We maintain a zero-sharing policy with third-party analytical entities.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-indigo-500/40 font-black text-xl leading-none mt-1 group-hover:text-indigo-400 transition-colors">03</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Encryption Standards</h2>
                  <p className="leading-relaxed text-slate-400">
                    Data integrity is preserved using industry-leading AES-256 encryption at rest and TLS 1.3 in transit. Our architecture follows a least-privilege security model to mitigate unauthorized access vectors.
                  </p>
                </div>
              </div>
            </section>

            <section className="group">
              <div className="flex items-start gap-4">
                <span className="text-indigo-500/40 font-black text-xl leading-none mt-1 group-hover:text-indigo-400 transition-colors">04</span>
                <div>
                  <h2 className="text-xl font-black text-white mb-3 uppercase tracking-tight">Access Control & Deletion</h2>
                  <p className="leading-relaxed text-slate-400">
                    Users retain full sovereign control over their records. Requests for data exports or permanent account purging are processed instantly through the core administration interface.
                  </p>
                </div>
              </div>
            </section>

            <div className="mt-20 pt-10 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">Revision Hash: 8Xf2A...90Q</p>
              <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">Last Sync: February 2026</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
