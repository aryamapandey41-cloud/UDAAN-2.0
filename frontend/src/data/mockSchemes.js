// Structured Mock Data for Scheme Cards & Features
// This data layout will later seamlessly map to API response payloads

export const MOCK_SCHEMES = [
  {
    id: "ssy",
    name: "Sukanya Samriddhi Yojana",
    category: "Financial Savings & Education",
    targetAudience: "Girl Child below 10 years",
    benefit: "High interest rate (8.2%+ p.a.) with tax deduction under Sec 80C.",
    description: "A small deposit savings scheme for the girl child launched as part of the 'Beti Bachao Beti Padhao' campaign.",
    tag: "Highest Interest Rate",
    icon: "💰"
  },
  {
    id: "bsy",
    name: "Balika Samriddhi Yojana",
    category: "Cash Benefit & Scholarship",
    targetAudience: "BPL Newborn Girls & Students",
    benefit: "Rs. 500 post-birth grant + annual scholarships from Class I to X.",
    description: "A welfare scheme providing post-birth financial grants and annual scholarships to young girls from low-income families.",
    tag: "BPL Support",
    icon: "🎓"
  },
  {
    id: "cbse-udaan",
    name: "CBSE Udaan Scheme",
    category: "Higher Education & Engineering",
    targetAudience: "Girls in Class XI & XII (Science)",
    benefit: "Free online study material, virtual classes & mentoring for JEE prep.",
    description: "Designed to address the low enrollment ratio of girl students in prestigious engineering institutions across India.",
    tag: "Engineering Prep",
    icon: "🚀"
  },
  {
    id: "ksy",
    name: "Kishori Shakti Yojana",
    category: "Health & Skill Empowerment",
    targetAudience: "Adolescent Girls (11-18 years)",
    benefit: "Nutritional support, vocational training & health awareness.",
    description: "A holistic empowerment program under ICDS aimed at improving nutritional and health status while building life skills.",
    tag: "Health & Skills",
    icon: "👩"
  }
];

export const MOCK_FEATURES = [
  {
    icon: "🔍",
    title: "Document-Grounded Q&A",
    desc: "Every answer is retrieved directly from official government scheme guidelines with explicit citations."
  },
  {
    icon: "🎯",
    title: "Personalized Eligibility Matcher",
    desc: "Enter income, age, and education level to instantly identify all qualifying government schemes."
  },
  {
    icon: "🗣️",
    title: "Bilingual Language Support",
    desc: "Query the system in plain English or Hindi (हिंदी) with automatic translation and contextual understanding."
  },
  {
    icon: "📜",
    title: "Clear Application Guidance",
    desc: "Receive step-by-step instructions on required documents, official portals, and application points."
  }
];
