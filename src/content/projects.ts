/**
 * Project content. Facts here come from the resume and the project repos;
 * keep numbers exact and sourced. Presentation lives in components/.
 */

export type Metric = { value: string; label: string };
export type Cta = { label: string; href: string };
export type Step = { label: string; detail?: string };

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  period: string;
  org?: string;
  orgUrl?: string;
  repo?: string;
  cta?: Cta;
  metrics?: Metric[];
  /** featured only: pill next to the period, e.g. "Flagship" */
  badge?: string;
  /** featured only: what I personally built, resume-style with numbers */
  highlights?: string[];
  /** featured only: a left-to-right system diagram */
  pipeline?: Step[];
  /** featured only: small print under the metrics */
  note?: string;
  /** featured only: which illustrated visual sits in the card's art panel */
  art?: "detection" | "runtime";
  /** gradient used for this project's colour flash (see globals.css .flash-*) */
  flash?: Flash;
};

export type Flash = "sunrise" | "lagoon" | "orchid" | "citrus" | "tide" | "ember";

/** Stable anchor id for a project, e.g. "what-can-i-cook". */
export const slug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const featuredProjects: Project[] = [
  {
    title: "What Can I Cook?",
    art: "detection",
    flash: "sunrise",
    subtitle: "Multimodal Recipe Generation: Fridge Photo to Recipes",
    badge: "In progress",
    period: "Sep 2026 — Present",
    org: "SDSU · 3-person team",
    repo: "https://github.com/jimmyyyly/Multimodal-Multilabel-and-Language-Models-for-Recipe-Generation-What-Can-I-Cook-",
    description:
      "Take a photo of your fridge and get recipes that use only what's in it. Stage 1 fine-tunes a DINOv3 vision transformer for multi-label ingredient recognition, trained on mosaics of single-item photos, with SigLIP 2 zero-shot covering non-produce items like eggs and milk. Stage 2 fine-tunes GPT-2 and Flan-T5 on RecipeNLG, generates 8 candidate recipes, and reranks them to keep the one that sticks closest to the detected ingredients.",
    pipeline: [
      { label: "Fridge photo" },
      { label: "Ingredient recognition", detail: "DINOv3 ViT-B/16 + SigLIP 2" },
      { label: "Recipe generation", detail: "GPT-2 / Flan-T5, best of 8" },
      { label: "Recipes", detail: "only what you have" },
    ],
    highlights: [
      "Lead data engineering: packed 160,731 VegFru images (16.6 GB across ~160K files) into 27 shards with a per-image manifest, cutting every session's data load from 45+ minutes to about 2, and converted the 2.1 GB, 2.23M-recipe RecipeNLG CSV into a 0.68 GB Parquet store.",
      "Lead model evaluation: froze the team's scoring rules and built a test set of 68 real fridge photos from 16 fridges, scoring every system on F1 and set IoU with bootstrap 95% confidence intervals resampled over whole fridges.",
      "Benchmark the fine-tuned models against ResNet-50 and zero-shot SigLIP 2 baselines for recognition, and against a retrieval baseline for generation, on ingredient coverage, hallucination rate, and BLEU/ROUGE.",
    ],
    tags: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "DINOv3",
      "GPT-2",
      "Flan-T5",
      "SigLIP 2",
      "Multimodal",
    ],
    metrics: [
      { value: "0.97 mAP", label: "DINOv3 on held-out mosaics (ResNet-50: 0.78)" },
      { value: "82%", label: "ingredient coverage, GPT-2 best of 8" },
      { value: "27% → 6.7%", label: "hallucinated ingredients vs. retrieval" },
      { value: "160K + 2.2M", label: "images + recipes in the pipeline" },
    ],
    note: "Early results on validation data. Final test evaluation in progress.",
  },
  {
    title: "Market Sentiment Analysis",
    art: "runtime",
    flash: "lagoon",
    subtitle: "Tenant & Location Scoring Engine for Commercial Real Estate",
    badge: "Flagship",
    period: "Jun — Aug 2026",
    org: "Realty Income",
    orgUrl: "https://www.realtyincome.com/",
    description:
      "A decision engine that grades net-lease tenants and properties on a 0 to 100 scale, split into a tenant financial-health sub-score and a location economic-health sub-score, each with a confidence rating for data completeness. A trade-area mode scores a property's full economic catchment with an equal-area geospatial buffer and spatial SQL.",
    highlights: [
      "Owned the scoring engine end to end: batched FinBERT sentiment inference over SEC filings and news RSS feeds, combined with FRED, Census ACS, and yfinance data in an MLflow-tracked Databricks pipeline.",
      "Cut end-to-end runtime 21×, from 848 to 40 seconds, after profiling traced the bottleneck to an lpad() call that blocked Parquet predicate pushdown on a 44 GB, 837K-row store.",
      "Reached 93% accuracy on Realty Income's portfolio, validated against predefined market sentiment labels.",
    ],
    tags: [
      "Python",
      "Databricks",
      "FinBERT",
      "MLflow",
      "Spark SQL",
      "Geospatial Analysis",
      "NLP",
    ],
    metrics: [
      { value: "21×", label: "faster: 848s → 40s per evaluation" },
      { value: "93%", label: "accuracy on the live portfolio" },
      { value: "837K", label: "rows · 44 GB offline store" },
      { value: "0–100", label: "composite score, 2 sub-scores" },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Failures at the Seam",
    metrics: [
      { value: "14", label: "pages" },
      { value: "4", label: "risk dimensions" },
      { value: "6", label: "authors" },
    ],
    flash: "orchid",
    subtitle: "A Socio-Technical Survey of LLM-Generated Code Risks",
    description:
      "A 14-page, six-author survey submitted to HICSS 2026 that maps the failure modes of LLM-generated code across 4 dimensions of Socio-Technical Systems theory: inherent model limitations, the human behaviors that trigger them, and the technical and societal consequences that follow. I authored the technical consequences section, covering bugs, API misuse, package hallucination and slopsquatting, insecure code, and performance issues, drawn from peer-reviewed work across ACM, IEEE, USENIX, and AAAI venues.",
    tags: [
      "Technical Writing",
      "LLMs",
      "Socio-Technical Systems",
      "Secure Code",
      "Research",
    ],
    period: "2026",
    org: "AI4Business, SDSU",
    orgUrl: "https://business.sdsu.edu/centers-institutes/ai4business",
    cta: {
      label: "Request the draft",
      href: "mailto:ryankle71@gmail.com?subject=Failures%20at%20the%20Seam%20%E2%80%94%20draft%20request",
    },
  },
  {
    title: "Malicious URL Detection",
    metrics: [
      { value: "0.92", label: "weighted F1" },
      { value: "128,224", label: "URLs classified" },
      { value: "4", label: "classes" },
    ],
    flash: "ember",
    subtitle: "Feed-Forward Neural Network Classifier",
    description:
      "An MLP neural network achieving 0.92 weighted F1-score on 128,224 URLs for 4-class classification, built with a full preprocessing pipeline using Shannon entropy, lexical features, and structural URL analysis.",
    tags: ["Python", "Neural Networks", "scikit-learn", "Feature Engineering", "Pandas"],
    period: "Aug — Dec 2025",
    repo: "https://github.com/ryannlle/MaliciousUrlDetection",
  },
  {
    title: "Benefit Hours Forecasting",
    metrics: [
      { value: "3.5M+", label: "records cleaned" },
      { value: "1,800", label: "employees forecast" },
      { value: "365-day", label: "horizon" },
    ],
    flash: "citrus",
    subtitle: "SARIMAX Time Series for SWCA",
    description:
      "Aggregated and cleaned 3.5M+ records of multi-year benefit hours, then maintained a Microsoft Fabric pipeline that runs every combination of employee demographics through isolated SARIMAX models, forecasting a 365-day horizon of vacation and sick-leave hours for 1,800 employees. Delivered as Power BI dashboards to 100+ stakeholders, including the C-suite, for workforce and revenue planning.",
    tags: ["Python", "SARIMAX", "Power BI", "Microsoft Fabric", "Data Pipelines"],
    period: "Jun — Aug 2025",
    org: "SWCA",
    orgUrl: "https://www.swca.com/",
  },
  {
    title: "Basketball AI Assistant",
    metrics: [
      { value: "2,000", label: "labeled image pairs" },
      { value: "YOLOv8", label: "detection + pose" },
    ],
    flash: "tide",
    subtitle: "Computer Vision for SDSU Athletics",
    description:
      "A YOLOv8 model trained on 2,000 labeled image pairs for player detection and pose estimation, enabling dribble counting and in-game event recognition for SDSU Men’s Basketball.",
    tags: ["Python", "YOLOv8", "PyTorch", "Computer Vision", "Pose Estimation"],
    period: "Mar — Jul 2025",
    repo: "https://github.com/ryannlle/SDSU_Basketball_AI_Project",
  },
  {
    title: "Movie Rental Dashboard",
    metrics: [
      { value: "11", label: "entities modeled" },
      { value: "20+", label: "optimized SQL queries" },
    ],
    flash: "orchid",
    subtitle: "Full-Stack Database & Reporting App",
    description:
      "An 11-entity relational database with a Flask web application for dynamic reporting, featuring 20+ optimized SQL queries and Jinja2 templates for interactive business insights.",
    tags: ["Python", "Flask", "SQL", "SQLite", "ER Modeling"],
    period: "Aug — Dec 2024",
    repo: "https://github.com/ryannlle/ReportingDashboard",
  },
];
