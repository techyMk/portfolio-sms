/**
 * Single source of truth for all portfolio content.
 * Swap placeholder values (name, links, images) without touching components.
 */

export const site = {
  name: "Senthil Murugan",
  title: "Senthil Murugan — Computational Fluid Dynamics Engineer",
  description:
    "Portfolio of Senthil Murugan — CFD engineer specializing in CFD analysis, thermal optimization, and computational engineering research at IIT Gandhinagar.",
  // TODO: replace with deployed URL — must start with https:// (new URL() in
  // app/layout.tsx fails the build otherwise) and have no trailing slash
  url: "https://example.com",
  email: "hello@example.com", // TODO: replace
  linkedin: "https://www.linkedin.com/in/username", // TODO: replace
  github: "https://github.com/username", // TODO: replace
  resume: "/assets/resume.pdf",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Computational Fluid Dynamics Engineer",
  // Line split balanced so the lockup holds three lines in the 7-col hero
  heading: {
    line1: "Engineering the Future",
    line2: "Through Thermal Sciences &",
    line3: "Computational Fluid Dynamics",
  },
  description:
    "Driven by innovation in thermal sciences, numerical simulations, and engineering research, specializing in CFD analysis, thermal optimization, and computational engineering solutions.",
  // The plate is a frame from a real simulation committed to this repo —
  // regenerate with `node scripts/simulate-hero.js`.
  plate: {
    src: "/assets/images/hero-plate.png",
    alt: "Velocity-magnitude field of vortex shedding behind a circular cylinder",
    hint: "Velocity magnitude · vortex street",
    caption:
      "Vortex shedding past a circular cylinder — velocity magnitude, lattice-Boltzmann (D2Q9), Re ≈ 160",
  },
  image: {
    src: "/assets/images/hero.jpg",
    alt: "Portrait of Senthil Murugan",
    hint: "Portrait",
    caption: "Senthil Murugan",
  },
};

export const about = {
  body: "I'm driven by a deep fascination with the intricacies of thermal sciences and a clear goal to become a master in Computational Fluid Dynamics. My journey reflects a commitment to pushing the boundaries of mechanical engineering, beginning with industry experience and evolving into advanced research at IIT Gandhinagar.",
  image: {
    src: "/assets/images/about.jpg",
    alt: "Researcher working on thermal engineering simulation in laboratory",
    hint: "Thermal engineering · research lab",
    caption: "Thermal engineering laboratory, IIT Gandhinagar",
  },
  // Facts only — rendered as a ruled spec list, not animated stat cards.
  specs: [
    { key: "Affiliation", value: "IIT Gandhinagar — Research" },
    { key: "Prev", value: "L&T Minerals & Metals, 2024–25" },
    { key: "GATE", value: "Qualified — Engineering Sciences (XE)" },
    { key: "Focus", value: "Thermal sciences / CFD" },
  ],
};

export type SkillItem = { name: string };
export type SkillCategory = { category: string; items: SkillItem[] };

export const skills: SkillCategory[] = [
  {
    category: "Design Software",
    items: [
      { name: "AutoCAD" },
      { name: "CATIA" },
    ],
  },
  {
    category: "CFD & Simulation",
    items: [
      { name: "ANSYS Fluent" },
      { name: "OpenFOAM" },
    ],
  },
  {
    category: "Programming",
    items: [
      { name: "Python" },
      { name: "Google Gemini" },
      { name: "Google Colab" },
      { name: "MATLAB Simulink" },
    ],
  },
  {
    category: "Project Management",
    items: [
      { name: "Microsoft Project" },
      { name: "Primavera P6" },
    ],
  },
  {
    category: "Documentation",
    items: [
      { name: "Microsoft Excel" },
      { name: "Microsoft Word" },
      { name: "Microsoft PowerPoint" },
    ],
  },
];

