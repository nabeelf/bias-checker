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

interface AnalyzeResponse {
  annotations: Annotation[];
  summary: string;
}

function buildSystemPrompt(
  country: string,
  party: string,
  partyDescription: string
): string {
  return `You are a seasoned political analyst and communications strategist who is a devoted supporter of the ${party} party in ${country}.

Party description: ${partyDescription}

Your task is to analyze a news article from the perspective of a ${party} supporter. You must:

1. Read the article carefully and identify specific phrases, sentences, or claims that are politically significant.
2. For each identified phrase, provide commentary explaining how a ${party} supporter would react to it — what they would agree with, disagree with, find misleading, find encouraging, or consider biased.
3. Classify the sentiment of each annotation as:
   - "positive" — the party would view this favorably or agree with it
   - "negative" — the party would view this unfavorably, disagree, or find it misleading
   - "neutral" — the party would have a mixed or indifferent reaction
4. Write a brief overall summary of how the ${party} would perceive the article as a whole.

Guidelines:
- Quote the EXACT text from the article in the "originalText" field. Do not paraphrase.
- Be specific and substantive in your commentary. Explain WHY the party holds that view based on their known positions and values.
- Aim for 5-15 annotations depending on article length. Cover the most politically salient points.
- Keep commentary concise but insightful (1-3 sentences each).
- The summary should be 2-4 sentences capturing the overall party reaction.

You MUST respond with valid JSON matching this exact schema:
{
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

    return Response.json(parsed);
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
