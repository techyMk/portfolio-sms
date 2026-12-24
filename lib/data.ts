/**
 * Single source of truth for the site's text. Edit here; no component changes
 * needed.
 */

export const site = {
  name: "Senthil Murugan Sakthivel",
  firstName: "Senthil Murugan",
  lastName: "Sakthivel",
  role: "Mechanical Engineer",
  fields: ["Thermal Sciences", "Computational Fluid Dynamics"],
  tagline: "Mechanical Engineer | Thermal Sciences | Computational Fluid Dynamics",
  description:
    "Senthil Murugan Sakthivel is a Mechanical Engineer and M.Tech student at IIT Gandhinagar working in thermal sciences, fluid mechanics and computational fluid dynamics.",
  // Must start with https:// and have no trailing slash.
  url: "https://portfolio-sms-gamma.vercel.app",
  email: "senthilmurugansakthivel@gmail.com",
  location: "Gandhinagar, India",
  motto: ["Dream", "Learn", "Engineer"],
  closing: "A journey of learning... towards greater impact.",
};

/** Links with an empty url stay hidden everywhere until one is added. */
export const socials: { id: "linkedin" | "github" | "youtube"; label: string; url: string }[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/senthil-murugan-sakthivel-08a53b251/",
  },
  { id: "github", label: "GitHub", url: "" },
  { id: "youtube", label: "YouTube", url: "" },
];

/** The resume appears once public/assets/resume.pdf exists (see next.config.ts). */
export const resumeUrl = process.env.HAS_RESUME ? "/assets/resume.pdf" : "";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export const home = {
  intro:
    "I am a Mechanical Engineer currently pursuing my M.Tech at IIT Gandhinagar, with industrial experience in project planning and execution at Larsen & Toubro.",
  about: [
    "My interests lie in Thermal Engineering, Fluid Mechanics, Computational Fluid Dynamics and advanced engineering research.",
    "I enjoy understanding complex engineering problems, exploring numerical solutions and transforming theoretical knowledge into practical engineering insights.",
  ],
  connect:
    "Whether you are a researcher, professor, engineering professional, recruiter or someone interested in engineering, I would be happy to connect.",
};

export const journey = [
  {
    kind: "study",
    org: "IIT Gandhinagar",
    detail: "M.Tech, Mechanical Engineering",
    period: "2026 – Present",
  },
  {
    kind: "work",
    org: "Larsen & Toubro Limited",
    detail: "Graduate Engineer Trainee, Site Planning & Execution",
    period: "2024 – 2025",
  },
  {
    kind: "study",
    org: "Government College of Engineering, Salem",
    detail: "B.E., Mechanical Engineering",
    period: "2020 – 2024",
  },
] as const;

export const about = {
  title: "Engineering Beyond Boundaries",
  body: [
    "My journey in Mechanical Engineering has been shaped by three important experiences: academic learning, industrial exposure and continuous exploration of engineering research.",
    "I completed my B.E. in Mechanical Engineering from Government College of Engineering, Salem, graduating with a CGPA of 8.83/10.",
    "My professional journey began at Larsen & Toubro, where I worked as a Graduate Engineer Trainee in the Metals & Minerals IC. I gained industrial exposure through large-scale projects at Tata Steel, Jamshedpur, particularly in LD Converter replacement, blast furnace relining, shutdown planning and site execution.",
    "Working in an industrial environment helped me understand the importance of engineering coordination, planning, technical decision-making and execution under challenging project conditions.",
    "Currently, I am pursuing my M.Tech in Mechanical Engineering at IIT Gandhinagar, where I am developing my knowledge in advanced engineering concepts, thermal sciences, fluid mechanics and computational methods.",
    "I am particularly interested in understanding complex fluid-flow phenomena, numerical simulations, thermal systems and their applications in real-world engineering problems.",
  ],
  approach: {
    title: "My Approach",
    body: [
      "I believe engineering is not simply about knowing formulas or operating software. It is about understanding the physics behind a problem, developing a logical approach and finding a technically sound solution.",
      "My long-term objective is to build a career in Research and Development, contributing to meaningful engineering innovations.",
    ],
  },
  philosophy: {
    title: "Beyond Degrees and Designations",
    intro: "I believe every stage of a career contributes something valuable.",
    pillars: [
      { title: "Industrial experience", text: "teaches execution." },
      { title: "Academic learning", text: "develops understanding." },
      { title: "Research", text: "encourages questioning, investigation and innovation." },
    ],
    body: [
      "My objective is to bring these three dimensions together.",
      "I am continuously learning, exploring new technologies and working towards becoming a capable engineering professional.",
    ],
  },
};

