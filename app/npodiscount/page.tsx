"use client";

import { useState } from "react";
import { Tool, Tag } from "@/lib/data";

const NEEDS: { id: Tag; label: string; emoji: string; description: string }[] =
  [
    {
      id: "marketing",
      label: "Marketing",
      emoji: "📣",
      description: "Campaigns, email, ads",
    },
    {
      id: "design",
      label: "Design",
      emoji: "🎨",
      description: "Graphics, branding, video",
    },
    {
      id: "fundraising",
      label: "Fundraising",
      emoji: "💰",
      description: "Donations, CRM, grants",
    },
    {
      id: "operations",
      label: "Operations",
      emoji: "⚙️",
      description: "Productivity, admin, docs",
    },
  ];

export default function NpoDiscountPage() {
  const [selected, setSelected] = useState<Set<Tag>>(new Set());
  const [results, setResults] = useState<Tool[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  function toggle(id: Tag) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    // Clear results when selection changes
    if (hasSearched) {
      setResults(null);
      setHasSearched(false);
    }
  }

  async function handleSubmit() {
    setLoading(true);
    setHasSearched(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ needs: Array.from(selected) }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  const canSearch = selected.size > 0;

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0f0f0f]/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-white">
              npo<span className="text-emerald-400">discount</span>
            </span>
          </div>
          <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
            Free tools for nonprofits
          </span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 leading-tight tracking-tight">
            Free tools and discounts
            <br />
            <span className="text-emerald-400">for your nonprofit.</span>
          </h1>
          <p className="text-white/50 text-base">
            Select what your org needs — see what&apos;s free or discounted
            instantly.
          </p>
        </div>

        {/* Selector */}
        <div className="mb-6">
          <p className="text-sm font-medium text-white/60 mb-3">
            What does your nonprofit need help with?
          </p>
          <div className="grid grid-cols-2 gap-3">
            {NEEDS.map(({ id, label, emoji, description }) => {
              const active = selected.has(id);
              return (
                <button
                  key={id}
                  id={`need-${id}`}
                  onClick={() => toggle(id)}
                  className={`
                    relative flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
                    ${
                      active
                        ? "bg-emerald-500/10 border-emerald-400/60 shadow-[0_0_0_1px_rgba(52,211,153,0.2)]"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20"
                    }
                  `}
                  aria-pressed={active}
                >
                  {/* Checkmark */}
                  <span
                    className={`
                      absolute top-3 right-3 w-4 h-4 rounded-full border flex items-center justify-center transition-all
                      ${
                        active
                          ? "bg-emerald-400 border-emerald-400"
                          : "border-white/20"
                      }
                    `}
                  >
                    {active && (
                      <svg
                        className="w-2.5 h-2.5 text-black"
                        viewBox="0 0 10 10"
                        fill="none"
                      >
                        <path
                          d="M2 5l2.5 2.5L8 3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>

                  <span className="text-xl mt-0.5">{emoji}</span>
                  <div>
                    <div
                      className={`font-semibold text-sm ${active ? "text-emerald-300" : "text-white"}`}
                    >
                      {label}
                    </div>
                    <div className="text-xs text-white/40 mt-0.5">
                      {description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <button
          id="get-recommendations-btn"
          onClick={handleSubmit}
          disabled={!canSearch || loading}
          className={`
            w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
            ${
              canSearch && !loading
                ? "bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_24px_rgba(52,211,153,0.3)] hover:shadow-[0_0_32px_rgba(52,211,153,0.5)] active:scale-[0.98]"
                : "bg-white/5 text-white/25 cursor-not-allowed"
            }
          `}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Finding tools...
            </span>
          ) : (
            "Get recommendations →"
          )}
        </button>

        {/* Results */}
        {hasSearched && results !== null && (
          <div className="mt-10" id="results-section">
            {results.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-white/50 text-sm">
                  No tools found for that combination.
                  <br />
                  Try adding more categories.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-semibold text-white">
                    {results.length} tool{results.length !== 1 ? "s" : ""} found
                  </h2>
                  <span className="text-xs text-white/30">
                    Sorted by relevance
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {results.map((tool) => (
                    <ToolCard key={tool.name} tool={tool} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-white/20">
            Discounts verified periodically. Always check directly with each
            provider.
          </p>
        </footer>
      </div>
    </main>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href={tool.link}
      target="_blank"
      rel="noopener noreferrer"
      id={`tool-${tool.name.toLowerCase().replace(/\s+/g, "-")}`}
      className="group flex items-start justify-between gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors">
            {tool.name}
          </span>
          {tool.badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
              {tool.badge}
            </span>
          )}
        </div>
        <p className="text-xs text-white/45 leading-relaxed">
          {tool.description}
        </p>
        <div className="flex gap-1.5 flex-wrap mt-2.5">
          {tool.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/30 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <span className="text-white/20 group-hover:text-emerald-400 transition-colors mt-0.5 flex-shrink-0 text-lg">
        →
      </span>
    </a>
  );
}
