export const experience = [
  {
    role: 'Developer Support Engineer, Generative AI Applications',
    company: 'AbbVie — Los Angeles, CA',
    period: 'Aug 2024 — Present',
    bullets: [
      "Hired to resolve developers' REST API errors; became the organization's first Claude Code practitioner, onboarded developers onto Claude Code, Codex, and other coding assistants, and built the enablement around it.",
      'Onboarded 1,200+ engineers onto an internal AI platform and supported 5,000+ developers.',
      'Led a cross-team rollout of a secure Claude Code environment in two months, against a six-month plan.',
      'Built the enablement system: a Python Stop hook cost tracker deployed via an idempotent installer, an interactive React setup guide, a 75-slide training deck covering all 5 Claude Code extension points (CLAUDE.md, subagents, skills, MCP, hooks) with hands-on exercises, and a 1-hour compliance-forward training session with facilitator guide and handout.',
      'Ran recurring Claude Code office hours and scheduled 1:1 install support, and filed Jira tickets to the owning teams for friction that surfaced there, closing the loop between the field and the people who could fix it.',
      'Delivered live Claude Code demonstrations across 5 global regions (Americas, Latin America, Germany, England, Japan) in 1:1 pairing and group sessions. One demo led to a CRISPR research application that eliminated a $75,000/year external consultant: built the first draft, handed it off, and helped tune it as newer models shipped. Another, a React-to-Angular migration estimated at over a month, was done in about 5 minutes with Claude Code, with tests mirroring existing behavior so the developer could verify it.',
      "Led talks, office hours, and demos for developers, scientists, sellers, and manufacturing teams; wrote demo blueprints that about 20 teams adapted; emceed the company's developer festival in 2024 and 2025 for about 600 people in person.",
      'Taught a scientist who was new to the command line to use Claude Code safely; he went on to finish his own research poster tool.',
      'Shipped a 16-page gamified Claude Code learning platform: 3,500 registered users at a 28-minute average session versus the 4-5 minute norm for documentation, and a GxP compliance page that reduced related support requests 30%. Shipped AI Workflow Magic (Next.js, 60+ templates): 2,000+ users in three months, 87% quiz completion, cutting prompt-writing time from 15+ minutes to under 2.',
      "Developed two FastMCP servers around an Enterprise RAG pipeline (a support bot answering 40+ developer questions a week with under 2% needing manual correction, and a compliance gate that checks each query against policy and explains any refusal, with zero compliance policy violations); built the 4D Orchestrator MCP Server (TypeScript); supported teams adopting Figma's MCP server with Claude Code.",
      "Built ILIAD Lite LiteLLM Model Explorer (solo, full-stack) after the org's migration to LiteLLM across Amazon Bedrock, Microsoft Azure, and Google Vertex AI: 800+ internal users, comparison time cut from 15-20 minutes to 45 seconds, LLM-as-judge grades validated at 92% accuracy against human expert scoring.",
      "Helped grow a developer community's monthly attendance from about 300 to 400+, facilitating technical sessions across 7 internal communities. Point of contact and organizer for Anthropic's on-site Claude Code session at AbbVie (March 2026): 200 developers were invited; pushed to open it beyond the invite list and 835 attended, pairing the session with follow-up support and documentation.",
      'Helped internal developers and about 15 external organizations integrate with an AI API, and turned recurring questions into self-service guides covering setup, authentication, and responsible AI use.',
      'Authored org-wide API integration guides, LLM troubleshooting playbooks, the "Should I?" decision framework, and Responsible AI and PII guidance with legal, security, and privacy teams.',
    ],
  },
  {
    role: 'Software Engineer Apprentice',
    company: 'Google — Chicago, IL',
    period: 'Sep 2022 — May 2024',
    bullets: [
      "Searchmark: Refactored Searchmark's internal API using Java gRPC and Protocol Buffers, reducing integration friction for new engineering teams onboarding to the service, and shipped it to production.",
      "Searchmark: Reduced CPU usage for distributed query execution across Google's internal performance testing infrastructure through automated deployment.",
      'Searchmark: Wrote unit tests and designed code to be easy to test and maintain.',
      'BigQuery DataFrames: Extended the BigQuery Python API for public release — implemented and tested datetime method APIs using Pandas, Ibis, and PyArrow, directly enabling external developer adoption at scale.',
      'BigQuery DataFrames: Authored the engineering architecture and implementation design document for a new BigQuery DataFrames feature end-to-end.',
      "BigQuery DataFrames: Reviewed teammates' Python pull requests.",
      'BigQuery DataFrames: Contributed microsecond datetime support and documentation to the Ibis open-source library — implemented cross-compatibility with Pandas for SQL-via-Python operations; used in production by data engineers globally.',
    ],
  },
  {
    role: 'Appraisal Desk Team Lead',
    company: 'Guaranteed Rate — Chicago, IL',
    period: 'May 2018 — Sep 2021',
    bullets: [
      'Led appraisal support across three affiliated lenders, handling 100+ files a week as the primary point of contact between appraisers, appraisal management companies, and internal origination, processing, and underwriting staff.',
      'Coordinated with 70 appraisers during record pandemic volume.',
      'Ensured compliance with XML, UCDP, and EAD standards across all appraisal deliverables.',
      'Monitored order status and return delivery of appraisal products from vendors, catching and resolving delays before they affected closing timelines.',
      'Trained new team members, wrote self-service guides, and built a daily reporting dashboard in Excel that gave leadership real-time visibility into pipeline status.',
    ],
  },
  {
    role: 'Service Center Support Specialist',
    company: 'FedEx Freight — Atlanta, GA',
    period: 'Dec 2004 — Sep 2012',
    bullets: [
      'Resolved customer issues, trained new employees, and stood in as interim supervisor.',
      'Helped set up a new service center.',
    ],
  },
]