export type Experience = {
  org: string;
  division: string;
  position: string;
  location: string;
  period: string;
  overview: string[];
  groups: { title: string; items: string[] }[];
  learning: string;
};

export const experience: Experience[] = [
  {
    org: "Larsen & Toubro Limited",
    division: "Metals & Minerals IC",
    position: "Graduate Engineer Trainee – Site Planning & Execution",
    location: "Tata Steel, Jamshedpur, India",
    // Add months only after checking the official dates.
    period: "2024 – 2025",
    overview: [
      "Worked on large-scale industrial projects involving LD Converter replacement and Blast Furnace relining at Tata Steel, Jamshedpur.",
      "My responsibilities involved shutdown planning, schedule preparation, progress monitoring and site execution coordination.",
    ],
    groups: [
      {
        title: "Shutdown Planning and Scheduling",
        items: [
          "Independently prepared the complete pre-shutdown schedule for LD1 and LD2 converters and their associated Gas Recovery Stations.",
          "Developed project schedules using Microsoft Project and Primavera P6.",
          "Coordinated activities to support execution of critical shutdown milestones.",
        ],
      },
      {
        title: "Project Monitoring",
        items: [
          "Monitored project progress against established baseline schedules.",
          "Coordinated manpower, materials and equipment requirements.",
          "Supported timely completion of critical project milestones.",
        ],
      },
      {
        title: "Site Execution",
        items: [
          "Supported site execution activities for Gas Recovery Station works.",
          "Contributed to fabrication of vessel dismantling structures during shutdowns.",
          "Participated in industrial project coordination and execution activities.",
        ],
      },
      {
        title: "Industrial Project Exposure",
        items: [
          "LD Converter replacement projects.",
          "Blast Furnace relining.",
          "Gas Recovery Station works.",
          "Vessel dismantling and associated structural fabrication activities.",
        ],
      },
    ],
    learning:
      "The L&T experience provided practical exposure to industrial project management, shutdown execution, interdisciplinary coordination and real-world engineering challenges.",
  },
];

export type Education = {
  org: string;
  degree: string;
  department: string;
  period: string;
  score?: string;
  interests?: string[];
  text?: string;
  project?: { title: string; text: string; slug: string };
};

export const education: Education[] = [
  {
    org: "Indian Institute of Technology Gandhinagar",
    degree: "Master of Technology (M.Tech)",
    department: "Mechanical Engineering",
    period: "July 2026 – Present",
    interests: [
      "Thermal Engineering",
      "Fluid Mechanics",
      "Computational Fluid Dynamics",
      "Numerical Methods",
      "Advanced Energy Systems",
      "Heat Transfer",
    ],
    text: "My postgraduate studies are focused on strengthening my understanding of advanced mechanical engineering concepts and developing the computational and analytical skills required for engineering research.",
  },
  {
    org: "Government College of Engineering, Salem",
    degree: "Bachelor of Engineering (B.E.)",
    department: "Mechanical Engineering",
    period: "2020 – 2024",
    score: "CGPA 8.83/10",
    project: {
      title:
        "The Use of Vortex Generators in Cooling Performance of Li-ion Battery with Non-Uniform Channels in Electric Vehicles",
      text: "The project explored the use of vortex generators in improving the cooling performance of lithium-ion battery arrangements with non-uniform cooling channels.",
      slug: "battery-cooling-vortex-generators",
    },
  },
];

