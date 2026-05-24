# Bias Displayer

**See the news through someone else's eyes.** Paste any news article and instantly discover how it might read through the lens of different political parties from around the world. Bias Displayer uses AI to reveal the ideological framing hidden in everyday reporting — surfacing assumptions, highlighting slant, and annotating sentiment so you can think more critically about the media you consume.

## Features

- **Article Input** — Paste any news article or text for analysis
- **Country & Party Selection** — Choose from political parties across 12 countries worldwide
- **LLM-Powered Perspective Analysis** — Uses OpenAI to reinterpret articles through a party's ideological lens
- **Inline Annotations with Sentiment Coloring** — See highlighted passages with color-coded sentiment indicating positive, negative, or neutral framing

## Supported Countries & Parties

| Country | Parties |
|---------|---------|
| 🇺🇸 United States | Democratic Party · Republican Party · Libertarian Party · Green Party |
| 🇬🇧 United Kingdom | Conservative Party · Labour Party · Liberal Democrats · Reform UK · Scottish National Party |
| 🇨🇦 Canada | Liberal Party · Conservative Party · NDP · Bloc Québécois |
| 🇩🇪 Germany | CDU/CSU · SPD · Alliance 90/The Greens · FDP · AfD |
| 🇫🇷 France | Renaissance · National Rally · La France Insoumise · The Republicans · Europe Ecology – The Greens |
| 🇮🇳 India | BJP · Indian National Congress · Aam Aadmi Party |
| 🇧🇷 Brazil | Workers' Party (PT) · Liberal Party (PL) · PSDB |
| 🇦🇺 Australia | Australian Labor Party · Liberal Party · Australian Greens · One Nation |
| 🇯🇵 Japan | Liberal Democratic Party · Constitutional Democratic Party · Japan Innovation Party |
| 🇿🇦 South Africa | ANC · Democratic Alliance · Economic Freedom Fighters |
| 🇲🇽 Mexico | MORENA · National Action Party (PAN) · PRI |
| 🇰🇷 South Korea | People Power Party · Democratic Party of Korea |

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys)

### Installation

```bash
git clone https://github.com/nabeelf/bias-checker.git
cd bias-checker
npm install
```

### Configuration

Create a `.env.local` file in the project root and add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

You can also copy the provided example:

```bash
cp .env.example .env.local
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

## How It Works

1. **Paste an article** — Drop in the full text of any news article
2. **Select a country & party** — Pick a political party from one of 12 supported countries
3. **Click Analyze** — The app sends the article to OpenAI with context about the selected party's ideology
4. **See annotated results** — The original text is returned with inline annotations and color-coded sentiment highlights showing how the party might frame, emphasize, or downplay different parts of the article

## Disclaimer

This project is built for **educational purposes** — to help people understand how political bias shapes the way news is presented and consumed. It is not intended to promote, endorse, or legitimize any political party or viewpoint. The AI-generated perspectives are simulations, not endorsements.

## License

[MIT](LICENSE)
