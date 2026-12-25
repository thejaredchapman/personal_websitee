import { useState } from 'react'
import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'

const devProjects = [
  {
    title: 'Claude Code Usage Guard',
    description: 'A drop-in Claude Code Stop hook that logs per-turn cost, tracks rolling 12-hour and daily spend across all open sessions, and alerts on cost, token, and context-window thresholds. One-command install.',
    tags: ['Claude Code', 'Hooks', 'Cost Tracking'],
    url: 'https://github.com/thejaredchapman/claude-code-usage-guard',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: '4D Orchestrator MCP',
    description: 'An MCP server enabling multi-agent orchestration using the 4D framework for complex AI workflow coordination.',
    tags: ['MCP', 'AI', 'Orchestration'],
    url: 'https://github.com/thejaredchapman/4d-orchestrator-mcp',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <circle cx="4" cy="6" r="2" />
        <circle cx="20" cy="6" r="2" />
        <circle cx="4" cy="18" r="2" />
        <circle cx="20" cy="18" r="2" />
        <path d="M6 6.5l4 4M14 13.5l4 4M6 17.5l4-4M14 10.5l4-4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: 'Claude Code Deep Dive',
    description: 'A comprehensive presentation deck for a technical deep dive into Claude Code architecture, features, and best practices.',
    tags: ['Claude Code', 'Deck', 'AI'],
    url: 'https://github.com/thejaredchapman/claude-code-deep-dive-deck',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 10l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'AI Coding Assistant Guide',
    description: 'An interactive guide to choosing and getting the most out of AI coding assistants, covering tools, workflows, and practical usage patterns.',
    tags: ['AI', 'Coding Assistants', 'Guide'],
    url: 'https://ai-coding-assistants-guide.vercel.app/',
    cta: 'View Guide',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 7h6M9 11h6M9 15h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'AI Explained: Deep Learn',
    description: 'Deep learning concepts explained clearly, bridging the gap between AI theory and practical implementation.',
    tags: ['AI', 'Deep Learning', 'Education'],
    url: 'https://github.com/thejaredchapman/ai_explained_deep_learn',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2a4 4 0 014 4 4 4 0 01-4 4 4 4 0 01-4-4 4 4 0 014-4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 14a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 22h10M8 18v4M16 18v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Ask the Docs',
    description: 'A documentation query tool that lets you ask natural language questions against any codebase or documentation set.',
    tags: ['AI', 'RAG', 'Developer Tools'],
    url: 'https://github.com/thejaredchapman/ask-the-docs',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M9 12h6M9 16h4M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="17" r="2.5" />
        <path d="M18 18.5l1.5 1.5" strokeLinecap="round" />
      </svg>
    )
  },
]

