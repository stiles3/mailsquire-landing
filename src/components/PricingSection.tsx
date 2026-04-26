import React from "react";
import { Button } from "@/components/ui/button";
import {
  Check,
  X,
  Sparkles,
  Mail,
  Palette,
  Image,
  MessageSquare,
  Layers,
  Type,
  Monitor,
  ShieldCheck,
} from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Get started with AI email building at no cost",
      features: [
        { text: "AI chat template builder", icon: MessageSquare },
        { text: "Brand settings (colors & fonts)", icon: Palette },
        { text: "3 asset uploads", icon: Image },
        { text: "5 templates", icon: Sparkles },
        { text: "Email-safe HTML output", icon: Check },
        { text: "Desktop / Mobile preview", icon: Monitor },
      ],
      cta: "Get Started Free",
      popular: false,
      badge: null,
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo",
      description: "For teams and growing businesses",
      features: [
        { text: "Everything in Free", icon: Check },
        { text: "Unlimited templates", icon: Sparkles },
        { text: "Unlimited asset uploads", icon: Image },
        { text: "Google Fonts (12 families)", icon: Type },
        { text: "Multi-app support", icon: Layers },
        { text: "Campaign sending (SMTP/API)", icon: Mail },
        { text: "Chat history persistence", icon: MessageSquare },
        { text: "Code editor (Monaco)", icon: Check },
      ],
      cta: "Start Free Trial",
      popular: true,
      badge: "Most Popular",
    },
    {
      name: "Business",
      price: "$49",
      period: "/mo",
      description: "For agencies and high-volume senders",
      features: [
        { text: "Everything in Pro", icon: Check },
        { text: "Unlimited apps", icon: Layers },
        { text: "Priority AI generation", icon: Sparkles },
        { text: "Audience management", icon: Check },
        { text: "Template variables", icon: Check },
        { text: "Priority support", icon: ShieldCheck },
        { text: "Custom AI provider keys", icon: Check },
        { text: "Team members (coming soon)", icon: Check },
      ],
      cta: "Start Free Trial",
      popular: false,
      badge: "Best Value",
    },
  ];

  const comparisonFeatures = [
    { name: "AI chat template builder", free: true, pro: true, business: true },
    {
      name: "Brand settings (colors, fonts)",
      free: true,
      pro: true,
      business: true,
    },
    { name: "Email-safe HTML output", free: true, pro: true, business: true },
    { name: "Device preview", free: true, pro: true, business: true },
    {
      name: "Google Fonts (12 families)",
      free: false,
      pro: true,
      business: true,
    },
    {
      name: "Multi-app support",
      free: false,
      pro: "Up to 3",
      business: "Unlimited",
    },
    {
      name: "Asset uploads",
      free: "3",
      pro: "Unlimited",
      business: "Unlimited",
    },
    { name: "Templates", free: "5", pro: "Unlimited", business: "Unlimited" },
    { name: "Campaign sending", free: false, pro: true, business: true },
    {
      name: "Chat history persistence",
      free: false,
      pro: true,
      business: true,
    },
    { name: "Code editor (Monaco)", free: false, pro: true, business: true },
    { name: "Template variables", free: false, pro: false, business: true },
    { name: "Priority AI generation", free: false, pro: false, business: true },
    { name: "Priority support", free: false, pro: false, business: true },
  ];

  const renderCell = (value: boolean | string) => {
    if (value === true)
      return <Check className="w-4 h-4 text-emerald-500 mx-auto" />;
    if (value === false)
      return (
        <X className="w-4 h-4 text-[color-mix(in_srgb,var(--text-tertiary)_40%,transparent)] mx-auto" />
      );
    return (
      <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
        {value}
      </span>
    );
  };

  return (
    <section className="relative py-32 bg-[var(--surface-elevated)] overflow-hidden grain">
      <div className="absolute inset-0 dot-grid" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-reveal">
          <span className="font-mono text-xs font-medium tracking-widest text-primary-500 uppercase mb-4 block">
            Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.05] mb-6">
            Start free.{" "}
            <span className="italic text-gradient-violet">
              Upgrade when ready.
            </span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            Every plan includes the AI chat builder and email-safe HTML output.
            Pick the plan that fits your sending volume.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`animate-reveal delay-${index + 2} relative hover-lift rounded-2xl p-7 ${
                plan.popular
                  ? "bg-[var(--text-primary)] text-[var(--surface)]"
                  : "bg-[var(--surface)] border border-[var(--border-subtle)]"
              }`}
            >
              {plan.badge && (
                <div
                  className={`absolute -top-3 left-6 font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full ${
                    plan.popular
                      ? "bg-primary-500 text-white"
                      : "bg-amber-500 text-white"
                  }`}
                >
                  {plan.badge}
                </div>
              )}

              <div className="mb-6 pt-2">
                <h3
                  className={`font-display text-2xl mb-4 ${
                    plan.popular
                      ? "text-[var(--surface)]"
                      : "text-[var(--text-primary)]"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span
                    className={`font-mono text-4xl font-bold ${
                      plan.popular
                        ? "text-[var(--surface)]"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`font-mono text-sm ${
                        plan.popular
                          ? "text-[color-mix(in_srgb,var(--surface)_60%,transparent)]"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm ${
                    plan.popular
                      ? "text-[color-mix(in_srgb,var(--surface)_70%,transparent)]"
                      : "text-[var(--text-tertiary)]"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fi) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <li key={fi} className="flex items-start gap-3">
                      <FeatureIcon
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.popular ? "text-primary-300" : "text-primary-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.popular
                            ? "text-[color-mix(in_srgb,var(--surface)_80%,transparent)]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Button
                className={`w-full py-5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary-500 hover:bg-primary-600 text-white shadow-lg"
                    : "bg-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_90%,transparent)] text-[var(--surface)]"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="max-w-5xl mx-auto mb-20 animate-reveal delay-5">
          <div className="bg-[var(--surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)]">
              <h3 className="font-display text-xl text-[var(--text-primary)]">
                Full feature comparison
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="text-left p-5 text-sm text-[var(--text-tertiary)] font-medium">
                      Feature
                    </th>
                    <th className="p-5 text-center font-mono text-xs font-medium text-[var(--text-tertiary)] tracking-wide">
                      FREE
                    </th>
                    <th className="p-5 text-center font-mono text-xs font-medium text-primary-500 tracking-wide">
                      PRO
                    </th>
                    <th className="p-5 text-center font-mono text-xs font-medium text-amber-500 tracking-wide">
                      BUSINESS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr
                      key={index}
                      className={`border-b border-[var(--border-subtle)] ${
                        index % 2 === 0
                          ? "bg-[color-mix(in_srgb,var(--surface-elevated)_50%,transparent)]"
                          : ""
                      }`}
                    >
                      <td className="p-5 text-sm text-[var(--text-secondary)]">
                        {feature.name}
                      </td>
                      <td className="p-5 text-center">
                        {renderCell(feature.free)}
                      </td>
                      <td className="p-5 text-center">
                        {renderCell(feature.pro)}
                      </td>
                      <td className="p-5 text-center">
                        {renderCell(feature.business)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center gap-8 animate-reveal delay-6">
          {[
            {
              icon: Check,
              title: "No credit card required",
              sub: "Free plan forever",
            },
            {
              icon: Sparkles,
              title: "AI included on all plans",
              sub: "Gemini, OpenAI, Kimi K2",
            },
            {
              icon: ShieldCheck,
              title: "Cancel anytime",
              sub: "No lock-in contracts",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <item.icon className="w-4 h-4 text-primary-500" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)] text-sm">
                  {item.title}
                </div>
                <div className="font-mono text-[10px] text-[var(--text-tertiary)] tracking-wide">
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
