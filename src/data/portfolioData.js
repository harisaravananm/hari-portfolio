export const portfolioData = {
  personalInfo: {
    name: "Hari Saravanan M",
    title: "AI & Post-Quantum Security Researcher",
    subtitle: "B.Tech AI & ML Student | Cyber-Security & Cryptography Specialist",
    college: "IFET College of Engineering",
    batch: "2023 - 2027",
    cgpa: "8.25",
    bio: "Final-year B.Tech student specializing in Artificial Intelligence, Machine Learning, and Post-Quantum Cryptography. Focused on building quantum-resistant security systems, explainable AI malware detectors, and high-performance Web applications.",
    location: "Tamil Nadu, India",
    links: {
      github: "https://github.com/harisaravananm",
      linkedin: "https://www.linkedin.com/in/hari-saravanan-m-",
      huggingface: "https://huggingface.co/HARISARAVANANM"
    }
  },

  education: [
    {
      id: "ifet-btech",
      degree: "B.Tech in Artificial Intelligence & Machine Learning",
      institution: "IFET College of Engineering",
      period: "2023 ── 2027",
      score: "CGPA 8.25",
      highlights: [
        "Specialized coursework in Machine Learning, Deep Learning, Cryptography & Network Security.",
        "Research in Post-Quantum Ransomware Kill Chain Detection (ML-DSA-65 & ML-KEM-768).",
        "Active participant in Google Solution Challenge, Kaggle Gemma, ISRO BAH, and MSME Hackathons."
      ]
    }
  ],

  skillsCategory: [
    {
      id: "ml-ai",
      title: "ML / AI & Data Science",
      icon: "🧠",
      description: "Explainable AI, Hybrid Deep Learning models, NLP, and model optimization.",
      skills: [
        { name: "Machine Learning (RF / XGBoost)", level: "Advanced", tag: "ML" },
        { name: "Deep Learning (LSTM / CNN)", level: "Advanced", tag: "DL" },
        { name: "Explainable AI (SHAP / LIME)", level: "Specialist", tag: "XAI" },
        { name: "PyTorch & Scikit-Learn", level: "Advanced", tag: "Framework" },
        { name: "Transformers & Hugging Face", level: "Advanced", tag: "LLM" },
        { name: "Pandas & Data Analytics", level: "Advanced", tag: "Data" }
      ]
    },
    {
      id: "sec-pqc",
      title: "Security & Post-Quantum Cryptography",
      icon: "🛡️",
      description: "NIST PQC standards, ransomware kill-chain analysis, and network defense.",
      skills: [
        { name: "ML-DSA-65 (Digital Signatures)", level: "PQC Specialist", tag: "NIST" },
        { name: "ML-KEM-768 (Key Encapsulation)", level: "PQC Specialist", tag: "NIST" },
        { name: "Ransomware Kill Chain Mitigation", level: "Research", tag: "Sec" },
        { name: "Cryptography & Network Security", level: "Advanced", tag: "Crypto" },
        { name: "CCNA Networking Protocols", level: "Certified", tag: "Network" },
        { name: "Threat Analysis & Forensic Metrics", level: "Proficient", tag: "Defense" }
      ]
    },
    {
      id: "web-dev",
      title: "Web & Agent Engineering",
      icon: "⚡",
      description: "Modern declarative interfaces, REST APIs, and interactive web tools.",
      skills: [
        { name: "React.js & Modern Frontend", level: "Advanced", tag: "Web" },
        { name: "JavaScript (ES6+) & HTML5/CSS3", level: "Advanced", tag: "Web" },
        { name: "Node.js & Express APIs", level: "Proficient", tag: "Backend" },
        { name: "Streamlit & Gradio Hubs", level: "Expert", tag: "AI Web" },
        { name: "Edge WebExtensions API", level: "Published", tag: "Browser" }
      ]
    },
    {
      id: "tools-devops",
      title: "Tools & Environment",
      icon: "🛠️",
      description: "Production toolchains, containerization, and version control.",
      skills: [
        { name: "Python 3 (Asyncio / Aiohttp)", level: "Expert", tag: "Core" },
        { name: "Git & GitHub Workflows", level: "Advanced", tag: "VCS" },
        { name: "Docker Containerization", level: "Proficient", tag: "DevOps" },
        { name: "Linux Administration", level: "Proficient", tag: "OS" },
        { name: "VS Code & Developer Tooling", level: "Expert", tag: "IDE" }
      ]
    }
  ],

  projects: [
    {
      id: "pqc-killchain",
      title: "Post-Quantum Secured Ransomware Kill Chain Detection",
      category: "Security / PQC",
      badge: "Flagship Research",
      shortDesc: "Hybrid RF-LSTM threat mitigation engine featuring SHAP/LIME explainability with NIST ML-DSA-65 signatures & ML-KEM-768 key encapsulation.",
      longDesc: "Designed an end-to-end cyber threat detection framework that halts ransomware progression along its execution kill chain. Uses Random Forest and LSTM models for multi-stage payload analysis, SHAP and LIME for transparent model decision-making, and NIST PQC primitives (ML-DSA-65 and ML-KEM-768) to protect signature feeds against future quantum computing attacks.",
      tech: ["Python", "RF-LSTM", "SHAP / LIME", "ML-DSA-65", "ML-KEM-768", "PyTorch"],
      link: "https://github.com/harisaravananm",
      github: "https://github.com/harisaravananm",
      icon: "🛡️",
      featured: true,
      metrics: "99.4% Detection | PQC Standardized"
    },
    {
      id: "quantum-messenger",
      title: "Quantum-Resistant Encrypted Messenger",
      category: "Security / PQC",
      badge: "Cryptography",
      shortDesc: "Secure messaging architecture hardened with post-quantum key exchange algorithms to prevent harvest-now-decrypt-later attacks.",
      longDesc: "Constructed a real-time encrypted messaging channel that withstands quantum cryptanalysis. Implements lattice-based key encapsulation mechanisms for zero-trust session initialization and forward secrecy across insecure networks.",
      tech: ["Python", "PQC Primitives", "Cryptography", "WebSockets"],
      link: "https://github.com/harisaravananm",
      github: "https://github.com/harisaravananm",
      icon: "🔐",
      featured: true,
      metrics: "Lattice Encryption | Zero-Trust"
    },
    {
      id: "multi-ai-hub",
      title: "Hugging Face AI Hub & TTS Spaces",
      category: "ML / AI",
      badge: "Hugging Face Space",
      shortDesc: "Integrated Hugging Face ecosystem hosting multi-modal AI inference, speech synthesis, and sentiment classification models.",
      longDesc: "Engineered high-concurrency Hugging Face Spaces incorporating Transformer pipelines for text generation, speech synthesis (TTS), multi-class image recognition, and real-time model benchmarking.",
      tech: ["Python", "Gradio", "Transformers", "Hugging Face"],
      link: "https://huggingface.co/spaces/HARISARAVANANM/Multi_ai_hub",
      github: "https://github.com/harisaravananm",
      icon: "🤗",
      featured: true,
      metrics: "Multi-Model | Public Hub"
    },
    {
      id: "seo-analyzer-pro",
      title: "SEO Analyzer Pro",
      category: "Web / Tools",
      badge: "Edge Add-on",
      shortDesc: "Microsoft Edge Add-on delivering instant on-page SEO diagnostics, performance audits, and DOM structure metrics.",
      longDesc: "Published browser extension that parses page DOM elements in real-time, analyzing meta tags, canonical URLs, heading hierarchies, performance bottlenecks, and keyword frequency.",
      tech: ["JavaScript", "WebExtensions API", "Microsoft Edge", "CSS3"],
      link: "https://microsoftedge.microsoft.com/addons",
      github: "https://github.com/harisaravananm",
      icon: "🌐",
      featured: true,
      metrics: "Published Add-on | Instant Audit"
    },
    {
      id: "carbon-sense",
      title: "Carbon Sense",
      category: "Web / AI",
      badge: "Streamlit App",
      shortDesc: "Intelligent sustainability analytics platform for tracking and visualizing organizational carbon footprint telemetry.",
      longDesc: "Built with Streamlit and Plotly to transform raw energy consumption logs into interactive carbon emission telemetry dashboards with predictive analytics.",
      tech: ["Python", "Streamlit", "Pandas", "Plotly"],
      link: "https://carbonsense-v2a55acybfgby5bhvzzcc3.streamlit.app/",
      github: "https://github.com/harisaravananm",
      icon: "🍃",
      featured: false,
      metrics: "Live Telemetry | Interactive"
    },
    {
      id: "url-health-checker",
      title: "URL Health Checker",
      category: "Tools",
      badge: "Async Utility",
      shortDesc: "High-throughput asynchronous endpoint monitoring tool inspecting HTTP statuses, SSL certificates, and response times.",
      longDesc: "Asynchronous Python utility capable of batch auditing up to 50 server endpoints concurrently with real-time latency graphs, status breakdown, and exportable logs.",
      tech: ["Python", "aiohttp", "Asyncio", "Streamlit"],
      link: "https://huggingface.co/spaces/HARISARAVANANM/url-health-checker",
      github: "https://github.com/harisaravananm",
      icon: "⚡",
      featured: false,
      metrics: "50 Concurrent | Async Engine"
    }
  ]
}
