export const profile = {
  name: "Arc Diñel D. Valenzuela",
  firstName: "Arc",
  initials: "AV",
  title: "IT Graduate | IT Support | Computer Systems Servicing | Web Development",
  summary:
    "Information Technology professional with hands-on experience in computer troubleshooting, hardware and software maintenance, operating system installation, and technical support. Knowledgeable in Computer Systems Servicing. Capable of providing technical assistance, maintaining IT equipment, and supporting efficient technology operations.",
  location: "J.Santiago Street, Brgy. Malanday, Valenzuela City, 1444",
  status: "Fresh Graduate / Open to Opportunities",
  targetRoles: [
    "Junior Web Developer",
    "IT Support Staff",
    "Technical Support Specialist",
    "Computer Technician",
    "Entry-Level IT Professional",
  ],
  email: "arcdinelvalenzuela@gmail.com",
  phone: "+63 956 532 5308",
  resumeUrl: "/assets/resume/Arc_Dinel_Valenzuela_RESUME.pdf",
  links: {
    github: "https://github.com/arcdinelv-netizen",
    linkedin: "https://www.linkedin.com/in/arc-di%C3%B1el-valenzuela-901861367/",
    facebook: "https://www.facebook.com/arcdinelvalenzuela1/",
  },
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const projectFilters = [
  "All Projects",
  "Web Development",
  "App Development",
  "Game Development",
  "Graphic Design",
  "Academic Projects",
];

export const projects = [
  {
    slug: "malanday-edutrack",
    title: "Malanday EduTrack",
    category: "Web Development",
    description:
      "A student records and document request system with request tracking, scheduling, and QR code verification.",
    overview:
      "Built to bring student document requests and school-side processing into one web-based workflow.",
    cover: "/assets/pictures/Web dev/mnhs.png",
    photos: [
      {
        src: "/assets/pictures/Web dev/mnhs.png",
        alt: "Malanday National High School website with document verification navigation",
      },
    ],
    videos: [],
    tools: ["React", "JavaScript", "Firebase", "Firestore"],
    features: [
      "Admin dashboard",
      "Student dashboard",
      "Document request management",
      "Request tracking",
      "QR code document verification",
      "Document scheduling",
    ],
  },
  {
    slug: "kuya-kyle-siomai-haus",
    title: "Kuya Kyle Siomai Haus",
    category: "Web Development",
    tools: [],
    description:
      "A restaurant website concept showcasing the brand, menu, and ordering experience.",
    overview:
      "A bright, food-focused website for Kuya Kyle Siomai Haus, with dedicated home, menu, about, and contact sections.",
    cover: "/assets/pictures/Web dev/Kuyakyle.png",
    photos: [
      {
        src: "/assets/pictures/Web dev/Kuyakyle.png",
        alt: "Kuya Kyle Siomai Haus website homepage",
      },
    ],
    videos: [],
  },
  {
    slug: "pampangas-best-app",
    title: "Pampangga's Best App",
    category: "App Development",
    tools: [],
    description:
      "A mobile cooking companion concept with separate customer and admin entry points.",
    overview:
      "The supplied app screen introduces Pampangga's Best and its cooking companion experience, with account creation and login actions.",
    cover: "/assets/pictures/Mobile dev/Pampangga's best.png",
    coverFit: "contain",
    photos: [
      {
        src: "/assets/pictures/Mobile dev/Pampangga's best.png",
        alt: "Pampangga's Best mobile app welcome screen",
      },
    ],
    videos: [
      {
        title: "App walkthrough",
        src: "/assets/Videos/Mobiledev-videos/Pampangga's Best App.mp4",
      },
    ],
  },
  {
    slug: "fury-of-the-arena",
    title: "Fury of the Arena",
    category: "Game Development",
    tools: ["Unity"],
    description:
      "A Unity game project featuring a fantasy arena, character selection, and a playable main menu.",
    overview:
      "The provided Unity capture shows the Fury of the Arena main menu and its start and how-to-play screens.",
    cover: "/assets/pictures/Game/Game dev 2.png",
    photos: [
      {
        src: "/assets/pictures/Game/Game dev 2.png",
        alt: "Fury of the Arena Unity main menu in the game simulator",
      },
    ],
    videos: [
      {
        title: "Game development walkthrough",
        src: "/assets/Videos/game-videos/Game Dev 2.mp4",
      },
    ],
  },
  {
    slug: "3d-character-animation",
    title: "3D Character Animation",
    category: "Game Development",
    tools: ["Autodesk 3ds Max"],
    description:
      "A 3D modeling and animation study, documented with a model screenshot and animation video.",
    overview:
      "The uploaded 3D project image and character animation clip are grouped together as a single animation study.",
    cover: "/assets/pictures/Game/Character 1.png",
    videos: [
      {
        title: "Character animation",
        src: "/assets/Videos/game-videos/Animation Character.mp4",
      },
    ],
    photos: [
      {
        src: "/assets/pictures/Game/Character 1.png",
        alt: "3D model project shown in Autodesk 3ds Max",
      },
    ],
  },
  {
    slug: "poster-design-collection",
    title: "Poster Design Collection",
    category: "Graphic Design",
    description:
      "A collection of promotional poster designs for food and beverage brands.",
    overview:
      "This collection brings together menu, promotional, and announcement posters created for a range of food businesses.",
    cover: "/assets/pictures/Poster/Stack Culture.png",
    coverFit: "contain",
    photos: [
      {
        src: "/assets/pictures/Poster/Crave Ritual.png",
        alt: "Crave Ritual cafe menu poster featuring coffee and iced drinks",
      },
      {
        src: "/assets/pictures/Poster/Prime Kagat.png",
        alt: "Prime Kagat burger promotion poster",
      },
      {
        src: "/assets/pictures/Poster/were closed.png",
        alt: "We're Closed donut shop announcement poster",
      },
      {
        src: "/assets/pictures/Poster/Melt Society.png",
        alt: "Melt Society iced coffee promotion poster",
      },
      {
        src: "/assets/pictures/Poster/Puyat Club.png",
        alt: "Puyat Club iced coffee menu poster",
      },
      {
        src: "/assets/pictures/Poster/Salpak House.png",
        alt: "Salpak House burger promotion poster",
      },
      {
        src: "/assets/pictures/Poster/Stack Culture.png",
        alt: "Stack Culture burger promotion poster",
      },
    ],
    videos: [],
  },
  {
    slug: "calculator-activity",
    title: "Calculator",
    category: "Academic Projects",
    projectType: "Programming Exercise",
    description: "A calculator application developed as a programming activity.",
    overview: "An interactive calculator with keyboard input, recent calculations, and guarded arithmetic operations.",
    cover: null,
    interactiveDemo: "calculator",
    screenshots: [],
    photos: [],
    videos: [],
    technologies: ["React", "JavaScript"],
    learningObjectives: ["Apply arithmetic operations to user input", "Handle decimal values and invalid results"],
    concepts: ["Component state", "Event handling", "Numeric validation"],
    role: "Interactive portfolio demonstration implementation.",
  },
  {
    slug: "click-count-game",
    title: "Click Count Game",
    category: "Academic Projects",
    projectType: "Interactive Game",
    description: "An interactive clicking game.",
    overview: "A timed 10-second round counts clicks, calculates a score, and stores the best result locally.",
    cover: null,
    interactiveDemo: "click-count",
    screenshots: [],
    photos: [],
    videos: [],
    technologies: ["React", "JavaScript", "localStorage"],
    learningObjectives: ["Manage a timed interaction", "Persist a best score between visits"],
    concepts: ["State", "Timer lifecycle", "Browser storage"],
    role: "Interactive portfolio demonstration implementation.",
  },
  {
    slug: "algorithm-activities",
    title: "Algorithm Activities",
    category: "Academic Projects",
    projectType: "Algorithm Activities",
    description: "A collection of algorithm-related school activities.",
    overview: "Step through working examples of search, sorting, recursion, dynamic programming, and divide-and-conquer algorithms.",
    cover: null,
    interactiveDemo: "algorithms",
    screenshots: [],
    photos: [],
    videos: [],
    technologies: ["React", "JavaScript"],
    learningObjectives: ["Trace algorithm state one step at a time", "Compare search, sorting, recursion, and tabulation"],
    concepts: ["Binary search", "Bubble sort", "Merge sort", "Selection sort", "Recursion", "Dynamic programming", "Divide and conquer"],
    role: "Interactive portfolio demonstration implementation.",
  },
];

export const experience = {
  role: "IT Support Intern",
  organization:
    "Philippine School for Technology Development and Innovation Inc. (TESDA Partner)",
  period: "2025",
  responsibilities: [
    "Troubleshot computers and performed basic hardware repairs.",
    "Assembled and disassembled desktop computer units.",
    "Installed and configured operating systems and essential software.",
    "Helped maintain and monitor computer laboratory equipment.",
    "Provided basic technical support to staff and students.",
    "Maintained inventory records and monitored stock availability.",
    "Documented tool and equipment issuance and return.",
  ],
};

export const education = [
  {
    institution: "Pamantasan ng Lungsod ng Valenzuela",
    qualification: "Bachelor of Science in Information Technology",
    period: "2021–2026",
  },
  {
    institution: "Children of Mary Immaculate College",
    qualification: "Senior High School",
    period: "2019–2021",
  },
  {
    institution: "Malanday National High School",
    qualification: "Junior High School",
    period: "2016–2019",
  },
];

export const skillGroups = [
  {
    title: "IT Support",
    icon: "terminal",
    skills: [
      "Hardware troubleshooting",
      "Software troubleshooting",
      "PC assembly",
      "Operating system installation",
    ],
  },
  {
    title: "Operating Systems",
    icon: "monitor",
    skills: ["Windows installation", "Configuration", "Maintenance", "Troubleshooting"],
  },
  {
    title: "Web Development",
    icon: "code",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Database Management",
    icon: "database",
    skills: ["MySQL", "MongoDB", "Firebase", "Firestore (Malanday EduTrack)"],
  },
  {
    title: "Productivity Tools",
    icon: "file",
    skills: [
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Google Docs",
      "Google Spreadsheet",
      "Microsoft",
      "Zoom",
      "Outlook",
    ],
  },
  {
    title: "Multimedia",
    icon: "image",
    skills: [
      "Autodesk 3ds Max",
      "Blender",
      "Adobe Photoshop",
      "Canva",
      "Capcut",
      "Wondershare Filmora",
      "Adobe Illustrator",
    ],
  },
];

export const certification = {
  title: "Computer Systems Servicing NC II",
  issuer: "TESDA",
  year: "2025",
};

export const seminars = [
  "Deep Impact: The Impact of AI on the Future of Web Development",
  "Cybersecurity Fundamentals",
  "Open Source Innovation: How Red Hat is Driving Real-World Technology",
  "That IT Thing Called Multimedia",
];

export const languages = [
  { name: "Filipino", proficiency: "Fluent" },
  { name: "English", proficiency: "Conversational" },
];

export const strengths = [
  "Willing to learn new technologies",
  "Adaptable to different IT environments",
  "Basic customer support and technical communication",
];
