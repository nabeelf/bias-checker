import OpenAI from "openai";
import { searchFactChecker, fetchPageContent } from "@/lib/search";

interface FactCheckRequest {
  article: string;
  factChecker: string;
  factCheckerDomain: string;
}

interface Annotation {
  originalText: string;
  commentary: string;
  sentiment: "positive" | "negative" | "neutral";
}

interface HeadlineBias {
  headline: string;
  biasTypes: {
    type: "loaded_language" | "framing" | "omission" | "sensationalism" | "none";
    explanation: string;
  }[];
  overallAssessment: string;
  rewrittenHeadline: string;
}

interface FactCheckResponse {
  annotations: Annotation[];
  summary: string;
  sources: { title: string; url: string }[];
  headlineBias?: HeadlineBias;
}

function buildClaimExtractionPrompt(): string {
  return `You are a claim extraction system. Given a news article, extract the 3-5 most important factual claims that could be verified by a fact-checker. Focus on:
- Specific statistics, numbers, or data points
- Attributions (who said what)
- Cause-and-effect claims
- Historical claims or comparisons

For each claim, provide a short search query (5-10 words) that would help find fact-checks about it.

You MUST respond with valid JSON matching this exact schema:
{
  "claims": [
    {
      "text": "exact quote from the article containing the claim",
      "searchQuery": "concise search query to find fact-checks"
    }
  ]
}

Respond ONLY with the JSON object.`;
}

