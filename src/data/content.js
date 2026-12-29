import projectsData from './projects.json'
import skillsData from './skills.json'
import experienceData from './experience.json'
import certsData from './certs-metadata.json'

const projectCategories = ['All', ...Array.from(new Set(projectsData.map((p) => p.category)))]
const certCategories = ['all', ...Array.from(new Set(certsData.map((c) => c.category)))]

export const portfolioContent = {
  personalInfo: {
    name: "Hari Saravanan M",
    title: "AI & Post-Quantum Security Researcher",
    statusLine: "B.Tech 2027",
    subtitle: "B.Tech AI & ML Student | Cyber-Security & Cryptography Specialist",
    college: "IFET College of Engineering",
    batch: "2023 - 2027",
    cgpa: "8.25",
    valueStatement: "Bridging artificial intelligence, cybersecurity, and post-quantum cryptography to engineer quantum-resistant systems and explainable malware defenses.",
    bio: "Final-year B.Tech student specializing in Artificial Intelligence, Machine Learning, and Post-Quantum Cryptography. Focused on building quantum-resistant security systems, explainable AI malware detectors, and high-performance Web applications.",
    location: "Tamil Nadu, India",
    email: "mharisaravanan@gmail.com",
    resumeUrl: "/Hari_Saravanan_M_Resume_Final.pdf",
    links: {
      github: "https://github.com/harisaravananm",
      linkedin: "https://www.linkedin.com/in/hari-saravanan-m-",
      huggingface: "https://huggingface.co/HARISARAVANANM"
    }
  },

  // Derived dynamically from data files so adding/removing an entry updates counts automatically
  stats: [
    { label: "Academic CGPA", value: "8.25", numeric: 8.25, decimals: 2, suffix: "" },
    { label: "Selected Projects", value: String(projectsData.length), numeric: projectsData.length, decimals: 0, suffix: "" },
    { label: "Workshops & Certs", value: String(certsData.length), numeric: certsData.length, decimals: 0, suffix: "" }
  ],

  about: {
    headline: "Engineering Quantum-Resistant Cyber Systems & Explainable AI Architectures",
    paragraphs: [
      "Hello! I'm Hari Saravanan M, a final-year B.Tech student in Artificial Intelligence & Machine Learning at IFET College of Engineering (2023-2027) with a CGPA of 8.25.",
      "My core research domain bridges Machine Learning and Post-Quantum Cryptography (PQC). I specialize in engineering ransomware kill-chain detection models powered by hybrid RF-LSTM architectures with SHAP/LIME explainability, integrated with NIST-standardized cryptographic algorithms like ML-DSA-65 and ML-KEM-768.",
      "Beyond academic research, I actively compete in high-impact national and global challenges including the Google Solution Challenge, Kaggle Gemma, ISRO BAH, and MSME Hackathons. I am looking for advanced research or engineering roles in AI security, applied cryptography, and systems development."
    ],
    lookingFor: "Challenging roles or research opportunities in Post-Quantum Cryptography, AI Security, and Scalable Full-Stack Engineering."
  },

  projects: projectsData,
  projectCategories,
  skills: skillsData,
  experience: experienceData,
  certificates: certsData,
  certCategories,

  education: [
    {
      id: "ifet-btech",
      degree: "B.Tech in Artificial Intelligence & Machine Learning",
      institution: "IFET College of Engineering",
      period: "2023 - 2027",
      score: "CGPA 8.25",
      highlights: [
        "Specialized coursework in Machine Learning, Deep Learning, Cryptography & Network Security.",
        "Research in Post-Quantum Ransomware Kill Chain Detection (ML-DSA-65 & ML-KEM-768).",
        "Prize Winner, Hack Vector (National Science Day 2026) and participant in Google Solution Challenge, Kaggle Gemma, ISRO BAH, and MSME Hackathons."
      ]
    }
  ]
}
