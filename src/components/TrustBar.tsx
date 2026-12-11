import { BadgeCheck, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'
import { CREDENTIALS, METRICS } from '../config/businessConfig'

/**
 * Trust & credentials strip (spec §3).
 * Credentials without `verified: true` render a subtle "evidence pending"
 * marker; metrics with a null value render a client-to-confirm placeholder.
 * Nothing here is invented — flip flags in businessConfig.ts as the
 * client supplies certificates and figures.
 */
export default function TrustBar() {
  return (
    <section aria-label="Trust and credentials" className="border-y border-charcoal/10 bg-white/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        {/* Credential grid */}
        <Reveal>
          <ul className="grid grid-cols-1 gap-px overflow-hidden border border-charcoal/12 bg-charcoal/12 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((c) => (
              <li key={c.label} className="flex items-start gap-3 bg-cream p-5">
                {c.verified ? (
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-charcoal/35" aria-hidden="true" />
                )}
                <div>
                  <p className="text-sm font-semibold text-charcoal">
                    {c.label}
                    {!c.verified && (
                      <span className="ml-2 align-middle text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-gold-deep/80">
                        evidence pending
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal/60">{c.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Metric cards */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {METRICS.map((m) => (
              <div key={m.label} className="rule-card text-center">
                <p className="font-display text-4xl font-semibold text-charcoal">
                  {m.value !== null ? (
                    <>
                      {m.value}
                      {m.suffix && <span className="text-lg text-gold-deep">{m.suffix}</span>}
                    </>
                  ) : (
                    <span className="text-charcoal/30" title="Client to confirm">
                      —
                    </span>
                  )}
                </p>
                <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                  {m.label}
                </p>
                {m.value === null && (
                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.12em] text-gold-deep/70">
                    figure to be confirmed
                  </p>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}