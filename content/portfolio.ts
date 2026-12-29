// Everything the site says lives in this file.

export const profile = {
  name: "Khizar Ali",
  email: "khizar.ali9175@gmail.com",
  phone: "+92 317 7941300",
  location: "Dadyal, AJK, Pakistan",
  github: "https://github.com/Alikhizar142",
  linkedin: "https://www.linkedin.com/in/akrcy/",
  resume: "/khizar-ali-resume.pdf",
  availability: "Available for full-time roles",
  description:
    "AI/ML Engineer and Software Developer focused on building intelligent systems, computer vision applications, and modern web experiences.",
}

export const navigation = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
]

export type Project = {
  slug: string
  title: string
  field: string
  year: string
  summary: string
  problem: string
  approach: string[]
  result: string
  stack: string[]
  github?: string
  demo?: string
  image?: { src: string; width: number; height: number; alt: string }
  figure?: "conversation" | "forecast"
}

export const projects: Project[] = [
  {
    slug: "fetovision",
    title: "FetoVision",
    field: "Medical imaging",
    year: "2025–26",
    summary:
      "Measures fetal head, abdomen and femur from ultrasound, and shows the clinician what the model was looking at.",
    problem:
      "Fetal measurements are usually taken by hand from ultrasound images, which takes time and depends on the person measuring.",
    approach: [
      "U-Net models segment the head, abdomen and femur in ultrasound images and video.",
      "A computer vision step turns each outline into head circumference, abdominal circumference and femur length.",
      "Grad-CAM heatmaps show which parts of the scan influenced the prediction, so a clinician can judge it.",
    ],
    result:
      "A web app that goes from uploading a scan to a measurement report. It was my final year project at FAST-NUCES.",
    stack: ["Python", "TensorFlow", "U-Net", "OpenCV", "Grad-CAM", "React"],
    image: {
      src: "/work/fetovision.webp",
      width: 2000,
      height: 819,
      alt: "FetoVision home page with an ultrasound scan and the heading Fetus Analysis",
    },
  },
  {
    slug: "cold-chain-copilot",
    title: "Cold-Chain Copilot",
    field: "Agentic AI",
    year: "2026",
    summary:
      "Lets dispatchers ask a legacy logistics database and its operating procedures questions in plain English.",
    problem:
      "Shipment data sat in a legacy table with cryptic column names, and the rules for handling problems sat in separate documents.",
    approach: [
      "A LangGraph agent decides whether a question needs the database, the procedures, a risk check, or all three, and runs them in parallel.",
      "Generated SQL is limited to a single read-only query against a clean view, through a database role that can see nothing else.",
      "I audited the data before modelling and found no signal worth training on, so risk checks use transparent rules taken from the procedures.",
    ],
    result:
      "One place to ask about shipments, find the right procedure and check risk, with a dashboard over 32,065 sensor readings.",
    stack: ["LangGraph", "PostgreSQL", "FAISS", "Streamlit", "Docker"],
    github: "https://github.com/Alikhizar142/Cold-chain-logestic",
    image: {
      src: "/work/cold-chain.webp",
      width: 1600,
      height: 812,
      alt: "Cold-Chain Copilot operations dashboard with reading totals and risk by region",
    },
  },
  {
    slug: "askback",
    title: "askback",
    field: "Intelligent automation",
    year: "2026",
    summary: "Lets an AI agent ask you a question on WhatsApp when it gets stuck, then carry on.",
    problem:
      "AI agents stop when they need a decision. If you have stepped away, the work waits until you come back.",
    approach: [
      "An MCP server gives any compatible agent three tools: ask a question, keep waiting for the answer, and send an update.",
      "Every question has its own code, so several agents can share one chat without replies going to the wrong one.",
      "Message signatures are verified, other phone numbers are ignored, and an unanswered question expires instead of counting as a yes.",
    ],
    result: "I use it myself. It asked me for decisions over WhatsApp while this website was being built.",
    stack: ["Python", "MCP", "WhatsApp Cloud API", "SQLite"],
    github: "https://github.com/Alikhizar142/askback",
    figure: "conversation",
  },
  {
    slug: "freight-rate-prediction",
    title: "Freight Rate Prediction",
    field: "Machine learning",
    year: "2026",
    summary: "Predicts the price of a truckload from its route, equipment, weight, date and market index.",
    problem:
      "Truckload prices move with the calendar and the market, and the training data included corrupted rates and one misleading feature.",
    approach: [
      "Corrupted rates are filtered out by comparing price per mile with similar loads.",
      "Calendar effects are modelled separately, then ridge regression and boosted trees are blended to price the load itself.",
      "Models are tested on future months only. That exposed a tempting feature whose relationship flipped from month to month, so I left it out.",
    ],
    result:
      "On a two-month holdout, the mean error was $40 per load against $79 for a median-rate baseline, on the 98.6% of loads with believable rates.",
    stack: ["Python", "scikit-learn", "pandas"],
    github: "https://github.com/Alikhizar142/freight-rate-prediction",
    figure: "forecast",
  },
]

