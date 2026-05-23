export interface FactChecker {
  name: string;
  domain: string;
  description: string;
  logo?: string;
}

export const factCheckers: FactChecker[] = [
  {
    name: "PolitiFact",
    domain: "politifact.com",
    description:
      "Pulitzer Prize-winning fact-checking site run by the Poynter Institute. Rates claims on a Truth-O-Meter scale from True to Pants on Fire.",
  },
  {
    name: "Snopes",
    domain: "snopes.com",
    description:
      "One of the oldest and most comprehensive fact-checking sites. Covers politics, science, urban legends, and viral claims.",
  },
  {
    name: "FactCheck.org",
    domain: "factcheck.org",
    description:
      "Non-partisan project of the Annenberg Public Policy Center. Monitors factual accuracy of U.S. political claims.",
  },
  {
    name: "AP Fact Check",
    domain: "apnews.com/hub/ap-fact-check",
    description:
      "Associated Press fact-checking hub. Verifies claims by public figures and viral content with global coverage.",
  },
  {
    name: "Reuters Fact Check",
    domain: "reuters.com/fact-check",
    description:
      "Reuters news agency fact-checking division. Investigates viral claims, manipulated media, and political statements worldwide.",
  },
  {
    name: "Full Fact",
    domain: "fullfact.org",
    description:
      "UK's independent fact-checking charity. Checks claims made by politicians, public institutions, and in the media.",
  },
  {
    name: "The Dispatch Fact Check",
    domain: "thedispatch.com/fact-check",
    description:
      "Center-right media outlet's fact-checking vertical. Focuses on U.S. political claims with detailed sourcing.",
  },
  {
    name: "Africa Check",
    domain: "africacheck.org",
    description:
      "Non-partisan fact-checking organization focused on promoting accuracy in public debate across Africa.",
  },
];
