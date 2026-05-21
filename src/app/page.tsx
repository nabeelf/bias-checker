'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { countries } from '@/data/parties';
import type { Country, PoliticalParty } from '@/data/parties';

interface Annotation {
  originalText: string;
  commentary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

interface AnalysisResult {
  annotations: Annotation[];
  summary: string;
}

const sentimentColors: Record<Annotation['sentiment'], string> = {
  positive: 'bg-green-200 hover:bg-green-300',
  negative: 'bg-red-200 hover:bg-red-300',
  neutral: 'bg-yellow-200 hover:bg-yellow-300',
};

const sentimentBorderColors: Record<Annotation['sentiment'], string> = {
  positive: 'border-green-400',
  negative: 'border-red-400',
  neutral: 'border-yellow-400',
};

function AnnotatedArticle({
  article,
  annotations,
}: {
  article: string;
  annotations: Annotation[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const spanRefs = useRef<Map<number, HTMLSpanElement>>(new Map());

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        !Array.from(spanRefs.current.values()).some((el) =>
          el.contains(e.target as Node)
        )
      ) {
        setActiveIndex(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  type Segment =
    | { type: 'text'; text: string }
    | { type: 'annotation'; text: string; index: number };

  const segments: Segment[] = [];
  const remaining = article;

  const sorted = annotations
    .map((a, i) => ({ ...a, index: i }))
    .sort((a, b) => {
      const posA = remaining.indexOf(a.originalText);
      const posB = remaining.indexOf(b.originalText);
      return posA - posB;
    });

  let cursor = 0;
  for (const ann of sorted) {
    const pos = article.indexOf(ann.originalText, cursor);
    if (pos === -1) continue;
    if (pos > cursor) {
      segments.push({ type: 'text', text: article.slice(cursor, pos) });
    }
    segments.push({
      type: 'annotation',
      text: ann.originalText,
      index: ann.index,
    });
    cursor = pos + ann.originalText.length;
  }
  if (cursor < article.length) {
    segments.push({ type: 'text', text: article.slice(cursor) });
  }

  return (
    <div className="relative text-base leading-7 text-zinc-800 whitespace-pre-wrap">
      {segments.map((seg, i) => {
        if (seg.type === 'text') {
          return <span key={i}>{seg.text}</span>;
        }
        const ann = annotations[seg.index];
        return (
          <span key={i} className="relative inline">
            <span
              ref={(el) => {
                if (el) spanRefs.current.set(seg.index, el);
              }}
              className={`cursor-pointer rounded px-0.5 transition-colors ${sentimentColors[ann.sentiment]}`}
              onClick={() =>
                setActiveIndex(activeIndex === seg.index ? null : seg.index)
              }
              onMouseEnter={() => setActiveIndex(seg.index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {seg.text}
            </span>
            {activeIndex === seg.index && (
              <span
                ref={popoverRef}
                className={`absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 rounded-lg border-2 ${sentimentBorderColors[ann.sentiment]} bg-white p-3 text-sm leading-5 text-zinc-700 shadow-lg`}
              >
                <span className="mb-1 block font-semibold capitalize text-zinc-900">
                  {ann.sentiment} perspective
                </span>
                {ann.commentary}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [article, setArticle] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedParty, setSelectedParty] = useState<PoliticalParty | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCountryChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const country =
        countries.find((c) => c.code === e.target.value) ?? null;
      setSelectedCountry(country);
      setSelectedParty(null);
    },
    []
  );

  const handlePartyChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      if (!selectedCountry) return;
      const party =
        selectedCountry.parties.find((p) => p.name === e.target.value) ?? null;
      setSelectedParty(party);
    },
    [selectedCountry]
  );

  const handleAnalyze = useCallback(async () => {
    if (!article.trim() || !selectedCountry || !selectedParty) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          article,
          country: selectedCountry.name,
          party: selectedParty.name,
          partyDescription: selectedParty.description,
        }),
      });

      if (!res.ok) {
        throw new Error(`Analysis failed (${res.status})`);
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [article, selectedCountry, selectedParty]);

  const canAnalyze =
    article.trim().length > 0 && selectedCountry && selectedParty;

  return (
    <div className="flex min-h-full flex-col bg-zinc-50 font-sans">
      <header className="border-b border-zinc-200 bg-white px-6 py-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Bias Displayer
          </h1>
          <p className="mt-1 text-base text-zinc-500">
            See news articles through the lens of different political parties.
            Paste an article, pick a country and party, and discover how
            perspective shapes interpretation.
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-8">
        {/* Article input */}
        <section>
          <label
            htmlFor="article"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            News Article
          </label>
          <textarea
            id="article"
            rows={10}
            className="w-full resize-y rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-800 shadow-sm placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            placeholder="Paste your news article here…"
            value={article}
            onChange={(e) => setArticle(e.target.value)}
          />
        </section>

        {/* Country & Party selectors */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="country"
              className="mb-2 block text-sm font-medium text-zinc-700"
            >
              Country
            </label>
            <select
              id="country"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-base text-zinc-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              value={selectedCountry?.code ?? ''}
              onChange={handleCountryChange}
            >
              <option value="">Select a country…</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="party"
              className="mb-2 block text-sm font-medium text-zinc-700"
            >
              Political Party
            </label>
            <select
              id="party"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-base text-zinc-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              value={selectedParty?.name ?? ''}
              onChange={handlePartyChange}
              disabled={!selectedCountry}
            >
              <option value="">
                {selectedCountry
                  ? 'Select a party…'
                  : 'Select a country first'}
              </option>
              {selectedCountry?.parties.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            {selectedParty && (
              <p className="mt-1.5 text-xs text-zinc-500">
                {selectedParty.ideology} — {selectedParty.description}
              </p>
            )}
          </div>
        </section>

        {/* Analyze button */}
        <button
          onClick={handleAnalyze}
          disabled={!canAnalyze || loading}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg
                className="-ml-1 mr-2 h-5 w-5 animate-spin text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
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
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Analyzing…
            </>
          ) : (
            'Analyze Perspective'
          )}
        </button>

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <section className="flex flex-col gap-6">
            {/* Summary */}
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="mb-2 text-lg font-semibold text-zinc-900">
                Summary
              </h2>
              <p className="text-base leading-7 text-zinc-700">
                {result.summary}
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-sm text-zinc-600">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-green-200" />
                Positive
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-red-200" />
                Negative
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-yellow-200" />
                Neutral
              </span>
            </div>

            {/* Annotated text */}
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-lg font-semibold text-zinc-900">
                Annotated Article
              </h2>
              <AnnotatedArticle
                article={article}
                annotations={result.annotations}
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