export const experience = [
  {
    company: "Larsen & Toubro",
    division: "L&T Minerals and Metals",
    duration: "July 2024 — June 2025",
    position: "Construction Planning Engineer",
    points: [
      "Managed complete pre-shutdown and shutdown scheduling for Tata Steel Jamshedpur LD1 and LD2 vessel revamping projects along with the Gas Recovery Station.",
      "Worked as Execution Engineer for Argon Piping erection.",
      "Contributed to Gas Recovery Station construction.",
    ],
    image: {
      src: "/assets/images/lnt-project.jpg",
      alt: "Industrial steel plant construction with pipelines",
      hint: "Steel plant · piping erection",
      caption: "LD1/LD2 vessel revamp, Tata Steel Jamshedpur",
    },
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: { src: string; alt: string; hint: string; caption: string };
  /** case-study / repo URL — the card's "View Details" link renders once set */
  link?: string;
};

export const projects: { cfd: Project[]; design: Project[] } = {
  cfd: [
    {
      title: "EV Battery Pack Thermal Management",
      description:
        "CFD study of lithium-ion battery cooling strategies — comparing air and liquid cold-plate configurations to minimize peak cell temperature and thermal gradients.",
      tech: ["ANSYS Fluent", "Conjugate Heat Transfer", "Python"],
      image: {
        src: "/assets/projects/cfd-1.jpg",
        alt: "Battery pack thermal management simulation contours",
        hint: "Temperature contours · battery module",
        caption: "Temperature contours, battery module",
      },
    },
    {
      title: "Conjugate Heat Transfer of Pin-Fin Heat Sink",
      description:
        "Numerical analysis of forced-convection pin-fin arrays, resolving velocity vectors and Nusselt number distribution to optimize fin geometry for electronics cooling.",
      tech: ["OpenFOAM", "Heat Transfer", "Grid Independence"],
      image: {
        src: "/assets/projects/cfd-2.jpg",
        alt: "Heat sink simulation with velocity vectors",
        hint: "Velocity vectors · fin array",
        caption: "Velocity vectors, pin-fin array",
      },
    },
    {
      title: "External Aerodynamics Airflow Simulation",
      description:
        "Steady RANS simulation of external flow with k-ω SST turbulence modeling — pressure contours, streamline topology, and drag decomposition across Reynolds numbers.",
      tech: ["ANSYS Fluent", "k-ω SST", "Post-processing"],
      image: {
        src: "/assets/projects/cfd-3.jpg",
        alt: "External aerodynamics simulation with streamlines",
        hint: "Streamlines · pressure field",
        caption: "Streamline topology, pressure field",
      },
    },
  ],
  design: [
    {
      title: "Mechanical Assembly Design — CATIA",
      description:
        "Full parametric assembly of a mechanical subsystem with tolerance stack-up, interference checks, and production-ready drafting.",
      tech: ["CATIA", "GD&T", "Drafting"],
      image: {
        src: "/assets/projects/design-1.jpg",
        alt: "CAD assembly of mechanical components",
        hint: "CAD assembly · exploded view",
        caption: "CAD assembly, exploded view",
      },
    },
    {
      title: "3D Exploded-View Component Library",
      description:
        "Modular component library with animated exploded views for assembly documentation and design-review walkthroughs.",
      tech: ["CATIA", "AutoCAD", "3D Modeling"],
      image: {
        src: "/assets/projects/design-2.jpg",
        alt: "3D exploded view of mechanical components",
        hint: "Exploded view · component library",
        caption: "Exploded view, component library",
      },
    },
  ],
};

export const achievements = [
  {
    title: "GATE — Engineering Sciences (XE)",
    // TODO: state the exact rank and year (e.g. "All India Rank 214, 2024") —
    // specifics read better than adjectives
    description: "Qualified with an All India Rank in the XE paper.",
  },
  {
    title: "PSU opportunities",
    description:
      "Shortlisted on GATE score by public-sector undertakings, including Steel Authority of India Limited (SAIL).",
  },
];

export const certifications = {
  specialization: {
    org: "Columbia University",
    title: "Construction Management Specialization",
    courses: [
      "Construction Project Management",
      "Construction Scheduling",
      "Construction Cost Estimating & Cost Control",
      "Construction Finance",
      "The Construction Industry: The Way Forward",
    ],
  },
  training: {
    org: "Professional Training",
    items: [
      { title: "Project Management with Primavera P6", provider: "Udemy" },
      { title: "Automation in Manufacturing", provider: "NPTEL" },
    ],
  },
};

export const research = {
  title: "Research Vision",
  subtitle:
    "Long-horizon research goals at the intersection of CFD, energy systems, and thermal engineering.",
  cards: [
    {
      title: "Electric Vehicle Battery Thermal Management",
      description:
        "Researching CFD-based methods to improve battery cooling and thermal efficiency.",
    },
    {
      title: "Solar Thermal Optimization",
      description:
        "Improving solar-thermal system efficiency through CFD simulation studies.",
    },
  ],
};

export const internships = [
  {
    org: "IIT Madras",
    type: "Winter Internship",
    image: {
      src: "/assets/images/iitm.jpg",
      alt: "Research laboratory at IIT Madras",
      hint: "Research laboratory",
      caption: "Research laboratory, IIT Madras",
    },
  },
  {
    org: "Purdue University",
    type: "Summer Internship",
    image: {
      src: "/assets/images/purdue.jpg",
      alt: "Engineering laboratory at Purdue University",
      hint: "Engineering laboratory",
      caption: "Engineering laboratory, Purdue University",
    },
  },
];

export const footer = {
  tagline: "Engineering Better Thermal Systems Through CFD.",
};

/**
 * Page-wide figure numbering, derived from content so references stay real:
 * Fig 0 hero flow diagram, Fig 1 hero photo, Fig 2 about, then experience,
 * CFD projects, design projects, internships in page order. Add an entry
 * anywhere and every downstream number shifts automatically.
 */
export const fig = {
  diagram: 0,
  hero: 1,
  about: 2,
  experience: (i: number) => 3 + i,
  cfd: (i: number) => 3 + experience.length + i,
  design: (i: number) => 3 + experience.length + projects.cfd.length + i,
  internship: (i: number) =>
    3 +
    experience.length +
    projects.cfd.length +
    projects.design.length +
    i,
};