export const projects = [
  {
    name: 'EvalForge Lite',
    status: 'Open Source',
    description: "Open-source tool for choosing an AI model with evidence instead of guesswork. Write a prompt and grading rubric, pick up to 4 models, and compare them side by side, including the same model on OpenRouter, Amazon Bedrock, Google Vertex AI, and Microsoft Foundry. Scores every response with an LLM judge and six criteria, compares latency, tokens per second, and cost with a \"what matters most\" selector, screens prompts against your company policy, exports PDF and CSV reports, and ships as an MCP server (9 tools, installable with uvx evalforge-lite) and a Claude Code plugin. Engineering: Python and Flask with no database, thin REST clients (AWS SigV4 signing through botocore), a single gateway that routes every call to the right backend, input validation against SSRF, secret scrubbing on every error message, and 568 automated tests that never touch the network. Built with Claude Code using a spec, plan, implement loop with independent reviewer agents. Published on PyPI with 2,000+ downloads.",
    tags: ['Python', 'Flask', 'Amazon Bedrock', 'Vertex AI', 'Foundry', 'MCP', 'Claude Code'],
  },
  {
    name: 'Compliance Gate Demo',
    status: 'Open Source',
    description: 'Shows how an AI app can check requests against company policy before answering. Uses a fictional insurer and synthetic data.',
    tags: ['Claude Code', 'Hooks', 'Compliance'],
  },
  {
    name: 'AI-Explorer',
    status: 'Open Source',
    description: 'A plain-language guide to AI for business and technical readers.',
    tags: ['AI', 'Education'],
  },
  {
    name: 'Last Mile Agent',
    status: 'Open Source',
    description: 'An AI agent project built around a fictional retailer.',
    tags: ['AI', 'Agents'],
  },
  {
    name: "AI Platform Field Guide",
    status: "Live",
    description: "Independent, interactive field guide to Claude, ChatGPT, Gemini, and Copilot: plans and team costs, API pricing with a token-cost calculator, model lineups, privacy, AI constitutions, 200 use cases for developers and business, and a 12-step secure-use checklist. Every claim is sourced, and a scheduled Claude Haiku routine checks for platform news weekly and logs each change with its source (content-freshness automation).",
    tags: ["Claude", "Enablement", "Content Freshness", "Education"],
  },
  {
    name: "Claude Agent Demos",
    status: "Open Source",
    description: "Three Claude agents built on the Messages API with tool use, each with business and developer guides and evals: an expense-policy checker that flags prompt-injection text in receipts, a research analyst whose quotes are verified against passages it read (zero made-up answers across 60 runs), and a scheduler with no sending tool, so a person approves every proposal (98% success across 48 runs). Demos for the article \"What Is an AI Agent, Really?\"",
    tags: ["Claude API", "Tool Use", "Agents", "Evals", "Python"],
  },
  {
    name: 'ILIAD LiteLLM Model Explorer',
    status: 'Production',
    description: 'Full-stack LLM API gateway built solo from scratch: FastAPI async backend serving 160+ models across 6 providers, A/B multi-model comparison, LLM-as-judge grading across 5 dimensions, real-time token tracking, and rate limiting. 111 automated tests across 10 suites. Enterprise-deployed at AbbVie.',
    tags: ['Python', 'FastAPI', 'React 18', 'Tailwind CSS', 'Vite', 'LiteLLM', 'FAISS', 'Claude Code'],
  },
  {
    name: 'Enterprise RAG Pipeline',
    status: 'Production',
    description: 'Natural language access layer over 8 enterprise data repositories — 2,800+ document chunks, L2-normalized vector embeddings, cosine-similarity caching, automated compliance enforcement (GxP, data classification, security policy). Discourse bot for auto-cited AI replies. Built solo in Python.',
    tags: ['Python', 'Flask', 'FAISS', 'GPT-4o', 'LiteLLM', 'SSE', 'Discourse API'],
  },
  {
    name: 'BigQuery DataFrames Python API (Google)',
    status: 'Open Source',
    description: 'Extended Google\'s BigQuery DataFrames public Python API with datetime method support. Contributed microsecond datetime cross-compatibility to the Ibis open-source library — used in production by data engineers globally.',
    tags: ['Python', 'BigQuery', 'Pandas', 'Ibis', 'PyArrow'],
  },
]

