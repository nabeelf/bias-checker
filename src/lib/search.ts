import * as cheerio from "cheerio";

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

/**
 * Search DuckDuckGo HTML for results scoped to a specific domain.
 * Returns up to `limit` results.
 */
export async function searchFactChecker(
  query: string,
  domain: string,
  limit = 5
): Promise<SearchResult[]> {
  const siteQuery = `site:${domain} ${query}`;
  const encoded = encodeURIComponent(siteQuery);
  const url = `https://html.duckduckgo.com/html/?q=${encoded}`;

  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "text/html",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });

  if (!res.ok) {
    return [];
  }

  const html = await res.text();
  const $ = cheerio.load(html);
  const results: SearchResult[] = [];

  $(".result").each((_i, el) => {
    if (results.length >= limit) return false;

    const titleEl = $(el).find(".result__title .result__a");
    const snippetEl = $(el).find(".result__snippet");

    const title = titleEl.text().trim();
    const href = titleEl.attr("href") ?? "";
    const snippet = snippetEl.text().trim();

    if (title && snippet) {
      results.push({ title, url: href, snippet });
    }
  });

  return results;
}

/**
 * Fetch a web page and extract its main text content.
 * Returns a truncated version suitable for LLM context.
 */
export async function fetchPageContent(
  url: string,
  maxChars = 3000
): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) return "";

    const html = await res.text();
    const $ = cheerio.load(html);

    // Remove scripts, styles, nav, footer, etc.
    $("script, style, nav, footer, header, aside, iframe, noscript").remove();

    // Try to get article content from common selectors
    const selectors = [
      "article",
      '[role="main"]',
      ".article-body",
      ".entry-content",
      ".post-content",
      ".story-body",
      "main",
    ];

    let text = "";
    for (const sel of selectors) {
      const content = $(sel).text().trim();
      if (content.length > 200) {
        text = content;
        break;
      }
    }

    if (!text) {
      text = $("body").text().trim();
    }

    // Clean up whitespace
    text = text.replace(/\s+/g, " ").trim();

    return text.slice(0, maxChars);
  } catch {
    return "";
  }
}
