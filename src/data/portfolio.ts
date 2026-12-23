// Edit your content here. Everything comes from your resume.
export const profile = {
  name: "Hanishka Baviskar",
  location: "Pune, Maharashtra, India",
  email: "hanishkabaviskar@gmail.com",
  github: "https://github.com/hanishka-22kar",
  linkedin: "https://www.linkedin.com/in/hanishka-baviskar-42740b296",
};
export const education = [
  ["B.E. Computer Engineering", "Pune Institute of Computer Technology", "Aug 2024 to Jul 2027"],
  ["Diploma in Information Technology", "Mahavir Polytechnic, Nashik", "Dec 2021 to Aug 2024"],
  ["Primary to secondary education", "Kendriya Vidyalaya, AFS Ojhar", "Dec 2011 to Aug 2020"],
];
export const skills: Record<string, string[]> = {
  Languages: ["C++", "Java", "C", "Python", "JavaScript", "HTML", "CSS"],
  Frameworks: ["ReactJS", "Django", "PHP", "Git", "GitHub", "Linux"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB"],
  "Core CS": ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "API Testing"],
};
export type Project = { image?: string; kind: string; name: string; year: string; color: string; stack: string[]; points: string[]; preview: string[]; repo: string; demo: string };
// Add repo and demo URLs below. Empty strings show a placeholder.
export const projects: Project[] = [
  { name: "WarCast", kind: "AI news aggregator", year: "2025", color: "#4a2236", repo: "", demo: "",
    stack: ["GenAI", "React JS", "Django", "Python"],
    points: ["Defense-centric AI news aggregator curating multilingual content from 10+ sources.", "Filters for military, air force, navy and cybercrime news.", "Translation with an 85% accuracy rate."],
    preview: ["Filter: Military, Air force, Navy", "Sample headline (placeholder)", "Translate to your language"] },
  { name: "IntelliParse", kind: "Offline document intelligence", year: "2026", color: "#56644f", repo: "", demo: "",
    stack: ["Agentic AI", "LangChain", "EasyOCR", "YOLO", "Scikit-learn", "LLMs", "Python"],
    points: ["Offline PDF parser and summarizer that extracts structured information from complex documents.", "90%+ layout detection accuracy with a model under 200 MB.", "CPU-only inference for offline environments."],
    preview: ["sample.pdf (placeholder)", "Detected: title, table, text", "Summary appears here"] },
  { name: "CyberAstra", kind: "Website threat detection", year: "2024", color: "#2c3442", repo: "", demo: "",
    stack: ["Python", "Machine Learning"],
    points: ["Web app that detects cyber threats to websites.", "Darkweb leak scanner and clickjacking detector.", "NMAP scanner with 89% accuracy rate, plus SQL injection URL checks."],
    preview: ["Target: example.com", "Clickjacking check", "SQL injection check"] },
];
export const experience = [
  { role: "Software Engineer", org: "FuzenApps Solutions Pvt. Ltd.", place: "Pune", when: "Jan 2026 to Mar 2026",
    points: ["Developed and customized an Admission Management System, streamlining workflows.", "Designed, tested and optimized AI features through prompt engineering.", "Optimized the web app for performance, accessibility and scalability."] },
  { role: "Frontend Developer and Backend API Intern", org: "Astraeus Next Gen Pvt. Ltd.", place: "Pune", when: "13 Aug 2025 to 18 Oct 2025",
    points: ["Developed and integrated REST APIs and UI/UX design.", "Designed and optimised UI elements to align front-end and back-end logic.", "Helped implement features that improved performance and usability."] },
  { role: "Software Developer Intern", org: "HAL (Hindustan Aeronautics Limited)", place: "Ojhar, Nashik", when: "8 Jul 2023 to 8 Aug 2023",
    points: ["Worked with an ERP system automating payroll, work assignments and tracking.", "Explored server infrastructure and supported MRO operations.", "Contributed to the CPPC billing and payments module and studied 150+ hangars.", "Gained insight into aircraft manufacturing and air traffic control."] },
];
export const achievements = [
  ["1st prize, NeuroHack", "24-hour hackathon at COEP Mindspark 2025, building WarCast."],
  ["2nd prize, IT QUEST", "Project competition at KKW Polytechnic 2K24, for CyberAstra."],
  ["2nd prize, MAP-FEST", "C coding competition at Matoshri Aasarabai Polytechnic, 2023."],
];
