export type Experience = {
  role: string;
  company: string;
  period: string;
  /** Shown as a highlighted card (current positions). */
  current?: boolean;
  description: string[];
  link?: string;
};

export const experiences: Experience[] = [
  {
    role: "AI4Business Lab Coordinator, Research Assistant & Teaching Assistant",
    company: "SDSU Research Foundation",
    period: "Jan 2026 – Present",
    current: true,
    link: "https://business.sdsu.edu/centers-institutes/ai4business",
    description: [
      "Co-authored “Failures at the Seam,” a 14-page socio-technical survey of LLM-generated code risks across 4 dimensions, submitted to HICSS 2026. Authored the section on technical failure modes: bugs, API misuse, package hallucination and slopsquatting, insecure code, and performance issues.",
      "Contributing to AgentCode and HPC-Eval, multi-agent LLM frameworks for detecting hallucinations in AI-generated code and benchmarking HPC coding tasks.",
      "Supporting lab operations by reviewing peer research papers, contacting 1,000+ sponsorship leads weekly, conducting interviews, and drafting monthly newsletters.",
      "Grading, preparing course materials, and providing academic support for 36 students across 2 sections of MIS515.",
    ],
  },
  {
    role: "Secretary",
    company: "AI For All, San Diego State University",
    period: "Aug 2026 – Present",
    current: true,
    link: "https://www.linkedin.com/company/sdsuaiforall/",
    description: [
      "Officer for a new AI-focused student organization at San Diego State.",
    ],
  },
  {
    role: "Applied Machine Learning Intern",
    company: "Realty Income",
    period: "Jun – Aug 2026",
    link: "https://www.realtyincome.com/",
    description: [
      "Owned a 0–100 tenant and property scoring engine on Databricks (batched FinBERT over SEC filings and news, plus FRED, Census ACS, and yfinance); cut its runtime 21×, from 848 to 40 seconds, and reached 93% accuracy against the portfolio's market sentiment labels.",
      "Pitched a 7-Eleven acquisition under Realty Income's triple-net lease framework, evaluating business risk, location risk, and fungibility on Census GIS data, comps, and C-store economics to project a risk-adjusted, asset-level IRR of 7.14%.",
      "Identified electrical equipment manufacturing as an emerging sale-leaseback industry and delivered the investment thesis, built on an Excel scenario analysis, to 5 C-suite executives.",
      "Worked across the Predictive Analytics, Private Fund, and Portfolio Management teams to define the scoring methodology, feature variables, and deployment architecture for a new tenant and property risk assessment tool.",
    ],
  },
  {
    role: "Business Data Solutions Architect Intern",
    company: "SWCA Environmental Consultants",
    period: "Jun – Aug 2025",
    link: "https://www.swca.com/",
    description: [
      "Trained iterations of SARIMAX time series models to forecast a 365-day horizon of benefit hours for 1,800 employees from 3.5M+ historical records, trends, and regressive variables.",
      "Partnered with stakeholders across 4 business units to define requirements and track benchmarks in Microsoft Azure.",
      "Delivered interactive Power BI dashboards to 100+ stakeholders, including C-suite executives, for workforce planning, benefit allocation, and revenue forecasting.",
    ],
  },
];