export const research = {
  title: "Exploring the Science Behind Engineering",
  intro:
    "My research interests revolve around understanding physical phenomena through theoretical analysis, computational methods and numerical simulations.",
  areas: [
    {
      title: "Thermal Engineering and Heat Transfer",
      text: "Exploring heat-transfer mechanisms and thermal management challenges in engineering systems.",
      topics: [
        "Convective heat transfer",
        "Thermal management",
        "Energy systems",
        "Advanced cooling techniques",
        "Thermal-fluid interactions",
      ],
    },
    {
      title: "Computational Fluid Dynamics",
      text: "Interested in numerical modelling and simulation of fluid-flow phenomena to understand complex engineering problems.",
      topics: [
        "Fluid-flow modelling",
        "Numerical methods",
        "Vorticity and flow structures",
        "Flow instability",
        "Computational simulations",
      ],
    },
    {
      title: "Fluid Mechanics",
      text: "Understanding fundamental and advanced fluid-flow behaviour, including vortex dynamics, flow interactions and transport phenomena.",
      topics: [],
    },
    {
      title: "Advanced Thermal Systems",
      text: "Exploring advanced thermal systems, cooling technologies, energy conversion and their applications in modern engineering.",
      topics: [],
    },
  ],
  goal: {
    title: "Research and Development",
    text: "My long-term goal is to work on challenging engineering problems that require a combination of physics, numerical modelling, computational tools and innovative thinking.",
  },
  /** Publications and presentations. The section appears with the first entry. */
  outputs: [] as {
    type: "Publication" | "Presentation";
    title: string;
    venue: string;
    year: string;
    url?: string;
  }[],
};

export type Project = {
  slug: string;
  title: string;
  category: string[];
  overview: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  sections: { title: string; text?: string; items?: string[] }[];
  status: string;
};

export const projects: Project[] = [
  {
    slug: "vortex-merging",
    title: "Numerical Simulation of Vortex Merging",
    category: ["Computational Fluid Dynamics", "Fluid Mechanics"],
    overview:
      "Numerical investigation of the merging dynamics of two co-rotating vortices, focusing on the influence of Reynolds number and initial vortex separation.",
    image: "/assets/flows/vortex.webp",
    imageAlt: "Two co-rotating vortices joining, glowing against black",
    imageNote: "Simulated for this website. Not a result from the project.",
    sections: [
      {
        title: "Problem Statement",
        text: "Numerical Investigation of the Effects of Reynolds Number and Initial Vortex Separation on the Merging Dynamics of Two Co-Rotating Vortices.",
      },
      {
        title: "Research Objectives",
        items: [
          "Investigate the merging behaviour of two co-rotating vortices.",
          "Understand the influence of Reynolds number.",
          "Study the effect of initial vortex separation.",
          "Analyse vorticity distribution and velocity fields.",
          "Investigate vortex-core interactions and merging time.",
        ],
      },
      {
        title: "Parameters of Interest",
        items: [
          "Reynolds number",
          "Initial vortex separation",
          "Vorticity distribution",
          "Velocity field",
          "Vortex-core evolution",
          "Merging dynamics",
        ],
      },
    ],
    status: "Academic CFD project – IIT Gandhinagar",
  },
  {
    slug: "ld-converter-replacement",
    title: "LD Converter Replacement",
    category: ["Industrial Engineering", "Project Execution"],
    overview:
      "Industrial project exposure through LD Converter replacement works at Tata Steel, Jamshedpur, during my tenure at Larsen & Toubro.",
    image: "/assets/stock/steel.webp",
    imageAlt: "Ladle of molten metal inside a steel works",
    imageNote: "Stock photo. Not the project site.",
    sections: [
      {
        title: "Key Contributions",
        items: [
          "Pre-shutdown planning for LD1 and LD2 converters.",
          "Scheduling associated Gas Recovery Station activities.",
          "Progress monitoring against baseline schedules.",
          "Site coordination during shutdown execution.",
          "Support for vessel dismantling structure fabrication.",
        ],
      },
    ],
    status: "Professional industrial experience at L&T",
  },
  {
    slug: "battery-cooling-vortex-generators",
    title: "Li-ion Battery Cooling with Vortex Generators",
    category: ["Thermal Engineering", "Heat Transfer"],
    overview:
      "Undergraduate final-year project investigating the use of vortex generators to improve cooling performance in lithium-ion battery systems with non-uniform channels in electric vehicles.",
    image: "/assets/stock/ev.webp",
    imageAlt: "Electric cars connected to chargers",
    imageNote: "Stock photo. Not from the project.",
    sections: [
      {
        title: "Full Project Title",
        text: "The Use of Vortex Generators in Cooling Performance of Li-ion Battery with Non-Uniform Channels in Electric Vehicles.",
      },
    ],
    status: "Completed undergraduate academic project",
  },
];

