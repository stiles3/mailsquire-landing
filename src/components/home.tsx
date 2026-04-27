import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import HeroSection from "@/components/HeroSection";
import FeatureShowcase from "@/components/FeatureShowcase";
import TestimonialSection from "@/components/TestimonialSection";
import PricingSection from "@/components/PricingSection";
import WhyUs from "@/components/WhyUs";
import {
  Mail,
  ArrowRight,
  MessageSquare,
  Eye,
  Send,
  Palette,
  Code2,
  Monitor,
  Tablet,
  Smartphone,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";

function Home() {
  const appUrl = import.meta.env.VITE_MQ_FRONTEND_URL || "http://localhost:5173";

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Hero Section */}
      <HeroSection />

      {/* Feature Showcase */}
      <FeatureShowcase />

      <WhyUs />

      {/* ── AI Showcase Section — How It Works ── */}
      <section className="relative py-32 bg-[var(--surface)] overflow-hidden grain">
        <div className="absolute inset-0 dot-grid" />

        {/* Gradient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-primary-500/5 blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center mb-16 animate-reveal">
            <span className="font-mono text-xs font-medium tracking-widest text-amber-500 uppercase mb-4 block">
              See It in Action
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.05] mb-6">
              Chat on the left.{" "}
              <span className="italic text-gradient-violet">
                Preview on the right.
              </span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
              Describe what you want in plain English. Watch the AI build your
              email template in real time — with your brand colors, fonts, and
              assets already applied.
            </p>
          </div>

          {/* Two-Panel Mockup */}
          <div className="max-w-5xl mx-auto animate-reveal delay-3">
            <div className="bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden shadow-xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
                </div>
                <div className="font-mono text-[10px] font-medium text-[var(--text-tertiary)] tracking-wide">
                  MAILSQUIRE — TEMPLATE BUILDER
                </div>
                <div className="flex items-center gap-3">
                  <Monitor className="w-3.5 h-3.5 text-primary-500" />
                  <Tablet className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                  <Smartphone className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 divide-x divide-[var(--border-subtle)]">
                {/* Left — Chat Panel */}
                <div className="p-6 space-y-4 min-h-[400px] flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-4 h-4 text-primary-500" />
                    <span className="font-mono text-xs font-medium text-[var(--text-tertiary)] tracking-wide">
                      AI CHAT
                    </span>
                  </div>

                  {/* Chat messages */}
                  <div className="flex-1 space-y-3 overflow-hidden">
                    <div className="flex justify-end">
                      <div className="bg-[var(--text-primary)] text-[var(--surface)] text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                        Create a product launch email for our new sneaker line.
                        Use the banner image and keep it clean with a big CTA.
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-[var(--surface)] text-[var(--text-primary)] text-sm rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] border border-[var(--border-subtle)]">
                        I've built a launch email with your brand colors
                        (#635bff primary), Inter font via Google Fonts, and your
                        banner image. The layout uses a hero banner, product
                        feature grid, and a bold "Shop Now" CTA. All table-based
                        HTML, Outlook-safe.
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-[var(--text-primary)] text-[var(--surface)] text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                        Make the CTA bigger and add the small logo in the
                        footer.
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-[var(--surface)] text-[var(--text-primary)] text-sm rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] border border-[var(--border-subtle)]">
                        Done — CTA button is now 48px tall with 20px font, and
                        I've added your logo_small in the footer. Preview
                        updated.
                      </div>
                    </div>
                  </div>

                  {/* Chat input */}
                  <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    <div className="flex-1 bg-[var(--surface)] rounded-xl px-4 py-3 text-sm text-[var(--text-tertiary)] border border-[var(--border-subtle)]">
                      Describe changes...
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                      <Send className="w-4 h-4 text-[var(--surface)]" />
                    </div>
                  </div>
                </div>

                {/* Right — Preview Panel */}
                <div className="p-6 bg-[var(--surface)] min-h-[400px] flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-primary-500" />
                      <span className="font-mono text-xs font-medium text-[var(--text-tertiary)] tracking-wide">
                        LIVE PREVIEW
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Code2 className="w-3.5 h-3.5 text-[var(--text-tertiary)] hover:text-primary-500 cursor-pointer transition-colors" />
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)]">
                        CODE
                      </span>
                    </div>
                  </div>

                  {/* Email preview mockup */}
                  <div className="flex-1 bg-[var(--surface-elevated)] rounded-xl border border-[var(--border-subtle)] p-5 space-y-4 overflow-hidden">
                    {/* Banner */}
                    <div className="h-24 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-display text-xl">
                        New Arrivals 2025
                      </span>
                    </div>

                    {/* Body lines */}
                    <div className="space-y-2 py-2">
                      <div className="h-2.5 bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] rounded w-full" />
                      <div className="h-2.5 bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] rounded w-4/5" />
                      <div className="h-2.5 bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] rounded w-3/5" />
                    </div>

                    {/* Product grid */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-14 bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)] rounded" />
                      <div className="h-14 bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)] rounded" />
                      <div className="h-14 bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)] rounded" />
                    </div>

                    {/* CTA */}
                    <div className="h-12 bg-primary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        Shop Now
                      </span>
                    </div>

                    {/* Footer with logo */}
                    <div className="flex items-center justify-center pt-3 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-primary-500" />
                        <span className="font-mono text-[10px] text-[var(--text-tertiary)]">
                          YourBrand
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {[
                { icon: Palette, label: "Auto-applies your brand" },
                { icon: Code2, label: "Table-based HTML, Outlook-safe" },
                { icon: Eye, label: "Desktop / Tablet / Mobile preview" },
                {
                  icon: MessageSquare,
                  label: "Chat history saved per template",
                },
              ].map((pill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-full px-4 py-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <pill.icon className="w-3.5 h-3.5 text-primary-500" />
                  <span>{pill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection />

      {/* Pricing */}
      <PricingSection />

      {/* ── Final CTA ── */}
      <section className="relative py-28 bg-[var(--text-primary)] overflow-hidden grain text-white">
        {/* Accent glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-primary-500/15 blur-[120px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

        <div className="container mx-auto px-4 text-center relative z-10 animate-reveal">
          <h2 className="font-display text-4xl lg:text-6xl text-[var(--surface)] mb-6 leading-tight">
            Stop dragging.{" "}
            <span className="italic text-gradient-violet">
              Start describing.
            </span>
          </h2>

          <p className="text-lg text-[color-mix(in_srgb,var(--surface)_60%,transparent)] mb-10 max-w-2xl mx-auto">
            Tell MailSquire what you need in plain English. Get a brand-perfect,
            Outlook-safe email template in seconds — no design skills required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button
              asChild
              size="lg"
              className="group bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--surface)_90%,transparent)] px-8 py-6 text-base font-semibold rounded-xl shadow-lg"
            >
              <a href={appUrl}>
                Start Building Free
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[color-mix(in_srgb,var(--surface)_20%,transparent)] text-[color-mix(in_srgb,var(--surface)_80%,transparent)] hover:bg-[color-mix(in_srgb,var(--surface)_10%,transparent)] px-8 py-6 text-base font-medium rounded-xl"
            >
              See How It Works
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-[color-mix(in_srgb,var(--surface)_40%,transparent)]">
            {[
              "Free to start",
              "No credit card required",
              "AI-powered from day one",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-primary-500/60" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[var(--text-primary)] text-white border-t border-[color-mix(in_srgb,var(--surface)_6%,transparent)] py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-10 mb-14">
            <div className="space-y-4">
              <h3 className="font-display text-2xl text-[var(--surface)]">
                MailSquire
              </h3>
              <p className="text-sm  leading-relaxed ">
                AI-powered email platform. Chat with AI to build brand-perfect,
                Outlook-safe email templates — no drag-and-drop required.
              </p>
              <div className="flex space-x-3 pt-2">
                <Twitter className="w-4 h-4 text-[color-mix(in_srgb,var(--surface)_30%,transparent)] hover:text-[var(--surface)] cursor-pointer transition-colors" />
                <Linkedin className="w-4 h-4 text-[color-mix(in_srgb,var(--surface)_30%,transparent)] hover:text-[var(--surface)] cursor-pointer transition-colors" />
                <Github className="w-4 h-4 text-[color-mix(in_srgb,var(--surface)_30%,transparent)] hover:text-[var(--surface)] cursor-pointer transition-colors" />
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-medium tracking-widest text-[color-mix(in_srgb,var(--surface)_50%,transparent)] uppercase mb-5">
                Product
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  "AI Template Builder",
                  "Brand Settings",
                  "Asset Management",
                  "Campaign Sending",
                  "Google Fonts",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[color-mix(in_srgb,var(--surface)_40%,transparent)] hover:text-[var(--surface)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-medium tracking-widest text-[color-mix(in_srgb,var(--surface)_50%,transparent)] uppercase mb-5">
                Resources
              </h4>
              <ul className="space-y-3 text-sm">
                {["Getting Started", "Pricing", "Contact"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[color-mix(in_srgb,var(--surface)_40%,transparent)] hover:text-[var(--surface)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-medium tracking-widest text-[color-mix(in_srgb,var(--surface)_50%,transparent)] uppercase mb-5">
                Stay Updated
              </h4>
              <p className="text-sm text-[color-mix(in_srgb,var(--surface)_40%,transparent)] mb-4">
                Get product updates and email marketing tips.
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-[color-mix(in_srgb,var(--surface)_5%,transparent)] border-[color-mix(in_srgb,var(--surface)_10%,transparent)] text-[var(--surface)] rounded-xl text-sm placeholder:text-[color-mix(in_srgb,var(--surface)_20%,transparent)]"
                />
                <Button className="bg-primary-500 hover:bg-primary-600 rounded-xl px-4 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-[color-mix(in_srgb,var(--surface)_6%,transparent)] pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-[color-mix(in_srgb,var(--surface)_30%,transparent)] mb-4 md:mb-0">
              &copy; 2025 MailSquire. All rights reserved.
            </p>
            <div className="flex space-x-6 text-[color-mix(in_srgb,var(--surface)_30%,transparent)]">
              <a
                href="#"
                className="hover:text-[var(--surface)] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-[var(--surface)] transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
