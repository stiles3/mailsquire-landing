import React from "react";
import { Star, MessageSquare, Palette, Code2, Layers } from "lucide-react";

const TestimonialSection = () => {
  const testimonials = [
    {
      name: "Sarah K.",
      role: "Email Marketing Manager",
      quote:
        "I just tell the AI what I need and it builds the full template with our brand colors and fonts already applied. What used to take hours now takes minutes.",
      highlight: "AI Chat Builder",
      highlightIcon: MessageSquare,
      rating: 5,
      initial: "S",
    },
    {
      name: "David R.",
      role: "Startup Founder",
      quote:
        "The email-safe HTML output is the real game changer. Every template renders perfectly in Outlook, Gmail, Apple Mail — I don't have to test and fix anymore.",
      highlight: "Email-Safe HTML",
      highlightIcon: Code2,
      rating: 5,
      initial: "D",
    },
    {
      name: "Maria L.",
      role: "Freelance Designer",
      quote:
        "I manage emails for 4 different clients. Each app has its own brand settings and assets, so switching between them is seamless. The Google Fonts support is a nice touch.",
      highlight: "Multi-App + Brand Settings",
      highlightIcon: Palette,
      rating: 5,
      initial: "M",
    },
  ];

  const stats = [
    {
      value: "3",
      label: "AI Providers",
      sub: "Gemini, OpenAI, Kimi K2",
    },
    {
      value: "22",
      label: "Font Options",
      sub: "12 Google + 10 web-safe",
    },
    {
      value: "7",
      label: "Asset Types",
      sub: "Logo, banner, social & more",
    },
    {
      value: "100%",
      label: "Table-Based HTML",
      sub: "Outlook-safe guaranteed",
    },
  ];

  return (
    <section className="relative py-32 bg-[var(--surface)] overflow-hidden grain">
      <div className="absolute inset-0 dot-grid" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-reveal">
          <span className="font-mono text-xs font-medium tracking-widest text-primary-500 uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.05] mb-6">
            Built for people who{" "}
            <span className="italic text-gradient-violet">send emails</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            From solo founders to marketing teams — here's what users say about
            building emails with MailSquire.
          </p>
        </div>

        {/* Stats — monospace numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`animate-reveal delay-${index + 1} hover-lift bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-xl p-6 text-center`}
            >
              <div className="font-mono text-3xl font-bold text-[var(--text-primary)] mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-[var(--text-primary)] mb-1">
                {stat.label}
              </div>
              <div className="font-mono text-[10px] text-[var(--text-tertiary)] tracking-wide">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((testimonial, index) => {
            const HighlightIcon = testimonial.highlightIcon;
            return (
              <div
                key={index}
                className={`animate-reveal delay-${index + 3} hover-lift bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-2xl p-7`}
              >
                {/* Feature tag */}
                <div className="flex items-center gap-2 mb-5">
                  <HighlightIcon className="w-3.5 h-3.5 text-primary-500" />
                  <span className="font-mono text-[10px] font-medium tracking-wide text-primary-500 uppercase">
                    {testimonial.highlight}
                  </span>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < testimonial.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[var(--text-secondary)] leading-relaxed mb-7 text-[15px]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-[var(--border-subtle)]">
                  <div className="w-9 h-9 rounded-lg bg-[var(--text-primary)] flex items-center justify-center">
                    <span className="text-[var(--surface)] font-semibold text-sm">
                      {testimonial.initial}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)] text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-[var(--text-tertiary)]">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Platform highlights */}
        <div className="flex flex-wrap justify-center gap-4">
          {[
            {
              icon: Layers,
              title: "Multi-Provider AI",
              sub: "Gemini, OpenAI, Kimi K2",
            },
            {
              icon: Code2,
              title: "Email-Safe Output",
              sub: "Table-based HTML, inline CSS",
            },
            {
              icon: Palette,
              title: "Brand Automation",
              sub: "Colors, fonts & assets applied",
            },
          ].map((badge, index) => (
            <div
              key={index}
              className="hover-lift bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-xl px-5 py-4 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <badge.icon className="w-4 h-4 text-primary-500" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)] text-sm">
                  {badge.title}
                </div>
                <div className="font-mono text-[10px] text-[var(--text-tertiary)] tracking-wide">
                  {badge.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
