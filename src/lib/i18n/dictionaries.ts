import "server-only";
import type { Locale } from "./config";

export type Dictionary = {
  footer: { line1: string; line2: string; network: string; featured: string };
  amazon: {
    heading: string;
    disclaimer: string;
    books: string;
    phrasebook: string;
    gear: string;
  };
  legal: {
    privacy: string;
    cookies: string;
    terms: string;
    about: string;
    contact: string;
    methodology: string;
    lastUpdated: string;
  };
  cookie: {
    message: string;
    accept: string;
    decline: string;
    more: string;
  };
  home: {
    eyebrow: string;
    titlePre: string;
    titleEmph: string;
    titlePost: string;
    subtitle: string;
    tagline: string; // {n}
    stats: { cities: string; countries: string; rankings: string; languages: string };
    why: {
      title: string;
      lead: string;
      p1t: string; p1d: string;
      p2t: string; p2d: string;
      p3t: string; p3d: string;
    };
    from: string;
    to: string;
    searchPlaceholder: string;
    compareBtn: string;
    popularTitle: string;
    popularSub: string;
    trust: string;
    ledBy: string; // {city}
    personasTitle: string;
    collectionsSub: string;
    browseTitle: string;
    browseSub: string;
  };
  continents: {
    northAmerica: string;
    europe: string;
    asia: string;
    oceania: string;
    southAmerica: string;
  };
  country: {
    heading: string; // {country}
    metaTitle: string; // {country}
    subtitle: string; // {n} {country}
    metaDesc: string; // {country} {n}
    citiesTitle: string; // {country}
    verdictLead: string; // {country} {index} {pct} {word}
    verdictSpread: string; // {cheap} {expensive}
    verdictStats: string; // {rent} {tax}
    verdictSalary: string; // {salary}
    capital: string;
  };
  countriesIndex: {
    title: string;
    subtitle: string;
    linkTitle: string;
    popularComparisons: string;
  };
  compareCountries: {
    breadcrumb: string;
    title: string; // {a} {b}
    subtitle: string; // {a} {b}
    compareWith: string; // {country}
    related: string;
    titleVerdict: string; // {cheap} {pricey} {pct}
    descVerdict: string; // {cheap} {pricey} {pct} {il} {ih} {tc} {tp}
    answerLead: string; // {cheap} {pricey} {pct} {il} {ih}
    citiesIn: string; // {country}
  };
  guides: {
    nav: string;
    title: string;
    subtitle: string;
    metaDesc: string;
    readTime: string; // {n}
    by: string;
    role: string;
    disclaimer: string; // {site}
  };
  calculators: {
    nav: string;
    title: string;
    subtitle: string;
    metaDesc: string;
    sponsored: string;
    sponsoredBadge: string;
    /** Heading above cross-links between personal-loan amount presets. */
    otherLoanAmounts: string;
  };
  finder: {
    nav: string;
    title: string;
    subtitle: string; // {n}
    metaTitle: string;
    metaDescription: string; // {n}
    prioritiesTitle: string;
    filtersTitle: string;
    weight: { off: string; low: string; med: string; high: string };
    axis: {
      cost: string;
      safety: string;
      healthcare: string;
      air: string;
      climate: string;
      walk: string;
      transit: string;
      internet: string;
      english: string;
      family: string;
    };
    region: string;
    regionAny: string;
    maxRent: string;
    maxRentAny: string;
    englishMin: string;
    englishAny: string;
    englishModerate: string;
    englishHigh: string;
    presets: string;
    preset: {
      balanced: string;
      nomad: string;
      family: string;
      retiree: string;
      student: string;
      budget: string;
    };
    resultsTitle: string;
    resultsSub: string; // {n}
    match: string;
    noResults: string;
    reset: string;
    copyLink: string;
    copied: string;
    viewCity: string; // {city}
    disclaimer: string;
    faqQ1: string;
    faqA1: string;
    faqQ2: string;
    faqA2: string;
    faqQ3: string;
    faqA3: string;
  };
  mytrip: {
    headline: string;
    sub: string;
    cta: string;
  };
  currency: {
    title: string; // {city}
    compareTitle: string; // {a} {b}
    rentCentre: string;
    rentOutside: string;
    meal: string;
    transit: string;
    utilities: string;
    note: string; // {date}
    label: string;
  };
  compare: {
    breadcrumb: string;
    subtitle: string;
    vs: string;
    salaryLabel: string; // {city}
    perYear: string;
    needLine: string; // {city}
    overallResult: string; // {city} {pct} {word}
    cheaper: string;
    moreExpensive: string;
    breakdownTitle: string; // {b} {a}
    medianRent: string;
    perMonth: string;
    overviewLink: string; // {city}
    moreFrom: string; // {city}
    flightsCta: string; // {a} {b}
    radarTitle: string; // {a} {b}
    verdictLead: string; // {a} {b} {pct} {word}
    verdictRent: string; // {rb} {ra}
    verdictSalary: string; // {sb} {sa}
    verdictTaxDiff: string; // {tb} {ta}
    verdictTaxSame: string; // {ta}
    disclaimer: string;
  };
  city: {
    breadcrumb: string;
    subtitle: string; // {location} {index}
    overallIndex: string;
    aboveAvg: string; // {n}
    belowAvg: string; // {n}
    medianRent: string;
    metroGrossRent: string;
    perMonth: string;
    breakdownTitle: string;
    indexLegend: string;
    plainBelow: string; // {city} {pct} {rent}
    plainAbove: string; // {city} {pct} {rent}
    compareWith: string; // {city}
    rankedIn: string;
    deepDiveTitle: string; // {city} — editorial "what to know" section (priority cities)
    flightSearch: string;
    disclaimer: string;
  };
  categories: {
    housing: string;
    food: string;
    transport: string;
    utilities: string;
    healthcare: string;
    goods: string;
  };
  toolkit: {
    title: string; // {city}
    intro: string;
    cat: {
      flights: string;
      cars: string;
      scooter: string;
      transfer: string;
      hotel: string;
      tours: string;
      insurance: string;
      esim: string;
      luggage: string;
      compensation: string;
      parking: string;
      housing: string;
      money: string;
      other: string;
    };
  };
  facts: {
    title: string; // {city}
    intro: string; // {city}
    currency: string;
    languages: string;
    timezone: string;
    power: string;
    driving: string;
    left: string;
    right: string;
    tapWater: string;
    safe: string;
    notSafe: string;
    internet: string;
    english: string;
    safety: string;
    climate: string;
    climateValue: string; // {jan} {jul}
    sunnyDays: string; // {n}
    neighborhoods: string;
    englishLevel: { low: string; moderate: string; high: string; native: string };
  };
  carFree: {
    title: string; // {city}
    score: string;
    walk: string;
    transit: string;
    verdictEasy: string; // {city} {score}
    verdictDoable: string; // {city} {score}
    verdictMixed: string; // {city} {score}
    verdictCarNeeded: string; // {city} {score}
    transportBelow: string; // {city} {pct} {index}
    transportAbove: string; // {city} {pct} {index}
    transportEqual: string; // {city} {index}
    rank: string; // {city} {rank} {n}
    rankLink: string;
    note: string;
  };
  affordability: {
    title: string; // {city}
    verdictVeryExpensive: string; // {city} {index} {pct}
    verdictExpensive: string; // {city} {index} {pct}
    verdictModerate: string; // {city} {index} {pct}
    verdictAffordable: string; // {city} {index} {pct}
    verdictCheap: string; // {city} {index} {pct}
    rank: string; // {city} {rank} {n} {cheaper}
    budgetTitle: string; // {city}
    personaSolo: string;
    personaCouple: string;
    personaFamily: string;
    personaSoloNote: string;
    personaCoupleNote: string;
    personaFamilyNote: string;
    rowHeader: string;
    rowRent: string;
    rowFood: string;
    rowTransport: string;
    rowUtilities: string;
    rowHealthcare: string;
    rowGoods: string;
    rowTotal: string;
    note: string;
  };
  breadcrumbHome: string;
  methodologyLink: string; // "How we calculate these figures" — links to /methodology
  feedback: {
    open: string; // aria-label for the floating button
    support: string;
    report: string;
    mailSubject: string;
    mailBodyHint: string;
  };
  support: {
    nav: string;
    title: string;
    intro: string;
    cryptoTitle: string;
    networkWarn: string;
    scanHint: string;
    copy: string;
    copied: string;
    whereTitle: string;
    whereBody: string;
    disclaimersTitle: string;
    disc1: string;
    disc2: string;
    disc3: string;
    disc4: string;
    freeTitle: string;
    freeIntro: string;
    shareText: string;
    shareX: string;
    shareReddit: string;
    copyLink: string;
    linkCopied: string;
    star: string;
    linkTitle: string;
    linkBody: string;
    copySnippet: string;
    snippetCopied: string;
    metaDescription: string;
  };
  faq: {
    title: string;
    cityCostQ: string; // {city}
    cityCostA: string; // {city} {index} {pct} {word} {rent}
    cityLivingQ: string; // {city}
    cityLivingA: string; // {city} {index} {pct} {word} {rent}
    cityRentQ: string; // {city}
    cityRentA: string; // {rentCentre} {rentOutside}
    cityTaxQ: string; // {country}
    cityTaxA: string; // {country} {incomeTax} {vat}
    cityClimateQ: string; // {city}
    cityClimateA: string; // {city} {jan} {jul} {sunny}
    citySafetyQ: string; // {city}
    citySafetyA: string; // {city} {safety}
    cityCarQ: string; // {city}
    cityCarA: string; // {city} {score} {walk} {transit}
    cityExpensiveQ: string; // {city}
    cityExpensiveA: string; // {city} {index} {pct} {word} {rank} {n} {solo} {family}
    cmpMoveQ: string; // {a} {b}
    cmpMoveA: string; // {a} {b} {pct} {word} {ia} {ib}
    cmpCheaperQ: string; // {a} {b}
    cmpCheaperA: string; // {a} {b} {pct} {word} {ia} {ib}
    cmpExpensiveQ: string; // {a} {b}
    cmpExpensiveA: string; // {high} {low} {pct} {iHigh} {iLow}
    cmpRentQ: string; // {a} {b}
    cmpRentA: string; // {low} {high} {lowRent} {highRent}
    cmpSalaryQ: string; // {a} {b}
    cmpSalaryA: string; // {a} {b} {salary} {equivalent}
    cmpTaxQ: string; // {a} {b}
    cmpTaxADiff: string; // {lowCountry} {lowRate} {highRate} {highCountry}
    cmpTaxASame: string; // {country} {rate}
    cmpCountryCheaperQ: string; // {cheap} {pricey}
    cmpCountryCheaperA: string; // {cheap} {pricey} {pct} {il} {ih}
    cmpCountryReverseQ: string; // {cheap} {pricey}
    cmpCountryReverseA: string; // {cheap} {pricey} {up} {il} {ih}
    cmpTaxMoreQ: string; // {a} {b}
    cmpTaxLine: string; // {label} {va} {a} {vb} {b}
    taxLabelIncome: string;
    taxLabelVat: string;
    taxLabelSocial: string;
    countryCostQ: string; // {country}
    countryCostA: string; // {country} {rent} {n} {cheap} {expensive} {index} {pct} {word}
    countryCheaperQ: string; // {country}
    countryCheaperYesA: string; // {country} {pct} {index}
    countryCheaperNoA: string; // {country} {pct} {index}
    countrySalaryQ: string; // {country}
    countrySalaryA: string; // {country} {eq} {index}
  };
  collections: {
    homeTitle: string;
    rank: string;
    flightsCta: string;
    intro: string; // {n} {metric} {top1} {v1} {top2} {top3}
    metaDesc: string; // {title} {n} {metric} {top1} {v1} {top2} {top3}
    titleInRegion: string; // {title} {region}
    byRegion: string;
    regionIntro: string; // {title} {region} {n} {metric} {top1} {v1} {top2} {top3}
    regionMetaDesc: string; // {title} {region} {n} {metric} {top1} {v1} {top2} {top3}
    faqTopQ: string;
    faqTopA: string; // {top1} {v1} {top2} {top3} {n}
    faqMethodQ: string;
    faqMethodA: string; // {n} {metric}
    faqCompareQ: string;
    faqCompareA: string;
    /** Long-form explainer shown only on the walkability hub. */
    walkableExplainer: string[];
    cheapest: { title: string; description: string; metric: string };
    mostExpensive: { title: string; description: string; metric: string };
    lowTax: { title: string; description: string; metric: string };
    safest: { title: string; description: string; metric: string };
    sunniest: { title: string; description: string; metric: string };
    nomad: { title: string; description: string; metric: string };
    bestInternet: { title: string; description: string; metric: string };
    bestTransit: { title: string; description: string; metric: string };
    bestHealthcare: { title: string; description: string; metric: string };
    cleanestAir: { title: string; description: string; metric: string };
    walkable: { title: string; description: string; metric: string };
    forFamilies: { title: string; description: string; metric: string };
    forRetirees: { title: string; description: string; metric: string };
    forStudents: { title: string; description: string; metric: string };
  };
  data: {
    fullComparison: string;
    comingSoon: string;
    updated: string;
    sources: string;
    officialMark: string;
    officialLegend: string;
    groups: {
      cost: string;
      housing: string;
      money: string;
      taxes: string;
      economy: string;
      work: string;
      quality: string;
      climate: string;
      connectivity: string;
    };
    metricLabels: Record<string, string>;
    sections: {
      prices: string;
      housing: string;
      taxes: string;
      visas: string;
      relocation: string;
      referral: string;
      quality: string;
      living: string;
      about: string;
    };
    referralTypes: {
      rent: string;
      buy: string;
      sell: string;
      flights: string;
      insurance: string;
      sim: string;
      coworking: string;
      movers: string;
      bank: string;
      jobs: string;
      other: string;
    };
  };
  meta: {
    homeTitle: string;
    titleTemplate: string; // {page}
    homeDescription: string;
    compareTitle: string; // {a} {b}
    compareDescription: string; // {aName} {bName}
    cityTitle: string; // {city}
    cityDescription: string; // {location} {index} {rent}
  };
};

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default as Dictionary),
  de: () => import("./dictionaries/de.json").then((m) => m.default as Dictionary),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default as Dictionary),
  es: () => import("./dictionaries/es.json").then((m) => m.default as Dictionary),
  pt: () => import("./dictionaries/pt.json").then((m) => m.default as Dictionary),
};

export const getDictionary = (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();

/** Replace {key} placeholders in a template string. */
export function fill(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    k in vars ? String(vars[k]) : `{${k}}`,
  );
}
