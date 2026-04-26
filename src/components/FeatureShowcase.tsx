import React, { useState } from "react";
import {
  Brain,
  Palette,
  Image,
  Send,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const FeatureShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Brain,
      title: "AI Template Builder",
      description:
        "Chat with AI to create and iterate on email templates. Describe what you want — it generates email-safe HTML with table-based layouts.",
      accent: "primary",
      badge: "Core Feature",
    },
    {
      icon: Palette,
      title: "Brand Settings",
      description:
        "Configure your brand font (22 options including Google Fonts), primary color, secondary color, and text color. The AI applies them automatically.",
      accent: "amber",
      badge: "Brand Identity",
    },
    {
      icon: Image,
      title: "Asset Management",
      description:
        "Upload logos, banners, and images. Reference them by name in AI conversations and they're inserted with real URLs.",
      accent: "emerald",
      badge: "Assets",
    },
    {
      icon: Send,
      title: "Campaign Pipeline",
      description:
        "Full campaign management from audience lists to email delivery. Configure SMTP/API providers, build templates, and send.",
      accent: "rose",
      badge: "Delivery",
    },
  ];

  const accentColors: Record<string, string> = {
    primary: "bg-primary-500",
    amber: "bg-amber-500",
    emerald: "bg-emerald-500",
    rose: "bg-rose-500",
  };

  const accentBorders: Record<string, string> = {
    primary: "border-primary-500/30",
    amber: "border-amber-500/30",
    emerald: "border-emerald-500/30",
    rose: "border-rose-500/30",
  };

  return (
    <section className="relative py-32 bg-[var(--surface)] overflow-hidden grain">
      <div className="absolute inset-0 dot-grid" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mb-20 animate-reveal">
          <span className="font-mono text-xs font-medium tracking-widest text-primary-500 uppercase mb-4 block">
            Platform Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.05] mb-6">
            Everything you need to{" "}
            <span className="italic text-gradient-violet">
              build and send emails
            </span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            An AI-powered platform that handles the entire email workflow — from
            template creation with your brand identity to campaign delivery.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-12 items-start">
          {/* Left — Feature selector cards */}
          <div className="space-y-3 text-white">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              const isActive = index === activeFeature;

              return (
                <button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`w-full text-left group transition-all duration-300 rounded-xl p-5 border ${
                    isActive
                      ? `bg-[var(--surface-elevated)] ${accentBorders[feature.accent]} shadow-md`
                      : "bg-transparent border-transparent hover:bg-[var(--surface-elevated)] hover:border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                        isActive
                          ? accentColors[feature.accent]
                          : "bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)]"
                      }`}
                    >
                      <IconComponent
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isActive
                            ? "text-white"
                            : "text-[var(--text-tertiary)]"
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3
                          className={`font-semibold text-base transition-colors duration-300 ${
                            isActive
                              ? "text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <span className="font-mono text-[10px] tracking-wide uppercase text-[var(--text-tertiary)]">
                          {feature.badge}
                        </span>
                      </div>
                      <p
                        className={`text-sm leading-relaxed transition-all duration-300 ${
                          isActive
                            ? "text-[var(--text-secondary)] max-h-20 opacity-100"
                            : "text-[var(--text-tertiary)] max-h-0 opacity-0 overflow-hidden"
                        }`}
                      >
                        {feature.description}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 flex-shrink-0 mt-1 transition-all duration-300 ${
                        isActive
                          ? "text-primary-500 translate-x-0.5"
                          : "text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right — Interactive visualization */}
          <div className="bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-2xl p-8 shadow-sm min-h-[440px] flex flex-col">
            {/* Visualization header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${accentColors[features[activeFeature].accent]}`}
                />
                <span className="font-mono text-xs text-[var(--text-tertiary)] tracking-wide">
                  {features[activeFeature].badge.toUpperCase()}
                </span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {/* AI Chat Builder visualization */}
              {activeFeature === 0 && (
                <div className="w-full space-y-4 animate-reveal-scale">
                  <div className="flex justify-end">
                    <div className="bg-primary-500 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                      Create a product launch email with my logo
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-[var(--surface)] text-[var(--text-primary)] text-sm rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] border border-[var(--border-subtle)]">
                      Done! I've created a table-based layout with your logo,
                      hero section, and a bold CTA using your brand colors.
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-primary-500 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                      Make the CTA button bigger and more prominent
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="border border-[var(--border-subtle)] rounded-2xl rounded-tl-sm px-4 py-3">
                      <div className="flex gap-1.5">
                        <span
                          className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Brand Settings visualization */}
              {activeFeature === 1 && (
                <div className="w-full space-y-6 animate-reveal-scale">
                  <div className="flex justify-center gap-6">
                    {[
                      { label: "Primary", color: "#8b5cf6" },
                      { label: "Secondary", color: "#1a1a2e" },
                      { label: "Text", color: "#364152" },
                    ].map((swatch, i) => (
                      <div key={i} className="text-center">
                        <div
                          className="w-16 h-16 rounded-xl shadow-md border-2 border-[var(--surface-elevated)] mx-auto mb-3"
                          style={{ backgroundColor: swatch.color }}
                        />
                        <span className="text-xs text-[var(--text-tertiary)] font-mono">
                          {swatch.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[var(--surface)] rounded-xl p-5 border border-[var(--border-subtle)] text-center">
                    <span className="text-xs text-[var(--text-tertiary)] font-mono block mb-2">
                      FONT FAMILY
                    </span>
                    <span
                      className="text-2xl font-semibold text-[var(--text-primary)]"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      Instrument Serif
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)] block mt-2">
                      + 21 more options including 12 Google Fonts
                    </span>
                  </div>
                </div>
              )}

              {/* Asset Management visualization */}
              {activeFeature === 2 && (
                <div className="w-full grid grid-cols-2 gap-3 animate-reveal-scale">
                  {[
                    { label: "Logo (Small)", slot: "logo_small" },
                    { label: "Logo (Large)", slot: "logo_large" },
                    { label: "Banner", slot: "banner" },
                    { label: "Header Image", slot: "header_image" },
                  ].map((asset, i) => (
                    <div
                      key={i}
                      className="bg-[var(--surface)] rounded-xl p-5 border border-[var(--border-subtle)] hover:border-primary-500/30 transition-colors group"
                    >
                      <div className="w-full h-14 bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)] rounded-lg mb-3 flex items-center justify-center">
                        <Image className="w-5 h-5 text-[var(--text-tertiary)]" />
                      </div>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {asset.label}
                      </span>
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                          Uploaded
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Campaign Pipeline visualization */}
              {activeFeature === 3 && (
                <div className="w-full animate-reveal-scale">
                  <div className="flex items-center justify-between gap-2">
                    {[
                      { label: "Template", status: "done" },
                      { label: "Audience", status: "done" },
                      { label: "Configure", status: "active" },
                      { label: "Send", status: "pending" },
                    ].map((step, i, arr) => (
                      <React.Fragment key={i}>
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 transition-all ${
                              step.status === "done"
                                ? "bg-emerald-500/10 border border-emerald-500/20"
                                : step.status === "active"
                                  ? "bg-primary-500/10 border-2 border-primary-500/40"
                                  : "bg-[var(--surface)] border border-[var(--border-subtle)]"
                            }`}
                          >
                            {step.status === "done" ? (
                              <Check className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <span
                                className={`text-sm font-mono font-bold ${
                                  step.status === "active"
                                    ? "text-primary-500"
                                    : "text-[var(--text-tertiary)]"
                                }`}
                              >
                                {i + 1}
                              </span>
                            )}
                          </div>
                          <span
                            className={`text-xs font-medium ${
                              step.status === "done"
                                ? "text-emerald-600 dark:text-emerald-400"
                                : step.status === "active"
                                  ? "text-primary-500"
                                  : "text-[var(--text-tertiary)]"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        {i < arr.length - 1 && (
                          <div
                            className={`flex-1 h-px mb-6 ${
                              step.status === "done"
                                ? "bg-emerald-500/40"
                                : "bg-[var(--border-subtle)]"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom stat */}
            <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--text-tertiary)] tracking-wide">
                CAPABILITY
              </span>
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {
                  [
                    "Templates built in seconds",
                    "Consistent brand across every email",
                    "7 asset types supported",
                    "End-to-end sending pipeline",
                  ][activeFeature]
                }
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