// Real model output: Lexington to Fort Wayne, 360 miles, dry van, 32,000 lb, 1 to 31 December 2025.
export const forecast = [
  820.7, 829.45, 838.56, 842.65, 839.06, 831.24, 826.4, 828.57, 836.87, 846.56, 850.05, 847.12, 839.4,
  834.69, 836.72, 844.75, 854.39, 858.47, 855.33, 847.33, 842.56, 845.22, 853.07, 863.06, 867.19, 863.7,
  855.86, 851.3, 853.69, 862.06, 872.05,
]

export const moreProjects = [
  { title: "Visual Defect Detection", note: "PyTorch training pipeline and API", year: "2026", href: "https://github.com/Alikhizar142/-visual-defect-detection-system" },
  { title: "CareerPilot", note: "Explainable job matching, early version", year: "2026", href: "https://github.com/Alikhizar142/career_pilot" },
  { title: "Pneumonia Detection", note: "Chest X-ray classifier with a web app", year: "2024", href: "https://github.com/Alikhizar142/Pneumonia_Detection" },
  { title: "Facial Emotion Detection", note: "Real-time recognition from a webcam", year: "2024", href: "https://github.com/Alikhizar142/Facial-Emotion-Detection-using-Deep-learning" },
  { title: "Solar System Ontology", note: "Linked data in RDF and OWL", year: "2024", href: "https://github.com/Alikhizar142/Solar-System-Ontology" },
  { title: "School Management System", note: "Full-stack app in PHP and MySQL", year: "2024", href: "https://github.com/Alikhizar142/School-Management-System-SMS" },
]

export const about = {
  lead: "I like the part of AI where a model has to become something people can rely on.",
  body: [
    "I studied artificial intelligence at FAST-NUCES and graduated in 2026. Most of my work sits between computer vision and LLM agents, and I build the interface and backend around it too.",
    "I start with the data. Sometimes that leads to a neural network. Sometimes it shows that a few clear rules will do the job better, and I’m happy to ship those instead.",
  ],
  facts: [
    { label: "Based in", value: "Dadyal, AJK, Pakistan" },
    { label: "Available for", value: "Full-time roles" },
    { label: "Interested in", value: "Medical imaging, agents that ask before acting, honest evaluation" },
  ],
}

export const expertise = [
  { icon: "brain", title: "Artificial Intelligence & Machine Learning", items: ["Python", "scikit-learn", "pandas", "NumPy", "Spark"] },
  { icon: "scan", title: "Computer Vision & Deep Learning", items: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "U-Net", "Grad-CAM"] },
  { icon: "workflow", title: "Generative AI & AI Agents", items: ["LangGraph", "LangChain", "MCP", "FAISS", "Text-to-SQL"] },
  { icon: "layout", title: "Frontend Development", items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Flutter"] },
  { icon: "server", title: "Backend Development", items: ["FastAPI", "Flask", "Streamlit", "PHP"] },
  { icon: "database", title: "Databases & Developer Tools", items: ["PostgreSQL", "MySQL", "SQLite", "Docker", "Git", "Linux"] },
] as const

export type Entry = {
  title: string
  org: string
  place: string
  period: string
  text: string
  honours?: { term: string; award: string }[]
  source?: { label: string; href: string }
}

export const experience: Entry[] = [
  {
    title: "AI Engineer",
    org: "NuSYS Research Lab",
    place: "Peshawar",
    period: "Aug – Sep 2025",
    text: "Built the computer vision module for a multimodal psychology bot, with real-time processing in Flutter using OpenCV and Google ML Kit.",
  },
  {
    title: "Teaching Assistant, Artificial Intelligence",
    org: "FAST-NUCES",
    place: "Peshawar",
    period: "Jan – May 2025",
    text: "Supported labs and student projects, helped debug models, and prepared and graded assignments.",
  },
  {
    title: "AI Intern",
    org: "Sync Intern’s",
    place: "Remote",
    period: "Sep – Oct 2023",
    text: "Built a plant disease classifier with a desktop interface, and a handwritten digit recogniser.",
  },
]

export const education: Entry[] = [
  {
    title: "BS Artificial Intelligence",
    org: "FAST-NUCES",
    place: "Peshawar",
    period: "2022 – 2026",
    text: "GPA 3.5 / 4.0, and on the Dean’s List three times.",
    honours: [
      { term: "First year", award: "Fall 2022" },
      { term: "Second year", award: "Fall 2023" },
      { term: "Fourth year", award: "Spring 2025" },
    ],
    source: { label: "See the university’s list", href: "https://www.nu.edu.pk/Campus/Peshawar/DeanLists" },
  },
]