const claudeBuilds = [
  {
    title: "Expense Policy Agent",
    description: "A Claude agent that audits an expense against a company policy. It calls four tools to look up the receipt, the employee, and the policy, warns when a receipt contains instruction-like text, and returns approve, flag for a human, or reject, citing the rule. Ships with a business guide and a developer guide.",
    tags: ["Claude API", "Tool Use", "Agents", "Evals"],
    url: "https://github.com/thejaredchapman/expense-policy-agent",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M6 2h9l5 5v15H6z" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 13l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Scheduler Agent",
    description: "A Claude agent that finds a meeting time and room with read-only tools, then hands a proposal to a person. It has no sending tool, so nothing goes out without approval. Evals: 98% success across 48 runs, up from 79% after splitting the final tool in two.",
    tags: ["Claude API", "Tool Use", "Human in the Loop", "Evals"],
    url: "https://github.com/thejaredchapman/scheduler-agent",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "Research Analyst Agent",
    description: "A Claude agent that answers from a fixed library of seven public-domain books and attaches quotes, and software checks that every quote appears in a passage it read. Across 60 runs it made up zero answers: anything the library cannot answer gets \"not found.\"",
    tags: ["Claude API", "Tool Use", "Citations", "Evals"],
    url: "https://github.com/thejaredchapman/research-analyst-agent",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 19V5a2 2 0 012-2h12v18H6a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" /><path d="M14.2 12.2L16 14" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "Spend Explainer",
    description: "Explains why a Claude bill went up, using the Usage and Cost Analytics API, and refuses to show an AI-written explanation unless its numbers check out against the data, falling back to a rule-based answer. Ships as a Claude Code plugin with a bundled skill.",
    tags: ["Claude API", "Skills", "Claude Code Plugin", "Cost"],
    url: "https://github.com/thejaredchapman/spend-explainer",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 15l4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Claude Code Policy Kit",
    description: "One Claude Code policy across a company, where each team owns its part. Team markdown files compile into a managed CLAUDE.md, per-team managed settings, and a hook that blocks a prompt or tool call and names the rule that fired.",
    tags: ["Claude Code", "Hooks", "Managed Settings", "Governance"],
    url: "https://github.com/thejaredchapman/claude-code-policy-kit",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Compliance Gate Demo",
    description: "A compliance gate around Claude for synthetic test data in HIPAA, FERPA, ITAR and GDPR settings. Two hooks read one reviewed policy file: code checks and a Claude judge on the request, code checks on the output. Haiku judges for 95% less than Sonnet and escalates risky requests to Sonnet. Runs offline with no API key.",
    tags: ["Claude API", "Hooks", "Compliance", "Multi-model"],
    url: "https://thejaredchapman.github.io/compliance-gate-demo/",
    cta: "Visit Project",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Docs Quality Demo",
    description: "Docs CI that enforces its own style guide on every pull request: Vale for wording, structure checks per content type, a UI-drift check that fails the PR when the app renames a button, and a Claude reviewer whose agreement with hand labels is measured with Cohen's kappa.",
    tags: ["Claude", "Docs as Code", "GitHub Actions", "Evals"],
    url: "https://thejaredchapman.github.io/docs-quality-demo/",
    cta: "Visit Project",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 3v6h6M9 15l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Client Firewall",
    description: "A Claude Project template for people who work inside several companies at once. Before Claude drafts anything, it checks the message against that client's rules and answers green, amber, or red. Includes a site, a printable handout, and a script that measures the cost per check.",
    tags: ["Claude Projects", "Data Safety", "Enablement"],
    url: "https://client-firewall.vercel.app",
    cta: "Visit Project",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v6M15 10v5M9 15v5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "Anchor: Claude Impact Lab OC",
    description: "Built with a four-person team at the Orange County Claude Impact Lab for Illumination Health + Home: a referral-intake tool that checks faxed hospital referrals against 155 admission rules. Sonnet maps pages and checks quotes, Opus extracts facts, Haiku answers questions, and a person verifies every fact.",
    tags: ["Claude Impact Lab", "Multi-model", "Nonprofit", "Healthcare"],
    url: "https://github.com/thejaredchapman/team-beacon-anchor",
    cta: "View on GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3v14M7 8h10" strokeLinecap="round" /><path d="M4 14a8 8 0 0016 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
]

const mcpProjects = [
  {
    title: 'Spotify Direct MCP',
    description: 'An MCP server that lets agents control Spotify playback and search directly.',
    tags: ['MCP', 'Spotify', 'AI'],
    url: 'https://github.com/thejaredchapman/spotify-direct-mcp',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M7.5 9.5c3-1.5 6.5-1.5 9.5.5M8.5 12.5c2.3-1.1 5-1.1 7.5.3M9.5 15.3c1.5-.7 3.3-.7 4.8.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Movie X-Ray MCP',
    description: 'An MCP server built to surface who an actor is on Netflix and browse their other Netflix titles while watching.',
    tags: ['MCP', 'Netflix', 'AI'],
    url: 'https://github.com/thejaredchapman/movie-xray-mcp',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 9h4M2 15h4M18 9h4M18 15h4" strokeLinecap="round" />
        <path d="M7 12s2-3 5-3 5 3 5 3-2 3-5 3-5-3-5-3z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    )
  },
  {
    title: 'Docs RAG',
    description: 'A documentation-search RAG app — drop markdown/PDF files into ./docs/, build a local FAISS index, then ask natural-language questions with source citations across three interfaces.',
    tags: ['MCP', 'RAG', 'FAISS'],
    url: 'https://github.com/thejaredchapman/docs-rag',
    cta: 'View on GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 13h4M8 16h6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16.5" cy="16.5" r="2.2" />
        <path d="M18.3 18.3l1.4 1.4" strokeLinecap="round" />
      </svg>
    )
  },
]