function buildSynthesisPrompt(
  factCheckerName: string,
  searchFindings: string
): string {
  return `You are synthesizing fact-check findings from ${factCheckerName} about a news article.

Below are search results and page excerpts from ${factCheckerName} that are relevant to claims in the article. Use ONLY these findings to annotate the article. Do not make up fact-checks — if the search results don't contain relevant information about a claim, skip it or mark it as "neutral" with a note that no specific fact-check was found.

Search findings:
${searchFindings}

Your task has TWO parts:

**PART 1 — HEADLINE BIAS ANALYSIS:**
Identify the article's headline (typically the first line or title). Analyze it for these bias types:
- "loaded_language": Emotionally charged words like "reckless", "slashed", "heroic" that sway feelings rather than reporting facts
- "framing": Presenting the event in a way that pushes a specific interpretation
- "omission": Leaving out vital details that alter perception
- "sensationalism": Overstating or exaggerating to generate excitement, fear, or outrage
- "none": The headline is neutral and unbiased
For each bias type detected, explain specifically what makes it biased. If no bias is detected, use type "none".
Then decide whether to rewrite the headline. ONLY rewrite if bias is actually detected — provide a more neutral, fact-based version that removes the bias. If no bias is detected (type is "none"), set rewrittenHeadline to an empty string "".

**PART 2 — CLAIM ANNOTATIONS:**
For each claim you can verify using the search findings:
1. Quote the EXACT text from the article in "originalText"
2. Provide commentary citing what ${factCheckerName} found
3. Classify accuracy:
   - "positive" — ${factCheckerName} confirms the claim is accurate
   - "negative" — ${factCheckerName} found the claim inaccurate, misleading, or lacking context
   - "neutral" — ${factCheckerName} has related coverage but no definitive ruling, or the claim is partially true

Guidelines:
- ONLY annotate claims where the search findings provide relevant fact-check information
- Be specific about what ${factCheckerName} found — cite their ratings, verdicts, or key findings
- If search results are not directly relevant to a claim, do NOT force a match
- Keep commentary concise (1-3 sentences)
- Write a 2-4 sentence summary of overall factual accuracy based on available fact-checks

You MUST respond with valid JSON matching this exact schema:
{
  "headlineBias": {
    "headline": "the headline text from the article",
    "biasTypes": [
      {
        "type": "loaded_language" | "framing" | "omission" | "sensationalism" | "none",
        "explanation": "why this bias type applies"
      }
    ],
    "overallAssessment": "1-2 sentence overall assessment of headline bias",
    "rewrittenHeadline": "the headline rewritten to be more neutral and fact-based, or empty string if no bias detected"
  },
  "annotations": [
    {
      "originalText": "exact quote from the article",
      "commentary": "what ${factCheckerName} found about this claim",
      "sentiment": "positive" | "negative" | "neutral"
    }
  ],
  "summary": "overall assessment based on ${factCheckerName} findings"
}

Respond ONLY with the JSON object.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { article, factChecker, factCheckerDomain } =
      body as FactCheckRequest;

    if (!article || !factChecker || !factCheckerDomain) {
      return Response.json(
        {
          error:
            "Missing required fields: article, factChecker, factCheckerDomain",
        },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // Step 1: Extract key claims from the article
    const claimExtraction = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: buildClaimExtractionPrompt() },
        { role: "user", content: article },
      ],
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const claimsContent = claimExtraction.choices[0]?.message?.content;
    if (!claimsContent) {
      return Response.json(
        { error: "Failed to extract claims from article" },
        { status: 502 }
      );
    }

    let claims: { claims: { text: string; searchQuery: string }[] };
    try {
      claims = JSON.parse(claimsContent);
    } catch {
      return Response.json(
        { error: "Failed to parse claim extraction response" },
        { status: 502 }
      );
    }

    // Step 2: Search the fact-checker site for each claim
    const allSources: { title: string; url: string }[] = [];
    const searchFindings: string[] = [];

    for (const claim of claims.claims.slice(0, 5)) {
      const results = await searchFactChecker(
        claim.searchQuery,
        factCheckerDomain,
        3
      );

      for (const result of results.slice(0, 2)) {
        allSources.push({ title: result.title, url: result.url });

        // Fetch page content for the top result
        const pageContent = await fetchPageContent(result.url, 2000);

        searchFindings.push(
          `--- Search for: "${claim.searchQuery}" (article claim: "${claim.text}") ---\n` +
            `Result: ${result.title}\n` +
            `URL: ${result.url}\n` +
            `Snippet: ${result.snippet}\n` +
            (pageContent
              ? `Page excerpt: ${pageContent.slice(0, 1500)}\n`
              : "")
        );
      }

      if (results.length === 0) {
        searchFindings.push(
          `--- Search for: "${claim.searchQuery}" ---\n` +
            `No results found on ${factChecker}.\n`
        );
      }
    }

    // Step 3: Synthesize findings into annotations
    const synthesis = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: buildSynthesisPrompt(
            factChecker,
            searchFindings.join("\n\n")
          ),
        },
        { role: "user", content: article },
      ],
      temperature: 0.5,
      response_format: { type: "json_object" },
    });

    const synthesisContent = synthesis.choices[0]?.message?.content;
    if (!synthesisContent) {
      return Response.json(
        { error: "Failed to synthesize fact-check findings" },
        { status: 502 }
      );
    }

    let parsed: { annotations: Annotation[]; summary: string; headlineBias?: HeadlineBias };
    try {
      parsed = JSON.parse(synthesisContent);
    } catch {
      return Response.json(
        { error: "Failed to parse synthesis response" },
        { status: 502 }
      );
    }

    if (
      !Array.isArray(parsed.annotations) ||
      typeof parsed.summary !== "string"
    ) {
      return Response.json(
        { error: "Model response did not match expected schema" },
        { status: 502 }
      );
    }

    // Deduplicate sources
    const uniqueSources = allSources.filter(
      (s, i, arr) => arr.findIndex((x) => x.url === s.url) === i
    );

    const response: FactCheckResponse = {
      annotations: parsed.annotations,
      summary: parsed.summary,
      sources: uniqueSources,
      headlineBias: parsed.headlineBias,
    };

    return Response.json(response);
  } catch (error: unknown) {
    if (error instanceof OpenAI.APIError) {
      const status = error.status ?? 500;
      return Response.json(
        { error: `OpenAI API error: ${error.message}` },
        { status: status >= 400 && status < 600 ? status : 502 }
      );
    }

    if (error instanceof SyntaxError) {
      return Response.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    console.error("Unexpected error in /api/fact-check:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
