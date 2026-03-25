export const PAGES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
];

export const SKILLS_DATA = [
  {
    category: "AI & ML",
    skills: ["RAG Pipelines", "LLM Fine-Tuning", "Prompt Engineering", "Neural Networks", "Embeddings", "Web Scraping"],
  },
  {
    category: "Data Engineering",
    skills: ["Apache Spark", "Apache Logstash", "ETL/ELT Pipelines", "Streaming", "Elasticsearch", "Kibana"],
  },
  {
    category: "Cloud & Infra",
    skills: ["GCP", "AWS", "BigQuery", "Docker", "DBOS", "REST APIs"],
  },
  {
    category: "Languages",
    skills: ["Python", "SQL", "R", "JavaScript", "TypeScript", "Bash"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Pinecone", "ChromaDB", "MySQL", "SQLite"],
  },
  {
    category: "Visualization",
    skills: ["Plotly", "PowerBI", "Tableau", "Matplotlib", "leaflet.js", "Seaborn"],
  },
];

export const EXPERIENCE = [
  {
    role: "Machine Learning Research Assistant",
    company: "Michigan Technological University",
    period: "Jul 2025 — Present",
    location: "Remote",
    highlights: [
      "Ontario Energy: Engineered data pipeline for Ontario energy demand forecasting. Web scraped 140k records since 2002, and constantly updates every week. Built dashboard with Plotly to understand influencing factors.",
      "Neural Network Optimization: Recreated The Lottery Ticket Hypothesis (J. Frankle et al., 2019), found networks as small as 296 parameters out of 62.2K parameters with accuracy of 94.23% performed on the MNIST digits classification. Currently performing statistical analysis on model weights achieved through this process, to determine these winning weights at initialization.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    company: "Michigan Technological University",
    period: "Dec 2023 — Apr 2025",
    location: "Houghton, MI",
    highlights: [
      "DRIFT Project (DOE-Funded): Architected and implemented an end-to-end ETL pipeline for large-scale transportation data. Web scraped, processed, and analyzed over 5TB of structured data (railroad coordinates, warehouse locations, port data, traffic metrics, gasoline prices) using Pandas batch processing and stored it in Elasticsearch.",
      "Real-Time Vessel AIS Data Pipeline (100GB/hr throughput): Designed and deployed a near real-time (3s interval) streaming pipeline using Logstash for ingestion, with custom parsing and enrichment logic. Implemented a time-based partitioning strategy (hourly/daily) in Elasticsearch to optimize query performance and reduce data retrieval latency.",
      "Data Quality Optimization: Implemented a validation framework for vessel AIS data streams. Reduced invalid/duplicate records by 5–10%. Guaranteed data quality with completeness of at least 95%.",
      "Performance Improvements: Optimized Elasticsearch indexing and partitioning strategy by parallelizing the scripts, reducing time-to-dashboard latency from 5 minutes to 3 seconds. The dashboard in Kibana displays vessel tracking, port statistics, and travel estimations for global container vessel monitoring.",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "vessel-ais-pipeline",
    title: "Real-Time Vessel AIS Pipeline",
    category: "Data Engineering",
    overview:
      "A production-grade near real-time streaming pipeline that ingests and processes global vessel AIS (Automatic Identification System) tracking data at 100GB/hr. Built as part of DOE-funded research at Michigan Tech to monitor global container vessel movements with 3-second latency.",
    description:
      "Production-grade streaming pipeline ingesting 100GB/hr of vessel tracking data with Logstash, Elasticsearch, and Kibana dashboards for global container vessel monitoring.",
    highlights: [
      "Designed and deployed a near real-time (3-second interval) streaming pipeline using Logstash for ingestion with custom parsing and enrichment logic",
      "Implemented time-based partitioning strategy (hourly/daily) in Elasticsearch to optimize query performance and reduce data retrieval latency",
      "Optimized Elasticsearch indexing by parallelizing scripts, reducing time-to-dashboard latency from 5 minutes to 3 seconds",
      "Kibana dashboard displays live vessel tracking, port statistics, and travel estimations for global container vessel monitoring",
      "Implemented validation framework for AIS data streams, reducing invalid and duplicate records by 5–10% and guaranteeing data completeness of at least 95%",
    ],
    tags: ["Logstash", "Elasticsearch", "Kibana", "Batch Processing", "Data Validation"],
    metric: "100GB/hr",
    metricLabel: "Throughput",
  },
  {
    slug: "youtube-notes-pipeline",
    title: "YouTube Transcript → Notes Pipeline",
    category: "AI / RAG",
    overview:
      "An LLM-powered data processing pipeline that extracts YouTube video transcripts and transforms them into structured, searchable notes. Combines LangChain orchestration, OpenAI semantic embeddings, and a Chroma vector database for intelligent topic clustering and GPT-4 summarization.",
    description:
      "LLM-based processing pipeline using LangChain orchestration, OpenAI embeddings, and Chroma vector database for semantic document clustering and GPT-4 summarization.",
    highlights: [
      "Built LLM-based data processing pipeline to extract and transform YouTube video transcripts into structured notes",
      "Utilized LangChain for orchestration and OpenAI for semantic embeddings",
      "Implemented Chroma vector database for similarity-based document clustering and retrieval, enabling efficient topic grouping",
      "GPT-4 summarization layer condenses clustered topic groups into concise, readable notes",
    ],
    tags: ["LangChain", "OpenAI", "ChromaDB", "GPT-4", "Embeddings"],
    metric: "Vector DB",
    metricLabel: "Retrieval",
  },
  {
    slug: "drift-transportation-platform",
    title: "DRIFT — Transportation Data Platform",
    category: "Data Engineering",
    overview:
      "A DOE-funded end-to-end ETL platform built at Michigan Technological University to consolidate and analyze the US transportation ecosystem. Processes over 5TB of structured data across railroad, port, warehouse, and road traffic domains using Pandas batch processing on GCP.",
    description:
      "DOE-funded end-to-end ETL platform processing 5TB+ of railroad, warehouse, port, and traffic data with Pandas batch processing on GCP Cloud Storage.",
    highlights: [
      "Architected and implemented an end-to-end ETL pipeline for large-scale transportation data — railroad coordinates, warehouse locations, port data, traffic metrics, and gasoline prices",
      "Web scraped, processed, and analyzed over 5TB of structured data using Pandas batch processing, stored in Elasticsearch",
      "Designed modular ingestion layers per data domain (rail, road, port, warehouse) for independent scaling and maintenance",
      "Built on Google Cloud Platform (GCP) Cloud Storage for cost-efficient large-scale data persistence",
    ],
    tags: ["GCP", "Pandas", "Elasticsearch", "ETL", "Web Scraping"],
    metric: "5TB+",
    metricLabel: "Data Processed",
  },
  {
    slug: "soccer-goal-prediction",
    title: "Soccer Goal Prediction Model",
    category: "Classical ML",
    overview:
      "A complete end-to-end machine learning pipeline — from raw web scraping to ensemble modeling — that predicts soccer goals with 93% precision and 88% recall. Features geospatial heatmap analysis to identify optimal shooting zones across European leagues.",
    description:
      "Complete ML pipeline from web scraping 100k+ records to ensemble modeling with ADABoost. Achieved 93% precision and 88% recall, with spatial heatmap analysis of optimal shooting zones.",
    highlights: [
      "Engineered complete data pipeline: web scraped 100k+ records from European soccer leagues, performed data cleaning and feature engineering using Pandas",
      "Tuned ensemble models (ADABoost Decision Tree Classifier) using Grid Search CV, achieving 93% precision and 88% recall for goal prediction",
      "Generated spatial heatmap identifying optimal shooting zones across the pitch, providing tactical insights",
    ],
    tags: ["ADABoost", "Pandas", "Grid Search CV", "Feature Engineering", "Geospatial"],
    metric: "93%",
    metricLabel: "Precision",
  },
  {
    slug: "gasoline-price-forecasting",
    title: "Retail Gasoline Price Prediction",
    category: "Time Series",
    overview:
      "A rigorous time series analysis and forecasting model for US retail gasoline prices using ARIMA methodology. Covers the full statistical workflow — from stationarity testing and EACF model identification through to 5-quarter ahead forecasts with 95% confidence bounds.",
    description:
      "ARIMA(1,1,1) time series model for retail gasoline price prediction with 95% confidence bounds across 5 quarters, using stationarity testing and residual diagnostics.",
    highlights: [
      "Processed gasoline price time series data using Python and R to achieve stationarity via differencing",
      "Performed exploratory analysis, calculated EACF, and determined the optimal ARIMA(1,1,1) model through residual diagnostics",
      "Generated price forecasts for 5 quarters with 95% confidence bounds, providing actionable insights on price trends",
      "Demonstrated proficiency in statistical modeling and time series data manipulation across Python and R",
    ],
    tags: ["ARIMA", "Time Series", "Python", "R", "Forecasting"],
    metric: "95%",
    metricLabel: "Confidence",
  },
  {
    slug: "energy-demand-dashboard",
    title: "Energy Demand Forecasting Dashboard",
    category: "AI / Analytics",
    overview:
      "An interactive analytics dashboard for Ontario's energy demand built on a continuously-updating data pipeline. Web scrapes 140k+ historical records dating back to 2002 with weekly refresh cycles, and surfaces seasonal trends, peak usage patterns, and anomalies through Plotly visualizations.",
    description:
      "Interactive analytics dashboard for Ontario energy demand with seasonal trend analysis, peak usage identification, and anomaly detection across multi-year historical data.",
    highlights: [
      "Web scraped 140k+ Ontario energy demand records dating back to 2002, with automated weekly updates to keep data current",
      "Built interactive Plotly dashboard to understand energy demand patterns and influencing factors across years and seasons",
      "Designed data validation logic to detect missing values, outliers, and anomalies — improving completeness for downstream ML models",
      "Pipeline architecture designed for continuous ingestion, enabling near real-time monitoring of demand fluctuations",
    ],
    tags: ["Pandas", "Plotly", "Dashboard", "Validation", "Time Series"],
    metric: "140k+",
    metricLabel: "Records",
  },
];