function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.05 })
  const [cardsRef, visibleCards] = useStaggerAnimation(17, { baseDelay: 100 })
  const [buildCardsRef, visibleBuildCards] = useStaggerAnimation(8, { baseDelay: 100 })
  const [devCardsRef, visibleDevCards] = useStaggerAnimation(6, { baseDelay: 100 })
  const [mcpCardsRef, visibleMcpCards] = useStaggerAnimation(3, { baseDelay: 100 })

  const projects = [
    {
      title: 'AI Platform Field Guide',
      description: 'An independent, interactive field guide to Claude, ChatGPT, Gemini, and Copilot: plans and team costs, API pricing with a token-cost calculator, model lineups, privacy, AI constitutions, 200 use cases for developers and business, and a 12-step secure-use checklist. Every claim is sourced, and a scheduled Claude Haiku routine checks for platform news weekly and logs changes with sources, so the content never goes stale.',
      tags: ['Claude', 'Enablement', 'API Pricing', 'Content Freshness', 'Education'],
      url: 'https://ai-platform-field-guide.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 3v15M15 6v15" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Evalforge Lite',
      description: "Open-source tool for choosing an AI model with evidence instead of guesswork. Write a prompt and grading rubric, pick up to 4 models, and compare them side by side, including the same model on OpenRouter, Amazon Bedrock, Google Vertex AI, and Microsoft Foundry. Scores every response with an LLM judge and six criteria, compares latency, tokens per second, and cost with a \"what matters most\" selector, screens prompts against your company policy, exports PDF and CSV reports, and ships as an MCP server (9 tools, installable with uvx evalforge-lite) and a Claude Code plugin.",
      tags: ['Python', 'Evaluation', 'LLM', 'OpenRouter', 'Bedrock', 'Vertex AI', 'Foundry', 'MCP'],
      url: 'https://evalforge-lite.onrender.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 14l3-4 3 3 5-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: "Tag, You're It",
      description: "A friendly, playground-style course on Claude Tag, the way to bring Claude into your team's Slack. Short levels cover where to ask, steering Claude, checking its work, and setup, with a \"why\" for every idea, a quiz, star rewards, and copy-ready prompts. No tech words needed.",
      tags: ['Claude Tag', 'Slack', 'Course', 'Education'],
      url: '/tag-youre-it-course.html',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 9h8M8 13h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: "AI Ready Reps",
      description: "Teaches sales reps who are new to AI to use it safely: 287 sales use cases rated green, amber, or red, 25 copy-ready prompts, customer scripts, a quiz and an 8-bit sorting game, and an advanced track on agents with tool access. Includes a 90-day pilot kit.",
      tags: ["Sales Enablement", "Course", "Responsible AI"],
      url: "https://aireadyreps.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 3l8 4-8 4-8-4 8-4z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'AI Explorer',
      description: "A seven-step ladder from AI concepts to building: 28 concept cards, 18 prompt techniques, and 42 build guides across 7 stacks. A weekly GitHub Action runs Claude Code headless with a custom refresh-content skill, checks official provider pages, and opens a PR, so the content stays current.",
      tags: ["AI", "Education", "Claude Code", "Skills", "Content Freshness"],
      url: 'https://ai-explorer-theta.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 2a4 4 0 014 4c0 1.1-.45 2.1-1.17 2.83L12 12l-2.83-3.17A4 4 0 0112 2z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 12v6M8 16l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 12h4M16 12h4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="4" cy="12" r="1" fill="currentColor" />
          <circle cx="20" cy="12" r="1" fill="currentColor" />
        </svg>
      )
    },
    {
      title: 'LLM Frameworks',
      description: 'An educational resource for learning LLM orchestration frameworks like LangChain, covering chains, agents, memory, and tool integration patterns.',
      tags: ['React', 'AI', 'LLMs'],
      url: 'https://langchain-learning-app.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'DJ Master Academy',
      description: 'A training resource for mastering the Pioneer DDJ-FLX4 DJ controller, covering skills, techniques, and equipment operation.',
      tags: ['React', 'Music', 'DJ'],
      url: 'https://dj-master-academy.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 7v6M9 10h6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Last Mile Agent',
      description: 'An AI agent project built around a fictional retailer.',
      tags: ['AI', 'Agents'],
      url: 'https://github.com/thejaredchapman/last-mile-agent',
    },
    {
      title: 'AI Almanac',
      description: 'A nonprofit AI project.',
      tags: ['AI', 'Nonprofit'],
      url: 'https://nonprofitalmanacai.org',
    },
    {
      title: 'LoanLens',
      description: 'An amortization and affordability calculator that helps users understand loan financing by breaking down payments into principal and interest components over time.',
      tags: ['Angular', 'TypeScript', 'Finance', 'Calculator'],
      url: 'https://loan-lens-angular.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Art Portfolio',
      description: 'A curated gallery showcasing original artwork and creative projects, built with a focus on visual presentation and smooth browsing.',
      tags: ['React', 'Art', 'Portfolio'],
      url: 'https://art-portfolio-navy.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.48-9-10-9z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor" />
          <circle cx="9.5" cy="7.5" r="1.5" fill="currentColor" />
          <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor" />
          <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" />
        </svg>
      )
    },
    {
      title: 'Citizenship Pathways',
      description: 'An informational guide to help navigate the process of moving abroad, exploring residency requirements and citizenship options across different countries.',
      tags: ['React', 'Immigration', 'Guide'],
      url: 'https://citizenpathwayss.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Chess Learning App',
      description: 'An interactive chess learning platform designed to help players study openings, practice tactics, and improve their game through structured lessons and exercises.',
      tags: ['Angular', 'Chess', 'Education'],
      url: 'https://chess-learning-app-teal.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a3 3 0 013 3h1a1 1 0 011 1v1a1 1 0 01-1 1h-1v2l2 4H5l2-4v-2H6a1 1 0 01-1-1v-1a1 1 0 011-1h1a3 3 0 013-3h1V5.73A2 2 0 0112 2z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 21h10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'The Daily Impact',
      description: 'A personalized news application that curates and delivers stories that matter most to you, focusing on impact-driven journalism and relevance.',
      tags: ['React', 'News', 'AI'],
      url: 'https://news-impact-app-omega.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 8h4v4H7zM13 8h4M13 11h4M7 15h10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Break Into Tech',
      description: 'A career transition platform offering structured guidance for breaking into cybersecurity, featuring roadmaps, certification paths, free resources, and apprenticeship programs.',
      tags: ['Next.js', 'Cybersecurity', 'Education'],
      url: 'https://break-into-tech.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
      )
    },
    {
      title: 'Camp Javery Wedding',
      description: 'A summer camp-themed wedding celebration site for a Labor Day weekend event in Newaygo, Michigan, featuring event details and scheduling.',
      tags: ['React', 'Wedding', 'Event'],
      url: 'https://simple-summer-camp-wedding.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'PyTorch Interactive Guide',
      description: 'An interactive educational tool for learning PyTorch, offering hands-on guidance through core machine learning concepts and framework fundamentals.',
      tags: ['React', 'ML', 'Education'],
      url: 'https://pytorch-interactive-guide.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 17l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Ensemble',
      description: 'A collection of improvisational comedy games to play and practice improv with a group.',
      tags: ['React', 'Improv', 'Games'],
      url: 'https://improv-studio.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M8 11c0 3 1.5 6 4 6s4-3 4-6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 8c1-2 3-3 5-2M20 8c-1-2-3-3-5-2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="10" r="1" fill="currentColor" />
          <circle cx="15" cy="10" r="1" fill="currentColor" />
        </svg>
      )
    },
    {
      title: 'DSA General Prep',
      description: 'A self-contained browser app for professional DS&A interview preparation — no build step required.',
      tags: ['JavaScript', 'Education', 'Interviews'],
      url: 'https://dsa-general-prep.vercel.app/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="5" r="2" />
          <circle cx="6" cy="12" r="2" />
          <circle cx="18" cy="12" r="2" />
          <circle cx="6" cy="19" r="2" />
          <circle cx="18" cy="19" r="2" />
          <path d="M12 7l-4.5 3.5M12 7l4.5 3.5M6 14v3M18 14v3" strokeLinecap="round" />
        </svg>
      )
    }
  ]

  return (
    <section ref={sectionRef} id="projects" className="py-20 px-8 relative z-1 max-[768px]:py-12 max-[768px]:px-4 scroll-mt-20" style={{ background: 'linear-gradient(180deg, var(--bg-tertiary) 0%, var(--bg-primary) 100%)' }}>
      <div className="container">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Projects</h2>
        <p className={`section-subtitle transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Things I've built and shipped
        </p>

        {/* Work Projects */}
        <div className={`mb-16 transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Work Projects</h3>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Production systems built professionally at AbbVie and Google</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 max-w-[1100px] mx-auto">
            {[
              {
                name: 'ILIAD LiteLLM Model Explorer',
                company: 'AbbVie',
                period: 'Aug 2024 – Present',
                status: 'Production',
                description: 'Full-stack LLM API gateway serving 160+ models across 6 providers. Features A/B multi-model comparison, LLM-as-judge grading across 5 dimensions, real-time token tracking, and rate limiting. 111 automated tests. Enterprise-deployed org-wide.',
                tags: ['Python', 'FastAPI', 'React 18', 'LiteLLM', 'FAISS', 'Claude Code'],
              },
              {
                name: 'Enterprise RAG Pipeline',
                company: 'AbbVie',
                period: 'Aug 2024 – Present',
                status: 'Production',
                description: 'Natural language access over 8 internal repositories — 2,800+ document chunks, L2-normalized embeddings, cosine-similarity caching (0.95 threshold), and automated GxP/compliance enforcement. Discourse bot for auto-cited AI replies.',
                tags: ['Python', 'Flask', 'FAISS', 'GPT-4o', 'LiteLLM', 'SSE'],
              },
              {
                name: 'BigQuery DataFrames Python API',
                company: 'Google',
                period: 'Sep 2022 – Aug 2023',
                status: 'Open Source',
                description: "Extended Google's BigQuery DataFrames public Python API with datetime method support. Contributed microsecond datetime cross-compatibility to the Ibis open-source library — used in production by data engineers globally.",
                tags: ['Python', 'BigQuery', 'Pandas', 'Ibis', 'PyArrow'],
                url: 'https://github.com/googleapis/python-bigquery-dataframes',
              },
            ].map((proj, index) => (
              <div
                key={proj.name}
                className={`card card-top-border flex flex-col transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
                  <h4 className="text-xl" style={{ color: 'var(--text-primary)' }}>{proj.name}</h4>
                  <span className="text-xs py-0.5 px-2 rounded-full font-medium shrink-0" style={{ background: 'var(--accent-light)', color: 'var(--accent-dark)' }}>{proj.status}</span>
                </div>
                <p className="text-sm font-medium mb-3" style={{ color: 'var(--accent-500)' }}>{proj.company} · {proj.period}</p>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>{proj.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="text-xs py-0.5 px-2 rounded font-mono" style={{ background: 'var(--bg-secondary)', color: 'var(--text-tertiary)', border: '1px solid var(--border-light)' }}>{tag}</span>
                  ))}
                </div>
                {proj.url ? (
                  <a href={proj.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[0.95rem] no-underline transition-all duration-300 hover:gap-3" style={{ color: 'var(--accent-500)' }}>
                    View on GitHub
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                ) : (
                  <span className="text-sm font-medium" style={{ color: 'var(--text-tertiary)' }}>Internal / Enterprise</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Personal Projects */}
        <h3 className={`text-2xl font-bold mb-2 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-primary)' }}>Personal Projects</h3>
        <p className={`mb-10 transition-all duration-700 delay-[350ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-secondary)' }}>Side projects, tools, and apps I've built for fun or learning</p>

        <div ref={cardsRef} className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-w-[1100px] mx-auto">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`card card-top-border relative overflow-visible no-underline flex flex-col group transition-all duration-700 ${visibleCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ color: 'inherit' }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {hoveredIndex === index && (
                <div className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[400px] h-[250px] rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)] border pointer-events-none z-[100] animate-[previewFadeIn_0.2s_ease] max-[768px]:hidden" style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.1))', background: 'var(--bg-secondary, #1a1a2e)' }}>
                  <iframe
                    src={project.url}
                    title={`${project.title} preview`}
                    loading="lazy"
                    className="w-[1200px] h-[750px] border-none scale-[0.333] origin-top-left pointer-events-none"
                  />
                </div>
              )}
              <div className="w-12 h-12 mb-4 transition-all duration-300 group-hover:scale-120 group-hover:rotate-10" style={{ color: 'var(--accent-500)' }}>
                {project.icon}
              </div>
              <h3 className="text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
              <p className="mb-6 leading-7 flex-1" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="tag">{tag}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 font-semibold text-[0.95rem] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent-500)' }}>
                Visit Project
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-20">
          <h3 className={`text-2xl font-bold mb-2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-primary)' }}>Claude Agents &amp; Platform Builds</h3>
          <p className={`mb-10 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-secondary)' }}>
            Agents, skills, plugins, and guardrails built on the Claude API and Claude Code
          </p>
          <div ref={buildCardsRef} className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-w-[1100px] mx-auto">
            {claudeBuilds.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card card-top-border relative overflow-visible no-underline flex flex-col group transition-all duration-700 ${visibleBuildCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ color: 'inherit' }}
              >
                <div className="w-12 h-12 mb-4 transition-all duration-300 group-hover:scale-120 group-hover:rotate-10" style={{ color: 'var(--accent-500)' }}>
                  {project.icon}
                </div>
                <h3 className="text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                <p className="mb-6 leading-7 flex-1" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-[0.95rem] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent-500)' }}>
                  {project.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className={`text-2xl font-bold mb-2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-primary)' }}>Developer Improvements</h3>
          <p className={`mb-10 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-secondary)' }}>
            Tools, guides, and resources for developer workflows
          </p>
          <div ref={devCardsRef} className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-w-[1100px] mx-auto">
            {devProjects.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card card-top-border relative overflow-visible no-underline flex flex-col group transition-all duration-700 ${visibleDevCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ color: 'inherit' }}
              >
                <div className="w-12 h-12 mb-4 transition-all duration-300 group-hover:scale-120 group-hover:rotate-10" style={{ color: 'var(--accent-500)' }}>
                  {project.icon}
                </div>
                <h3 className="text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                <p className="mb-6 leading-7 flex-1" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-[0.95rem] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent-500)' }}>
                  {project.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className={`text-2xl font-bold mb-2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-primary)' }}>MCP Servers</h3>
          <p className={`mb-10 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ color: 'var(--text-secondary)' }}>
            MCP servers I've built to extend what AI agents can do
          </p>
          <div ref={mcpCardsRef} className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-w-[1100px] mx-auto">
            {mcpProjects.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card card-top-border relative overflow-visible no-underline flex flex-col group transition-all duration-700 ${visibleMcpCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ color: 'inherit' }}
              >
                <div className="w-12 h-12 mb-4 transition-all duration-300 group-hover:scale-120 group-hover:rotate-10" style={{ color: 'var(--accent-500)' }}>
                  {project.icon}
                </div>
                <h3 className="text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                <p className="mb-6 leading-7 flex-1" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-[0.95rem] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent-500)' }}>
                  {project.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
