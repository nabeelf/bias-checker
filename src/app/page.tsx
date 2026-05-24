'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { countries } from '@/data/parties';
import type { Country, PoliticalParty } from '@/data/parties';
import { factCheckers } from '@/data/factCheckers';
import type { FactChecker } from '@/data/factCheckers';

interface Annotation {
  originalText: string;
  commentary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

interface HeadlineBias {
  headline: string;
  biasTypes: {
    type: 'loaded_language' | 'framing' | 'omission' | 'sensationalism' | 'none';
    explanation: string;
  }[];
  overallAssessment: string;
  rewrittenHeadline: string;
}

interface AnalysisResult {
  annotations: Annotation[];
  summary: string;
  sources?: { title: string; url: string }[];
  headlineBias?: HeadlineBias;
}

type AnalysisMode = 'party' | 'factcheck';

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

const biasTypeLabels: Record<string, { label: string; color: string }> = {
  loaded_language: { label: 'Loaded Language', color: 'bg-red-100 text-red-800 border-red-200' },
  framing: { label: 'Framing', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  omission: { label: 'Omission', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  sensationalism: { label: 'Sensationalism', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  none: { label: 'No Bias Detected', color: 'bg-green-100 text-green-800 border-green-200' },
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
  const [mode, setMode] = useState<AnalysisMode>('party');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedParty, setSelectedParty] = useState<PoliticalParty | null>(
    null
  );
  const [selectedFactChecker, setSelectedFactChecker] =
    useState<FactChecker | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleModeChange = useCallback((newMode: AnalysisMode) => {
    setMode(newMode);
    setResult(null);
    setError(null);
  }, []);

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

  const handleFactCheckerChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const fc =
        factCheckers.find((f) => f.name === e.target.value) ?? null;
      setSelectedFactChecker(fc);
    },
    []
  );

  const handleAnalyze = useCallback(async () => {
    if (!article.trim()) return;

    if (mode === 'party' && (!selectedCountry || !selectedParty)) return;
    if (mode === 'factcheck' && !selectedFactChecker) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let res: Response;

      if (mode === 'factcheck') {
        res = await fetch('/api/fact-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            article,
            factChecker: selectedFactChecker!.name,
            factCheckerDomain: selectedFactChecker!.domain,
          }),
        });
      } else {
        res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            article,
            country: selectedCountry!.name,
            party: selectedParty!.name,
            partyDescription: selectedParty!.description,
          }),
        });
      }

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(
          errorData?.error ?? `Analysis failed (${res.status})`
        );
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [article, mode, selectedCountry, selectedParty, selectedFactChecker]);

  const canAnalyze =
    article.trim().length > 0 &&
    (mode === 'factcheck'
      ? !!selectedFactChecker
      : selectedCountry && selectedParty);

  return (
    <div className="flex min-h-full flex-col bg-zinc-50 font-sans">
      <header className="border-b border-zinc-200 bg-white px-6 py-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Bias Displayer
          </h1>
          <p className="mt-1 text-base text-zinc-500">
            Analyze news articles through political party perspectives or
            verify claims with independent fact-checkers.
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

        {/* Mode selector */}
        <section className="flex gap-2">
          <button
            type="button"
            onClick={() => handleModeChange('party')}
            className={`flex-1 rounded-lg border-2 px-4 py-3 text-sm font-semibold transition-colors ${
              mode === 'party'
                ? 'border-blue-500 bg-blue-50 text-blue-900'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
            }`}
          >
            Political Party Lens
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('factcheck')}
            className={`flex-1 rounded-lg border-2 px-4 py-3 text-sm font-semibold transition-colors ${
              mode === 'factcheck'
                ? 'border-purple-500 bg-purple-50 text-purple-900'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
            }`}
          >
            Fact Checker
          </button>
        </section>

        {/* Party mode selectors */}
        {mode === 'party' && (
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
        )}

        {/* Fact-checker mode selector */}
        {mode === 'factcheck' && (
          <section>
            <label
              htmlFor="factchecker"
              className="mb-2 block text-sm font-medium text-zinc-700"
            >
              Fact-Checking Organization
            </label>
            <select
              id="factchecker"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-base text-zinc-800 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              value={selectedFactChecker?.name ?? ''}
              onChange={handleFactCheckerChange}
            >
              <option value="">Select a fact-checker…</option>
              {factCheckers.map((fc) => (
                <option key={fc.name} value={fc.name}>
                  {fc.name}
                </option>
              ))}
            </select>
            {selectedFactChecker && (
              <p className="mt-1.5 text-xs text-zinc-500">
                {selectedFactChecker.description}
              </p>
            )}
            <p className="mt-2 text-xs text-zinc-400">
              Searches {selectedFactChecker?.domain ?? 'the selected site'} for
              fact-checks related to claims in your article.
            </p>
          </section>
        )}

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
            mode === 'factcheck' ? 'Fact Check Article' : 'Analyze Perspective'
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
            {/* Headline Bias */}
            {result.headlineBias && (
              <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-lg font-semibold text-zinc-900">
                  Headline Bias Analysis
                </h2>
                <div className="mb-3 rounded-md border border-zinc-100 bg-zinc-50 px-4 py-2.5">
                  <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                    Headline
                  </span>
                  <p className="mt-0.5 text-base font-medium text-zinc-800">
                    &ldquo;{result.headlineBias.headline}&rdquo;
                  </p>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  {result.headlineBias.biasTypes.map((bt, i) => {
                    const info = biasTypeLabels[bt.type] ?? biasTypeLabels.none;
                    return (
                      <span
                        key={i}
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${info.color}`}
                      >
                        {info.label}
                      </span>
                    );
                  })}
                </div>
                {result.headlineBias.biasTypes
                  .filter((bt) => bt.type !== 'none')
                  .map((bt, i) => (
                    <div key={i} className="mb-2 last:mb-0">
                      <p className="text-sm text-zinc-700">
                        <span className="font-semibold text-zinc-900">
                          {biasTypeLabels[bt.type]?.label ?? bt.type}:
                        </span>{' '}
                        {bt.explanation}
                      </p>
                    </div>
                  ))}
                <p className="mt-3 text-sm italic text-zinc-500">
                  {result.headlineBias.overallAssessment}
                </p>
                {result.headlineBias.rewrittenHeadline &&
                  result.headlineBias.rewrittenHeadline !== result.headlineBias.headline && (
                    <div className="mt-3 rounded-md border border-blue-100 bg-blue-50 px-4 py-2.5">
                      <span className="text-xs font-medium uppercase tracking-wide text-blue-400">
                        {mode === 'factcheck'
                          ? 'Suggested Neutral Rewrite'
                          : 'Rewritten from Party Perspective'}
                      </span>
                      <p className="mt-0.5 text-base font-medium text-blue-900">
                        &ldquo;{result.headlineBias.rewrittenHeadline}&rdquo;
                      </p>
                    </div>
                  )}
              </div>
            )}

            {/* Summary */}
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="mb-2 text-lg font-semibold text-zinc-900">
                {mode === 'factcheck' ? 'Fact-Check Summary' : 'Summary'}
              </h2>
              <p className="text-base leading-7 text-zinc-700">
                {result.summary}
              </p>
            </div>

            {/* Sources (fact-check mode) */}
            {result.sources && result.sources.length > 0 && (
              <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
                <h3 className="mb-2 text-sm font-semibold text-purple-900">
                  Sources Referenced
                </h3>
                <ul className="space-y-1">
                  {result.sources.map((source, i) => (
                    <li key={i} className="text-sm">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-700 underline hover:text-purple-900"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-sm text-zinc-600">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-green-200" />
                {mode === 'factcheck' ? 'Verified / Accurate' : 'Positive'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-red-200" />
                {mode === 'factcheck'
                  ? 'Inaccurate / Misleading'
                  : 'Negative'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-yellow-200" />
                {mode === 'factcheck' ? 'Unverified / Mixed' : 'Neutral'}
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