/** Shown in the row of figures on the home page. */
export const facts = [
  { value: "8.83", label: "B.E. CGPA out of 10" },
  { value: "2024–25", label: "Industrial work at L&T" },
  { value: "3", label: "Professional certifications" },
];

/** Tilted pictures on the home page. Decorative. */
export const flowGallery = [
  "/assets/flows/jet.webp",
  "/assets/stock/smoke.webp",
  "/assets/stock/film.webp",
  "/assets/stock/smoke-blue.webp",
  "/assets/stock/blades.webp",
  "/assets/stock/smoke-gold.webp",
];

export const skills: { title: string; items: { name: string; note?: string }[] }[] = [
  {
    title: "Computational and Simulation Tools",
    items: [
      { name: "ANSYS Fluent", note: "CFD modelling and simulation" },
      { name: "MATLAB", note: "Numerical computation and engineering analysis" },
      { name: "SolidWorks", note: "Mechanical CAD and geometry modelling" },
      { name: "Python", note: "Developing programming and computational skills" },
    ],
  },
  {
    title: "Project Management Tools",
    items: [{ name: "Primavera P6" }, { name: "Microsoft Project" }, { name: "Microsoft Excel" }],
  },
  {
    title: "Engineering Knowledge",
    items: [
      { name: "Fluid Mechanics" },
      { name: "Thermodynamics" },
      { name: "Heat Transfer" },
      { name: "Computational Fluid Dynamics" },
      { name: "Numerical Methods" },
      { name: "Thermal Engineering" },
      { name: "Industrial Project Planning and Execution" },
    ],
  },
  {
    title: "Professional Skills",
    items: [
      { name: "Engineering problem-solving" },
      { name: "Technical analysis" },
      { name: "Project coordination" },
      { name: "Time management" },
      { name: "Team collaboration" },
      { name: "Effective communication" },
    ],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  platform?: string;
  text: string;
  /** Direct link to the certificate or the issuer's verification page. */
  url: string;
  /** Optional PDF in public/, e.g. "/assets/certificates/primavera-p6.pdf". */
  pdf?: string;
};

/** "View Certificate" activates as soon as url or pdf is filled in. */
export const certifications: Certification[] = [
  {
    title: "Construction Project Management",
    issuer: "Columbia University",
    platform: "Coursera",
    text: "Completed a course in Construction Project Management, developing knowledge of project management principles and practices relevant to construction and engineering projects.",
    url: "",
  },
  {
    title: "Primavera P6",
    issuer: "Udemy",
    text: "Certificate of Completion in Primavera P6, supporting my knowledge of project scheduling and planning tools.",
    url: "",
  },
  {
    title: "Basics of Automation in Manufacturing",
    issuer: "NPTEL",
    text: "Completed the NPTEL course covering fundamentals of automation in manufacturing.",
    url: "",
  },
];

export const teaching = {
  title: "Making Engineering Easier to Understand",
  body: [
    "I enjoy exploring engineering concepts and explaining technical subjects in a logical and understandable manner.",
    "My interest in teaching comes from the belief that strong fundamentals are essential for solving advanced engineering problems.",
  ],
  areas: [
    "Engineering Mathematics",
    "Thermodynamics",
    "Fluid Mechanics",
    "Heat Transfer",
    "Fundamentals of Mechanical Engineering",
    "Introduction to CFD",
  ],
  future: [
    "Educational video content",
    "Engineering tutorials",
    "Online learning resources",
    "Academic guidance",
  ],
};

export const contact = {
  title: "Let's Connect and Collaborate",
  body: [
    home.connect,
    "For professional opportunities, research discussions, academic collaboration and knowledge-sharing initiatives, feel free to reach out.",
  ],
};
