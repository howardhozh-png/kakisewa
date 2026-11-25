"use client";

import { usePathname } from "next/navigation";
import { ArrowRight, XCircle } from "lucide-react";

// Unlike TrialGate/BetaFrozenGate (which let the user peek at /home — softer
// states, they haven't actually lost paying status), a cancelled subscriber
// was a paying customer who stopped — this is the strictest state, so /home
// is blocked too. /subscription, /faq, /support, and /settings stay open so
// there's still a way to actually resubscribe or get help — without that,
// the only CTA (a link to /subscription) would be a dead end: status hasn't
// changed yet, so the gate would render again on top of the real plan picker.
const ALLOWED_PATHS = ["/subscription", "/faq", "/support"];

const PLANS = [
  { name: "Silver",   price: 29,  desc: "Start building your pipeline and renewal tracking." },
  { name: "Gold",     price: 49,  desc: "Scale your portfolio with full renewal history." },
  { name: "Platinum", price: 99,  desc: "Never miss a renewal. 400 active contracts.", featured: true },
  { name: "Elite",    price: 159, desc: "Your all-in-one hub. Up to 1,000 contracts + public profile." },
];

export function CancelledGate() {
  const pathname = usePathname();
  if (ALLOWED_PATHS.includes(pathname) || pathname.startsWith("/settings")) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.80)", zIndex: 9999, backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-md rounded-3xl px-8 py-10 text-center"
        style={{ background: "#fff", boxShadow: "0 32px 80px rgba(0,0,0,0.28)" }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: "rgba(220,38,38,0.10)" }}
        >
          <XCircle className="w-5 h-5" style={{ color: "#DC2626" }} />
        </div>

        <h2 className="serif mb-2" style={{ fontSize: "1.6rem", lineHeight: 1.15, letterSpacing: "-0.022em", color: "var(--kk-ink)" }}>
          Your subscription has been cancelled.
        </h2>
        <p className="mb-6" style={{ fontSize: "var(--kk-sm)", color: "var(--kk-ink-mute)", lineHeight: 1.65 }}>
          Your data is safe. Resubscribe anytime to restore full access and pick up exactly where you left off.
        </p>

        <div className="flex flex-col gap-2 mb-6">
          {PLANS.map((plan) => (
            <a
              key={plan.name}
              href="/subscription"
              className="block px-5 py-3.5 rounded-2xl text-left transition-opacity hover:opacity-80"
              style={{
                background: plan.featured ? "var(--kk-green-soft)" : "var(--kk-surface-2)",
                border: plan.featured ? "1.5px solid rgba(52,199,89,0.35)" : "1px solid var(--kk-line)",
              }}
            >
              <div className="flex items-center justify-between mb-0.5">
                <p className="font-semibold text-sm" style={{ color: "var(--kk-ink)" }}>{plan.name}</p>
                <p className="font-bold text-sm tabular-nums" style={{ color: plan.featured ? "#1F8B4C" : "var(--kk-ink)" }}>
                  RM {plan.price}/mo
                </p>
              </div>
              <p style={{ fontSize: "var(--kk-xs)", color: "var(--kk-ink-mute)" }}>{plan.desc}</p>
            </a>
          ))}
        </div>

        <a
          href="/subscription"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-opacity hover:opacity-85 w-full justify-center"
          style={{ background: "var(--kk-ink)", color: "#fff", fontSize: "var(--kk-body)" }}
        >
          Resubscribe <ArrowRight className="w-4 h-4" />
        </a>

        <p className="mt-4" style={{ fontSize: "var(--kk-xs)", color: "var(--kk-ink-faint)" }}>
          Your data is always safe and never deleted.
        </p>
      </div>
    </div>
  );
}