export const devImprovements = [
  {
    name: 'Claude Code Usage Guard',
    status: 'Open Source',
    description: 'A drop-in Claude Code Stop hook that logs per-turn cost, tracks rolling 12-hour and daily spend across all open sessions, and alerts on cost, token, and context-window thresholds. One-command install.',
    tags: ['Claude Code', 'Hooks', 'Cost Tracking'],
    url: 'https://github.com/thejaredchapman/claude-code-usage-guard',
  },
  {
    name: '4D Orchestrator MCP',
    status: 'Open Source',
    description: 'An MCP server enabling multi-agent orchestration using the 4D framework for complex AI workflow coordination.',
    tags: ['MCP', 'AI', 'Orchestration'],
    url: 'https://github.com/thejaredchapman/4d-orchestrator-mcp',
  },
  {
    name: 'Claude Code Deep Dive',
    status: 'Open Source',
    description: 'A comprehensive presentation deck for a technical deep dive into Claude Code architecture, features, and best practices.',
    tags: ['Claude Code', 'Deck', 'AI'],
    url: 'https://github.com/thejaredchapman/claude-code-deep-dive-deck',
  },
  {
    name: 'AI Coding Assistant Guide',
    status: 'Open Source',
    description: 'An interactive guide to choosing and getting the most out of AI coding assistants, covering tools, workflows, and practical usage patterns.',
    tags: ['AI', 'Coding Assistants', 'Guide'],
    url: 'https://ai-coding-assistants-guide.vercel.app/',
  },
  {
    name: 'AI Explained: Deep Learn',
    status: 'Open Source',
    description: 'Deep learning concepts explained clearly, bridging the gap between AI theory and practical implementation.',
    tags: ['AI', 'Deep Learning', 'Education'],
    url: 'https://github.com/thejaredchapman/ai_explained_deep_learn',
  },
  {
    name: 'Ask the Docs',
    status: 'Open Source',
    description: 'A documentation query tool that lets you ask natural language questions against any codebase or documentation set.',
    tags: ['AI', 'RAG', 'Developer Tools'],
    url: 'https://github.com/thejaredchapman/ask-the-docs',
  },
]

