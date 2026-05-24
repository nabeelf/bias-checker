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
  {
    name: "Israel",
    code: "IL",
    parties: [
      {
        name: "Likud",
        ideology: "Right-wing / National Conservative",
        description:
          "Supports free market economics, Greater Israel, strong national security, and opposition to Palestinian statehood.",
      },
      {
        name: "Yesh Atid",
        ideology: "Centrist / Liberal",
        description:
          "Supports secularism, middle-class economics, two-state solution, and government reform.",
      },
      {
        name: "National Unity (Blue and White)",
        ideology: "Center / Big Tent",
        description:
          "Supports national consensus, strong defense, and pragmatic governance bridging left and right.",
      },
      {
        name: "Shas",
        ideology: "Religious / Ultra-Orthodox Sephardic",
        description:
          "Represents Sephardic and Mizrahi ultra-Orthodox interests, supports welfare for religious communities and traditional values.",
      },
      {
        name: "Religious Zionism",
        ideology: "Far-right / Religious Nationalist",
        description:
          "Supports Jewish settlement expansion, annexation of the West Bank, and strong religious identity in governance.",
      },
      {
        name: "Labor Party",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports the two-state solution, social welfare, workers' rights, and secular governance.",
      },
    ],
  },
  {
    name: "Palestine",
    code: "PS",
    parties: [
      {
        name: "Fatah",
        ideology: "Center-left / Palestinian Nationalist",
        description:
          "Supports Palestinian statehood through negotiation, secular governance, and the two-state solution.",
      },
      {
        name: "Hamas",
        ideology: "Right-wing / Islamist",
        description:
          "Supports Islamic governance, armed resistance, and rejects recognition of Israel in its original charter.",
      },
      {
        name: "Palestinian People's Party (PPP)",
        ideology: "Left-wing / Communist",
        description:
          "Supports socialism, workers' rights, secular governance, and peaceful resolution of the conflict.",
      },
      {
        name: "Popular Front for the Liberation of Palestine (PFLP)",
        ideology: "Far-left / Marxist-Leninist",
        description:
          "Supports armed resistance, Marxist-Leninist ideology, and pan-Arab solidarity.",
      },
    ],
  },
  {
    name: "Pakistan",
    code: "PK",
    parties: [
      {
        name: "Pakistan Tehreek-e-Insaf (PTI)",
        ideology: "Center-right / Populist",
        description:
          "Supports anti-corruption, judicial independence, Islamic welfare state, and an independent foreign policy.",
      },
      {
        name: "Pakistan Muslim League-Nawaz (PML-N)",
        ideology: "Center-right / Conservative",
        description:
          "Supports infrastructure development, business-friendly policies, and strong ties with China and Saudi Arabia.",
      },
      {
        name: "Pakistan Peoples Party (PPP)",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports social welfare, workers' rights, land reform, and progressive social policies.",
      },
      {
        name: "Jamaat-e-Islami",
        ideology: "Right-wing / Islamist",
        description:
          "Supports implementation of Islamic law, social conservatism, and anti-Western foreign policy.",
      },
    ],
  },
  {
    name: "Iran",
    code: "IR",
    parties: [
      {
        name: "Principlists (Conservatives)",
        ideology: "Right-wing / Islamic Conservative",
        description:
          "Supports strict adherence to Islamic Revolution principles, anti-Western foreign policy, and state-controlled economy.",
      },
      {
        name: "Reformists",
        ideology: "Center-left / Islamic Reformist",
        description:
          "Supports political liberalization, civil liberties expansion, diplomatic engagement with the West, and social freedoms.",
      },
      {
        name: "Moderates",
        ideology: "Centrist / Pragmatic",
        description:
          "Supports balanced approach between conservative and reformist positions, economic modernization, and diplomatic engagement.",
      },
    ],
  },
  {
    name: "China",
    code: "CN",
    parties: [
      {
        name: "Chinese Communist Party (CCP)",
        ideology: "Left / Marxist-Leninist / Socialist",
        description:
          "The sole ruling party. Supports socialism with Chinese characteristics, state-led development, national reunification, and one-party governance.",
      },
      {
        name: "CCP — Reform Wing",
        ideology: "Center-left / Market Reform",
        description:
          "Internal faction supporting market liberalization, private sector growth, and gradual political opening within party framework.",
      },
      {
        name: "CCP — Nationalist Wing",
        ideology: "Right / Nationalist",
        description:
          "Internal faction emphasizing national strength, military modernization, assertive foreign policy, and ideological purity.",
      },
    ],
  },
  {
    name: "Russia",
    code: "RU",
    parties: [
      {
        name: "United Russia",
        ideology: "Center-right / Russian Conservative",
        description:
          "The dominant ruling party. Supports strong central authority, Russian national interests, state capitalism, and traditional values.",
      },
      {
        name: "Communist Party of the Russian Federation (CPRF)",
        ideology: "Left-wing / Communist",
        description:
          "Supports nationalization of key industries, Soviet-era nostalgia, social welfare, and anti-Western foreign policy.",
      },
      {
        name: "Liberal Democratic Party of Russia (LDPR)",
        ideology: "Far-right / Ultranationalist",
        description:
          "Supports Russian expansionism, strong military, nationalist rhetoric, and populist economic policies.",
      },
      {
        name: "A Just Russia",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports social justice, welfare state expansion, and moderate opposition within the system.",
      },
    ],
  },
  {
    name: "Saudi Arabia",
    code: "SA",
    parties: [
      {
        name: "Reformist / Vision 2030 Faction",
        ideology: "Centrist / Modernizing Authoritarian",
        description:
          "Supports economic diversification, social modernization, entertainment sector growth, and reduced oil dependency under Vision 2030.",
      },
      {
        name: "Conservative / Religious Establishment",
        ideology: "Right-wing / Islamic Conservative",
        description:
          "Supports traditional Wahhabi religious values, Islamic governance principles, and resistance to rapid social liberalization.",
      },
      {
        name: "Nationalist / Security Faction",
        ideology: "Right-wing / Nationalist",
        description:
          "Supports assertive regional foreign policy, military strength, counter-terrorism, and Saudi leadership in the Arab world.",
      },
    ],
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    parties: [
      {
        name: "Modernization / Economic Liberalization Faction",
        ideology: "Centrist / Technocratic",
        description:
          "Supports economic diversification, foreign investment, technology adoption, and positioning UAE as a global business hub.",
      },
      {
        name: "Traditional / Tribal Faction",
        ideology: "Center-right / Conservative",
        description:
          "Supports preservation of Emirati culture, tribal governance traditions, and measured pace of social change.",
      },
      {
        name: "Security / Regional Power Faction",
        ideology: "Right-wing / Interventionist",
        description:
          "Supports assertive foreign policy, military modernization, counter-Islamist stance, and regional influence projection.",
      },
    ],
  },
  {
    name: "Jordan",
    code: "JO",
    parties: [
      {
        name: "Islamic Action Front (IAF)",
        ideology: "Center-right / Islamist",
        description:
          "The political arm of the Muslim Brotherhood in Jordan. Supports Islamic governance, social conservatism, and Palestinian rights.",
      },
      {
        name: "National Current Party",
        ideology: "Center / Loyalist",
        description:
          "Supports the Hashemite monarchy, gradual reform, economic development, and stability.",
      },
      {
        name: "Jordanian Democratic People's Party (HASHD)",
        ideology: "Left-wing / Social Democratic",
        description:
          "Supports secularism, workers' rights, democratic reform, and Palestinian solidarity.",
      },
    ],
  },
  {
    name: "Turkey",
    code: "TR",
    parties: [
      {
        name: "Justice and Development Party (AKP)",
        ideology: "Right-wing / Islamic Conservative",
        description:
          "Supports Islamic democratic values, neo-Ottoman foreign policy, strong presidential system, and economic development.",
      },
      {
        name: "Republican People's Party (CHP)",
        ideology: "Center-left / Social Democratic / Kemalist",
        description:
          "Supports secularism, Atatürk's reforms, social democracy, pro-Western orientation, and parliamentary system.",
      },
      {
        name: "Peoples' Democratic Party (HDP)",
        ideology: "Left-wing / Pro-Kurdish",
        description:
          "Supports Kurdish rights, minority protections, gender equality, and democratic autonomy.",
      },
      {
        name: "Nationalist Movement Party (MHP)",
        ideology: "Far-right / Turkish Nationalist",
        description:
          "Supports Turkish nationalism, strong military, opposition to Kurdish autonomy, and pan-Turkism.",
      },
    ],
  },
  {
    name: "Egypt",
    code: "EG",
    parties: [
      {
        name: "Nation's Future Party",
        ideology: "Center / Pro-Government",
        description:
          "Supports the current military-backed government, economic reform, stability, and counter-terrorism.",
      },
      {
        name: "Free Egyptians Party",
        ideology: "Center-right / Liberal",
        description:
          "Supports free market economics, secularism, civil liberties, and integration with the global economy.",
      },
      {
        name: "Al-Nour Party",
        ideology: "Right-wing / Salafist",
        description:
          "Supports strict Islamic law implementation, social conservatism, and religious governance.",
      },
    ],
  },
  {
    name: "Indonesia",
    code: "ID",
    parties: [
      {
        name: "PDI-P (Indonesian Democratic Party of Struggle)",
        ideology: "Center-left / Nationalist",
        description:
          "Supports Pancasila ideology, social welfare, national sovereignty, and pluralism.",
      },
      {
        name: "Gerindra (Great Indonesia Movement Party)",
        ideology: "Center-right / Nationalist",
        description:
          "Supports strong defense, economic nationalism, food self-sufficiency, and populist policies.",
      },
      {
        name: "PKS (Prosperous Justice Party)",
        ideology: "Center-right / Islamic",
        description:
          "Supports Islamic values in governance, anti-corruption, social welfare, and moral conservatism.",
      },
    ],
  },
  {
    name: "Nigeria",
    code: "NG",
    parties: [
      {
        name: "All Progressives Congress (APC)",
        ideology: "Center-left / Progressive",
        description:
          "Supports anti-corruption, economic reform, social investment, and democratic governance.",
      },
      {
        name: "Peoples Democratic Party (PDP)",
        ideology: "Center-right / Big Tent",
        description:
          "Supports national unity, federal character, free market economics, and broad coalition governance.",
      },
      {
        name: "Labour Party",
        ideology: "Center-left / Social Democratic",
        description:
          "Supports workers' rights, youth empowerment, restructuring, and transparency in governance.",
      },
    ],
  },
];
