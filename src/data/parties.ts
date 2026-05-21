export interface PoliticalParty {
  name: string;
  ideology: string;
  description: string;
}

export interface Country {
  name: string;
  code: string;
  parties: PoliticalParty[];
}

export const countries: Country[] = [
  {
    name: "United States",
    code: "US",
    parties: [
      {
        name: "Democratic Party",
        ideology: "Center-left / Progressive",
        description:
          "Supports social liberalism, progressive taxation, environmental regulation, healthcare reform, and civil rights expansion.",
      },
      {
        name: "Republican Party",
        ideology: "Center-right / Conservative",
        description:
          "Supports free market capitalism, lower taxes, deregulation, strong national defense, and traditional social values.",
      },
      {
        name: "Libertarian Party",
        ideology: "Libertarian",
        description:
          "Advocates for minimal government intervention in both personal and economic affairs, individual liberty, and free markets.",
      },
      {
        name: "Green Party",
        ideology: "Left / Environmentalist",
        description:
          "Focuses on environmentalism, social justice, nonviolence, and grassroots democracy.",
      },
    ],
  },
  {
    name: "United Kingdom",
    code: "GB",
    parties: [
      {
        name: "Conservative Party",
        ideology: "Center-right",
        description:
          "Supports free market economics, low taxation, personal responsibility, and traditional institutions.",
      },
      {
        name: "Labour Party",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports social democracy, workers' rights, public services investment, and reducing inequality.",
      },
      {
        name: "Liberal Democrats",
        ideology: "Centrist / Liberal",
        description:
          "Supports civil liberties, pro-European integration, electoral reform, and environmental sustainability.",
      },
      {
        name: "Reform UK",
        ideology: "Right-wing Populist",
        description:
          "Focuses on immigration reduction, Brexit, lower taxes, and reform of public institutions.",
      },
      {
        name: "Scottish National Party",
        ideology: "Center-left / Scottish Independence",
        description:
          "Advocates for Scottish independence, social democracy, and pro-European policies.",
      },
    ],
  },
  {
    name: "Canada",
    code: "CA",
    parties: [
      {
        name: "Liberal Party",
        ideology: "Center / Center-left",
        description:
          "Supports multiculturalism, social programs, environmental action, and progressive social policies.",
      },
      {
        name: "Conservative Party",
        ideology: "Center-right",
        description:
          "Supports fiscal conservatism, lower taxes, resource development, and law and order.",
      },
      {
        name: "New Democratic Party (NDP)",
        ideology: "Left / Social Democratic",
        description:
          "Advocates for workers' rights, universal healthcare expansion, environmental justice, and wealth redistribution.",
      },
      {
        name: "Bloc Québécois",
        ideology: "Center-left / Quebec Sovereignty",
        description:
          "Promotes Quebec sovereignty, French language protection, and progressive social policies.",
      },
    ],
  },
  {
    name: "Germany",
    code: "DE",
    parties: [
      {
        name: "CDU/CSU (Christian Democratic Union)",
        ideology: "Center-right / Christian Democratic",
        description:
          "Supports social market economy, European integration, Christian values, and fiscal responsibility.",
      },
      {
        name: "SPD (Social Democratic Party)",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports social justice, workers' rights, strong welfare state, and European cooperation.",
      },
      {
        name: "Alliance 90/The Greens",
        ideology: "Center-left / Green",
        description:
          "Focuses on environmental protection, climate action, social justice, and civil liberties.",
      },
      {
        name: "FDP (Free Democratic Party)",
        ideology: "Center / Liberal",
        description:
          "Advocates for free market economics, individual freedoms, digital innovation, and limited government.",
      },
      {
        name: "AfD (Alternative for Germany)",
        ideology: "Right-wing Populist",
        description:
          "Opposes immigration, EU centralization, and supports German national identity and traditional values.",
      },
    ],
  },
  {
    name: "France",
    code: "FR",
    parties: [
      {
        name: "Renaissance (La République En Marche)",
        ideology: "Centrist / Liberal",
        description:
          "Supports pro-European integration, economic liberalism, modernization, and progressive social policies.",
      },
      {
        name: "National Rally (Rassemblement National)",
        ideology: "Right-wing Populist / Nationalist",
        description:
          "Focuses on immigration restriction, national sovereignty, protectionism, and law and order.",
      },
      {
        name: "La France Insoumise",
        ideology: "Left-wing / Democratic Socialist",
        description:
          "Advocates for wealth redistribution, ecological planning, workers' rights, and anti-austerity.",
      },
      {
        name: "The Republicans (Les Républicains)",
        ideology: "Center-right / Gaullist",
        description:
          "Supports fiscal conservatism, strong state authority, and traditional French values.",
      },
      {
        name: "Europe Ecology – The Greens",
        ideology: "Center-left / Green",
        description:
          "Focuses on ecological transition, social justice, and participatory democracy.",
      },
    ],
  },
  {
    name: "India",
    code: "IN",
    parties: [
      {
        name: "Bharatiya Janata Party (BJP)",
        ideology: "Right-wing / Hindu Nationalist",
        description:
          "Supports Hindu nationalism, economic liberalization, strong national defense, and cultural conservatism.",
      },
      {
        name: "Indian National Congress (INC)",
        ideology: "Center-left / Social Liberal",
        description:
          "Supports secularism, social justice, welfare programs, and inclusive economic growth.",
      },
      {
        name: "Aam Aadmi Party (AAP)",
        ideology: "Center / Anti-corruption",
        description:
          "Focuses on anti-corruption, transparency, public education, and healthcare reform.",
      },
    ],
  },
  {
    name: "Brazil",
    code: "BR",
    parties: [
      {
        name: "Workers' Party (PT)",
        ideology: "Left / Social Democratic",
        description:
          "Supports social welfare programs, workers' rights, land reform, and poverty reduction.",
      },
      {
        name: "Liberal Party (PL)",
        ideology: "Right-wing / Conservative",
        description:
          "Supports economic liberalism, conservative social values, gun rights, and deregulation.",
      },
      {
        name: "Brazilian Social Democracy Party (PSDB)",
        ideology: "Center / Social Liberal",
        description:
          "Supports market-oriented reforms, social programs, and institutional modernization.",
      },
    ],
  },
  {
    name: "Australia",
    code: "AU",
    parties: [
      {
        name: "Australian Labor Party",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports workers' rights, public healthcare, education investment, and climate action.",
      },
      {
        name: "Liberal Party of Australia",
        ideology: "Center-right / Liberal Conservative",
        description:
          "Supports free enterprise, individual liberty, small government, and strong national security.",
      },
      {
        name: "Australian Greens",
        ideology: "Left / Green",
        description:
          "Focuses on environmental sustainability, social justice, peace, and grassroots democracy.",
      },
      {
        name: "One Nation",
        ideology: "Right-wing Populist",
        description:
          "Focuses on immigration reduction, national sovereignty, and anti-globalization.",
      },
    ],
  },
  {
    name: "Japan",
    code: "JP",
    parties: [
      {
        name: "Liberal Democratic Party (LDP)",
        ideology: "Center-right / Conservative",
        description:
          "Supports pro-business policies, constitutional revision, strong US alliance, and traditional values.",
      },
      {
        name: "Constitutional Democratic Party",
        ideology: "Center-left / Social Liberal",
        description:
          "Supports constitutionalism, pacifism, social welfare, and civil liberties.",
      },
      {
        name: "Japan Innovation Party",
        ideology: "Center-right / Neoliberal",
        description:
          "Advocates for administrative reform, deregulation, and decentralization.",
      },
    ],
  },
  {
    name: "South Africa",
    code: "ZA",
    parties: [
      {
        name: "African National Congress (ANC)",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports social democracy, Black empowerment, and economic transformation.",
      },
      {
        name: "Democratic Alliance (DA)",
        ideology: "Center / Liberal",
        description:
          "Supports constitutional democracy, free market economy, and non-racialism.",
      },
      {
        name: "Economic Freedom Fighters (EFF)",
        ideology: "Left-wing / Radical",
        description:
          "Advocates for land expropriation, nationalization of key industries, and radical economic transformation.",
      },
    ],
  },
  {
    name: "Mexico",
    code: "MX",
    parties: [
      {
        name: "MORENA",
        ideology: "Left / Progressive Nationalist",
        description:
          "Supports anti-corruption, social programs for the poor, national sovereignty, and state-led development.",
      },
      {
        name: "National Action Party (PAN)",
        ideology: "Center-right / Christian Democratic",
        description:
          "Supports free market economics, democratic governance, and Catholic social values.",
      },
      {
        name: "Institutional Revolutionary Party (PRI)",
        ideology: "Center / Big Tent",
        description:
          "Historically dominant party supporting pragmatic centrist policies and institutional governance.",
      },
    ],
  },
  {
    name: "South Korea",
    code: "KR",
    parties: [
      {
        name: "People Power Party",
        ideology: "Center-right / Conservative",
        description:
          "Supports free market economics, strong US-Korea alliance, and tough stance on North Korea.",
      },
      {
        name: "Democratic Party of Korea",
        ideology: "Center-left / Liberal",
        description:
          "Supports inter-Korean engagement, social welfare expansion, and progressive reforms.",
      },
    ],
  },
];
