import React from "react";
import {
  MessageSquare,
  Palette,
  Code,
  Globe,
  Check,
  Zap,
  ShieldCheck,
} from "lucide-react";

const WhyUs = () => {
  const benefits = [
    {
      icon: MessageSquare,
      title: "Conversational Building",
      description: "No drag-and-drop editors to learn",
      features: [
        "Chat-based template creation",
        "Iterative refinements via conversation",
        "Chat history persists across sessions",
      ],
      accent: "primary",
    },
    {
      icon: Palette,
      title: "Brand Consistency",
      description: "Your identity applied to every email automatically",
      features: [
        "22 fonts including Google Fonts",
        "Custom color palette (primary, secondary, text)",
        "Brand assets inserted by AI automatically",
      ],
      accent: "amber",
    },
    {
      icon: Code,
      title: "Email-Safe HTML",
      description: "Guaranteed compatibility across email clients",
      features: [
        "Table-based layouts only (no div/section)",
        "Inline CSS for maximum compatibility",
        "Live preview with device switching",
      ],
      accent: "emerald",
    },
    {
      icon: Globe,
      title: "Multi-App Support",
      description: "Manage multiple brands from one account",
      features: [
        "Separate apps with own assets & settings",
        "Independent brand configurations",
        "Per-app templates and campaigns",
      ],
      accent: "rose",
    },
  ];

  const accentDots: Record<string, string> = {
    primary: "bg-primary-500",
    amber: "bg-amber-500",
    emerald: "bg-emerald-500",
    rose: "bg-rose-500",
  };

  const comparisonRows = [
    {
      label: "AI Template Generation",
      us: "Chat-Based",
      others: ["Prompts", "None"],
    },
    {
      label: "Brand Auto-Application",
      us: "Automatic",
      others: ["Manual", "Manual"],
    },
    {
      label: "Email-Safe HTML",
      us: "Guaranteed",
      others: ["Partial", "Partial"],
    },
    {
      label: "Google Fonts Support",
      us: "12 Fonts",
      others: ["Limited", "None"],
    },
  ];

  return (
    <section className="relative py-32 bg-[var(--surface-elevated)] overflow-hidden grain">
      <div className="absolute inset-0 dot-grid" />

      {/* Subtle gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-500/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-reveal">
          <span className="font-mono text-xs font-medium tracking-widest text-primary-500 uppercase mb-4 block">
            Why MailSquire
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.05] mb-6">
            Why teams choose{" "}
            <span className="italic text-gradient-violet">MailSquire</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            Built for teams who want professional email templates without the
            complexity of traditional email builders.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className={`animate-reveal delay-${index + 2} hover-lift bg-[var(--surface)] border border-[var(--border-subtle)] rounded-2xl p-6`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-2 h-2 rounded-full ${accentDots[benefit.accent]}`}
                  />
                  <IconComponent className="w-5 h-5 text-[var(--text-tertiary)]" />
                </div>

                <h3 className="font-display text-xl text-[var(--text-primary)] mb-1">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[var(--text-tertiary)] mb-5">
                  {benefit.description}
                </p>

                <ul className="space-y-2.5">
                  {benefit.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--text-secondary)] leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Key differentiators — asymmetric layout */}
        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-12 items-center">
          <div className="animate-reveal">
            <span className="font-mono text-xs font-medium tracking-widest text-amber-500 uppercase mb-4 block">
              Built for Email
            </span>
            <h3 className="font-display text-3xl md:text-4xl text-[var(--text-primary)] leading-tight mb-6">
              AI that understands{" "}
              <span className="italic text-gradient-warm">email</span>
            </h3>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-10">
              Unlike generic AI tools, MailSquire's AI is purpose-built for
              email marketing. It knows email client quirks, uses table-based
              layouts, and applies your brand settings automatically.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                    Multi-Provider AI
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Powered by Gemini, OpenAI, or Kimi K2. Choose the AI
                    provider that works best for you.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                    Outlook-Safe Output
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Every template uses table-based HTML with inline styles. No
                    div or semantic elements that break in Outlook.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison table */}
          <div className="animate-reveal delay-3 bg-[var(--surface)] border border-[var(--border-subtle)] rounded-2xl p-7">
            <h4 className="font-display text-xl text-[var(--text-primary)] mb-6">
              How MailSquire compares
            </h4>

            <div className="space-y-0">
              {comparisonRows.map((row, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between py-4 ${
                    index < comparisonRows.length - 1
                      ? "border-b border-[var(--border-subtle)]"
                      : ""
                  }`}
                >
                  <span className="text-sm text-[var(--text-secondary)] flex-shrink-0 mr-4">
                    {row.label}
                  </span>
                  <div className="flex gap-2">
                    <span className="font-mono text-[10px] tracking-wide bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full">
                      {row.us}
                    </span>
                    {row.others.map((other, i) => (
                      <span
                        key={i}
                        className="font-mono text-[10px] tracking-wide bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)] text-[var(--text-tertiary)] px-2.5 py-1 rounded-full"
                      >
                        {other}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
