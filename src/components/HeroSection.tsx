import React from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  MessageSquare,
  Palette,
  Send,
  Sparkles,
} from "lucide-react";

const HeroSection = () => {
  const appUrl = import.meta.env.VITE_MQ_FRONTEND_URL || "http://localhost:5173";

  return (
    <div className="relative min-h-screen bg-[var(--surface)] overflow-hidden grain">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid" />

      {/* Gradient glow — top left violet, bottom right amber */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary-500/10 blur-[120px] animate-glow-pulse" />
      <div
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] animate-glow-pulse"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Thin top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="animate-reveal delay-1 mb-10">
            <div className="inline-flex items-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--surface-elevated)] rounded-full px-5 py-2.5 shadow-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
              <span className="font-mono text-xs font-medium tracking-wide text-[var(--text-secondary)] uppercase">
                AI-First Email Platform
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="animate-reveal delay-2">
            <span className="block font-display text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] text-[var(--text-primary)] mb-3">
              Just describe it.
            </span>
            <span className="block font-display italic text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] text-gradient-violet">
              AI builds your email.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="animate-reveal delay-3 mt-8 text-xl lg:text-2xl text-[var(--text-secondary)] max-w-2xl leading-relaxed font-light">
            Chat with AI to create email templates styled with your brand fonts,
            colors, and assets. Table-based HTML.{" "}
            <span className="text-[var(--text-primary)] font-medium">
              Outlook-safe. Every time.
            </span>
          </p>

          {/* CTAs */}
          <div className="animate-reveal delay-4 flex flex-col sm:flex-row gap-4 mt-12">
            <Button
              asChild
              size="lg"
              className="group bg-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--text-primary)_90%,transparent)] text-[var(--surface)] px-8 py-6 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <a href={appUrl}>
                Start Building Free
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[var(--border-medium)] text-[var(--text-primary)] hover:bg-[var(--accent-violet-soft)] px-8 py-6 text-base font-medium rounded-xl transition-all duration-300"
            >
              See How It Works
            </Button>
          </div>

          {/* Trust row */}
          <div className="animate-reveal delay-5 flex flex-wrap gap-6 mt-12 text-sm text-[var(--text-tertiary)]">
            {["Free to start", "No credit card", "Email-client-safe HTML"].map(
              (text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary-500/60" />
                  <span>{text}</span>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Feature cards — staggered grid */}
        <div className="mt-24 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: MessageSquare,
                title: "AI Chat Builder",
                desc: "Describe your email in plain English. Watch it build in real-time.",
                accent: "bg-primary-500",
                delay: "delay-5",
              },
              {
                icon: Palette,
                title: "Brand-Aware Design",
                desc: "Your fonts, colors, and assets applied to every template automatically.",
                accent: "bg-amber-500",
                delay: "delay-6",
              },
              {
                icon: Send,
                title: "Campaign Pipeline",
                desc: "From template to sent email — audience, config, and delivery in one flow.",
                accent: "bg-emerald-500",
                delay: "delay-7",
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`animate-reveal ${card.delay} group hover-lift bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-2xl p-7`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-9 h-9 rounded-lg ${card.accent} flex items-center justify-center`}
                  >
                    <card.icon className="w-[18px] h-[18px] text-white" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-display text-xl text-[var(--text-primary)] mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
