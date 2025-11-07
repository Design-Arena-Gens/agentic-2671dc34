const sections = [
  {
    title: "AI Core",
    subtitle: "Free / open LLM access to power your agent.",
    tags: ["LLMs", "Inference APIs", "Self-host"],
    items: [
      {
        name: "Google Gemini Free Tier",
        description:
          "Generous monthly quota for Gemini 1.5 Flash with multimodal inputs and function calling; pairs well with lightweight agent loops.",
        link: "https://ai.google.dev/pricing"
      },
      {
        name: "Groq API",
        description:
          "Extremely low-latency inference for open-weight models (Llama 3, Mixtral); ideal for rapid multi-agent conversations.",
        link: "https://console.groq.com/"
      },
      {
        name: "HuggingFace Spaces",
        description:
          "Deploy and run open LLMs (Llama, Mistral, Code Llama) on free Gradio/Spaces hardware with optional GPU upgrades.",
        link: "https://huggingface.co/spaces"
      }
    ]
  },
  {
    title: "Agent Orchestration",
    subtitle: "Frameworks to wire planner, coder, debugger personas.",
    tags: ["Python", "Multi-agent", "Workflows"],
    items: [
      {
        name: "CrewAI",
        description:
          "Declarative crew/agent definitions with built-in task planning, memory, and tool routing; smooth with LangChain tools.",
        link: "https://github.com/VisionFive/CrewAI"
      },
      {
        name: "LangChain (LangGraph)",
        description:
          "Graph-based control flows, streaming, and tool integration for production-grade autonomous agents.",
        link: "https://python.langchain.com/docs/langgraph"
      },
      {
        name: "AutoGen",
        description:
          "Microsoft-backed multi-agent framework featuring structured conversations, proxy agents, and builtin evaluators.",
        link: "https://microsoft.github.io/autogen/"
      }
    ]
  },
  {
    title: "Execution & IDE",
    subtitle: "Collaborative editing surfaces with runtime access.",
    tags: ["Sandbox", "UI", "Preview"],
    items: [
      {
        name: "VS Code Dev Containers",
        description:
          "Reproducible containerized workspaces with full VS Code experience; pair with GitHub Codespaces or local Docker.",
        link: "https://containers.dev/"
      },
      {
        name: "CodeSandbox Projects",
        description:
          "Always-on cloud workspaces with free tier compute, instant web previews, and team collaboration.",
        link: "https://codesandbox.io/"
      },
      {
        name: "Streamlit Cloud",
        description:
          "Push a Git repo to get a hosted web IDE for interactive demos, perfect for showcasing the agent UI layer.",
        link: "https://streamlit.io/cloud"
      }
    ]
  },
  {
    title: "Search & External Context",
    subtitle: "Ground the agent with real-time browsing.",
    tags: ["Search APIs", "Tooling"],
    items: [
      {
        name: "Serper.dev API",
        description:
          "Google Search facade with generous free tier (100 queries/day) and structured SERP JSON responses.",
        link: "https://serper.dev/"
      },
      {
        name: "Google Custom Search",
        description:
          "Configurable web search with per-site targeting; integrate via REST tool and cache results to stretch the quota.",
        link: "https://developers.google.com/custom-search"
      }
    ]
  }
];

const resourceTable = [
  {
    category: "Observability",
    tool: "Grafana Cloud (Free Tier)",
    notes:
      "10k active series, 50 GB logs/month, integrates with OpenTelemetry traces from agent runs.",
    link: "https://grafana.com/products/cloud/pricing"
  },
  {
    category: "Task Queue",
    tool: "Temporal Cloud Dev",
    notes:
      "Managed Temporal namespace with generous dev capacity for structured long-running agent workflows.",
    link: "https://temporal.io/pricing"
  },
  {
    category: "Persistent Vector Store",
    tool: "Weaviate Cloud Sandbox",
    notes:
      "Free managed cluster for semantic memory, includes hybrid search, generative modules, and backups.",
    link: "https://weaviate.io/pricing"
  },
  {
    category: "Authentication",
    tool: "Clerk Free Developer Plan",
    notes:
      "Drop-in auth with OAuth providers, user management dashboard, and generous MAU allowance.",
    link: "https://clerk.com/pricing"
  }
];

export default function Page() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <span className="eyebrow">Agent Stack Blueprint</span>
        <h1>Build a Replit-style AI coder with free infrastructure</h1>
        <p>
          Combine these open and free-tier tools to stand up an autonomous coding
          agent that plans, writes, debugs, and ships code from a friendly web
          workspace.
        </p>
      </header>

      <section className="grid">
        {sections.map((section) => (
          <article key={section.title} className="card">
            <div>
              <h2>{section.title}</h2>
              <p>{section.subtitle}</p>
            </div>
            <div className="chip-row">
              {section.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            <ul>
              {section.items.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong> — {item.description}{" "}
                  <a href={item.link} target="_blank" rel="noreferrer">
                    Visit
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <div className="resource-table">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Tool</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {resourceTable.map((entry) => (
              <tr key={entry.tool}>
                <td>{entry.category}</td>
                <td>
                  <a href={entry.link} target="_blank" rel="noreferrer">
                    {entry.tool}
                  </a>
                </td>
                <td>{entry.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="footer-note">
        Tip: Pair the orchestration layer with a resilient sandbox (Dev
        Containers) and route code execution events into observability to iterate
        quickly without burning quota.
      </p>
    </main>
  );
}