export const education = [
  { school: 'Multiverse', degree: 'Software Engineering Apprenticeship', year: '2022 - 2024' },
  { school: 'Georgia State University', degree: 'B.S., Communication and Media Studies', year: '2014' },
]

export const certifications = [
  { org: 'Zendesk', name: 'Zendesk AI', url: 'https://www.credly.com/badges/e9861b17-e9e2-4cc7-b706-7e34df4e2720/public_url', year: '2026' },
  { org: 'OpenAI Builder Bootcamp', name: 'Codex Bootcamp 101, 201, 301', url: 'https://oaibuilderbootcamps.credential.net/26ffbdab-2a34-4406-be38-9efee5e76ede', year: '2026' },
  { org: 'Udemy', name: 'Master SAML 2.0 with Okta', year: '2026' },
  { org: 'Anthropic', name: 'Claude Code in Action', year: '2026' },
  { org: 'Anthropic', name: 'Claude Code 101', year: '2026' },
  { org: 'Anthropic', name: 'Claude 101', year: '2026' },
  { org: 'Anthropic', name: 'AI Fluency: Framework & Foundations', year: '2026' },
  { org: 'Anthropic', name: 'Teaching AI Fluency', year: '2026' },
  { org: 'Anthropic', name: 'Introduction to Agent Skills', year: '2026' },
  { org: 'Anthropic', name: 'Introduction to Claude Cowork', year: '2026' },
  { org: 'Anthropic', name: 'Introduction to Subagents', year: '2026' },
  { org: 'Anthropic', name: 'Introduction to Model Context Protocol', year: '2026' },
  { org: 'Anthropic', name: 'Model Context Protocol: Advanced Topics', year: '2026' },
  { org: 'Anthropic', name: 'Building with the Claude API', year: '2026' },
  { org: 'Anthropic', name: 'Claude with Amazon Bedrock', year: '2026' },
  { org: 'Anthropic', name: 'AI capabilities and limitations', year: '2026' },
  { org: 'Anthropic', name: 'Introduction to Claude Tag', year: '2026' },
  { org: '', name: 'Django Essential Training', year: '' },
  { org: '', name: 'Building Java Microservices with gRPC', year: '' },
  { org: '', name: 'IAM Fundamentals with Okta', year: '' },
  { org: '', name: 'Okta Identity Foundations', year: '' },
  { org: '', name: 'The Nuts and Bolts of OAuth 2.0', year: '' },
]

export const skills = [
  'Large Language Models (LLMs)', 'Generative AI', 'RAG', 'Prompt Engineering', 'LLM Integration',
  'Claude Code', 'Anthropic API', 'Agent SDK', 'LiteLLM', 'FAISS', 'Model Context Protocol (MCP)',
  'Python', 'JavaScript', 'TypeScript', 'Java',
  'React 18', 'Tailwind CSS', 'Vite',
  'FastAPI', 'Flask', 'REST API Design', 'gRPC', 'Protocol Buffers', 'GraphQL',
  'GCP', 'BigQuery', 'PostgreSQL', 'PyArrow', 'Pandas',
  'Developer Relations', 'Technical Documentation', 'Solutions Engineering', 'Technical Training', 'Community Building',
  'Git', 'GitHub', 'Agile', 'Automated Testing', 'CI/CD',
  'OpenAI Codex', 'SAML 2.0', 'Single Sign-On (SSO)', 'Spanish (Limited Working)',
  'Angular', 'HTML', 'CSS', 'AWS', 'Docker',
]
