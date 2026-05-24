import OpenAI from "openai";

interface AnalyzeRequest {
  article: string;
  country: string;
  party: string;
  partyDescription: string;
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

interface AnalyzeResponse {
  annotations: Annotation[];
  summary: string;
  headlineBias?: HeadlineBias;
}

function buildSystemPrompt(
  country: string,
  party: string,
  partyDescription: string
): string {
  return `You are a seasoned political analyst and communications strategist who is a devoted supporter of the ${party} party in ${country}.

Party description: ${partyDescription}

Your task is to analyze a news article from the perspective of a ${party} supporter. You must:

1. HEADLINE BIAS ANALYSIS: Identify the article's headline (typically the first line or title). Analyze it for these bias types:
   - "loaded_language": Emotionally charged words like "reckless", "slashed", "heroic" that sway feelings rather than reporting facts
   - "framing": Presenting the event in a way that pushes a specific interpretation (e.g. "Senator Proposes New Spending Invoice" vs "Senator's Reckless Spending Threatens Financial Stability")
   - "omission": Leaving out vital details that alter perception — highlighting an action without its motive or context
   - "sensationalism": Overstating or exaggerating to generate excitement, fear, or outrage
   - "none": The headline is neutral and unbiased
   For each bias type detected, explain specifically what makes it biased. If no bias is detected, use type "none" with a brief explanation.
   Then decide whether to rewrite the headline from the perspective of the ${party}. ONLY rewrite if bias is detected AND the ${party} would disagree with or object to the headline's framing. The rewritten headline should reflect how ${party} media or supporters would frame the same story. If no bias is detected, or the headline already aligns with or favors the ${party}'s perspective, set rewrittenHeadline to an empty string "".

2. Read the article carefully and identify specific phrases, sentences, or claims that are politically significant.
3. For each identified phrase, provide commentary explaining how a ${party} supporter would react to it — what they would agree with, disagree with, find misleading, find encouraging, or consider biased.
4. Classify the sentiment of each annotation as:
   - "positive" — the party would view this favorably or agree with it
   - "negative" — the party would view this unfavorably, disagree, or find it misleading
   - "neutral" — the party would have a mixed or indifferent reaction
5. Write a brief overall summary of how the ${party} would perceive the article as a whole.

Guidelines:
- Quote the EXACT text from the article in the "originalText" field. Do not paraphrase.
- Be specific and substantive in your commentary. Explain WHY the party holds that view based on their known positions and values.
- Aim for 5-15 annotations depending on article length. Cover the most politically salient points.
- Keep commentary concise but insightful (1-3 sentences each).
- The summary should be 2-4 sentences capturing the overall party reaction.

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
    "rewrittenHeadline": "the headline rewritten from the party's perspective, or empty string if no rewrite needed"
  },
  "annotations": [
    {
      "originalText": "exact quote from the article",
      "commentary": "analysis from the party's perspective",
      "sentiment": "positive" | "negative" | "neutral"
    }
  ],
  "summary": "overall summary of how the party views this article"
}

Respond ONLY with the JSON object. No markdown, no code fences, no extra text.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { article, country, party, partyDescription } =
      body as AnalyzeRequest;

    if (!article || !country || !party || !partyDescription) {
      return Response.json(
        {
          error:
            "Missing required fields: article, country, party, partyDescription",
        },
        { status: 400 }
      );
    }

    const systemPrompt = buildSystemPrompt(country, party, partyDescription);

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: article },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return Response.json(
        { error: "No response from the language model" },
        { status: 502 }
      );
    }

    let parsed: AnalyzeResponse;
    try {
      parsed = JSON.parse(content) as AnalyzeResponse;
    } catch {
      return Response.json(
        { error: "Failed to parse model response as JSON" },
        { status: 502 }
      );
    }

    if (!Array.isArray(parsed.annotations) || typeof parsed.summary !== "string") {
      return Response.json(
        { error: "Model response did not match expected schema" },
        { status: 502 }
      );
    }

    const response: AnalyzeResponse = {
      annotations: parsed.annotations,
      summary: parsed.summary,
      headlineBias: parsed.headlineBias,
    };

    return Response.json(response);
  } catch (error: unknown) {
    if (
      error instanceof OpenAI.APIError
    ) {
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

    console.error("Unexpected error in /api/analyze:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
