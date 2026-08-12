export const SITE = {
  name: "Karthik",
  title: "AI/ML Developer & Computer Science Student",
  altTitle: "B.Tech CSE (AI & ML) Student | Aspiring AI/ML Engineer",
  location: "Hyderabad, Telangana, India",
  github: "https://github.com/karthikveeramalla19-debug",
  linkedin: "https://www.linkedin.com/in/v-karthik19",
  resume:
    "https://drive.google.com/file/d/1tL6lzCCKEO6_GFldVRNhsQx5ms7vwWhk/view?usp=drive_link",
  email: "karthikveeramalla19@gmail.com",
  phone: "+91 8464027671"
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export const CURRENTLY_LEARNING = [
  "Advanced Python",
  "Data Structures & Algorithms",
  "Machine Learning",
  "Artificial Intelligence",
  "Data Analytics",
  "Java",
  "Software Development",
  "Git & GitHub",
  "Linux"
];

export const INTERESTS = ["IoT & Robotics", "Building smart gadgets with Arduino", "Hackathons"];

export const STATS = [
  { value: "B.Tech", label: "CSE (AI & ML)" },
  { value: "3", label: "Public Repositories" },
  { value: "AI/ML", label: "Primary Interest" },
  { value: "Hackathons", label: "Technical Participation" }
];

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C", "R", "SQL"]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Model Evaluation",
      "Basic NLP Concepts"
    ]
  },
  {
    title: "Data Analytics",
    skills: [
      "Python Data Analysis",
      "Pandas",
      "NumPy",
      "R",
      "ggplot2",
      "Data Cleaning",
      "Statistical Analysis",
      "Data Visualization",
      "Outlier Detection",
      "Missing Value Handling"
    ]
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "Flask"]
  },
  {
    title: "Database",
    skills: ["MySQL", "SQL", "phpMyAdmin"]
  },
  {
    title: "Tools & Development",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Gvim",
      "Jupyter Notebook",
      "XAMPP",
      "Linux",
      "Ubuntu"
    ]
  },
  {
    title: "Networking",
    skills: [
      "Computer Networks",
      "Linux Networking",
      "IP Configuration",
      "Network Monitoring",
      "Captive Portal Concepts"
    ]
  }
];

export const EXPLORING = ["Prompt Engineering"];

export type Project = {
  slug: string;
  title: string;
  badge?: string;
  featured?: boolean;
  description: string;
  details?: {
    problem?: string;
    solution?: string;
    features?: string[];
  };
  technologies: string[];
  github: string;
  liveDemo?: string;
  // Filenames to drop into /public/projects/ — used as image placeholders until real screenshots are added.
  images: { label: string; src: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "captive-portal",
    title: "Captive Portal & AI-Based Network Monitoring System",
    badge: "Featured Project",
    featured: true,
    description:
      "A Linux-based captive portal and network monitoring system designed to manage internet access for students and faculty while giving administrators visibility into network usage and unusual activity.",
    details: {
      problem:
        "Built as a college expo project to explore how a campus network could grant different access privileges to students and faculty, while giving admins visibility into who is connected and how the network is being used.",
      solution:
        "A Flask + PHP + MySQL system handling authentication, role-based access, session tracking and network monitoring, paired with a Python-based analyzer that flags unusual access patterns.",
      features: [
        "Separate authentication for students and faculty",
        "Role-based access policies",
        "Session management and IP address tracking",
        "Data usage tracking per session",
        "Admin dashboard with active users, sessions and graphs",
        "AI analyzer concept for detecting suspicious activity (e.g. one IP mapped to multiple user IDs, usage exceeding a threshold)",
        "Python-based network interface detection",
        "Linux networking: interface management, routing, firewall configuration"
      ]
    },
    technologies: [
      "Python",
      "Flask",
      "PHP",
      "MySQL",
      "phpMyAdmin",
      "HTML",
      "CSS",
      "JavaScript",
      "Linux",
      "Ubuntu",
      "XAMPP",
      "Networking"
    ],
    github: "https://github.com/karthikveeramalla19-debug/Captive_portal",
    images: [
      { label: "Login page screenshot", src: "/projects/captive-portal-login.png" },
      { label: "Admin dashboard screenshot", src: "/projects/captive-portal-admin.png" },
      { label: "Network monitoring screenshot", src: "/projects/captive-portal-monitoring.png" }
    ]
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    description:
      "A machine learning learning/project repository exploring data preprocessing, exploratory analysis and core ML concepts using Python.",
    details: {
      features: [
        "Data preprocessing and cleaning",
        "Exploratory data analysis",
        "Feature handling",
        "Machine learning fundamentals and experimentation",
        "Data visualization"
      ]
    },
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Jupyter Notebook"],
    github: "https://github.com/karthikveeramalla19-debug/machine-learning",
    images: [{ label: "Notebook / model screenshot", src: "/projects/machine-learning-notebook.png" }]
  },
  {
    slug: "placement-data-analysis",
    title: "Placement Data Analysis",
    description:
      "An exploratory data analysis project using a Kaggle placement dataset to understand patterns in student placement outcomes, salaries and related attributes.",
    details: {
      features: [
        "Dataset loading, inspection and cleaning",
        "Subsetting and statistical analysis",
        "Outlier detection using boxplot.stats() with mean-replacement exploration",
        "Missing value handling",
        "Visualization: histogram, boxplot, bar chart, scatter plot, heatmap"
      ]
    },
    technologies: ["R", "RStudio", "ggplot2"],
    github: SITE.github,
    images: [
      { label: "Salary histogram", src: "/projects/placement-histogram.png" },
      { label: "Salary boxplot (outlier analysis)", src: "/projects/placement-boxplot.png" },
      { label: "Visualization", src: "/projects/placement-visualization.png" }
    ]
  },
  {
    slug: "arduino-rc-car",
    title: "Arduino-Based RC Car",
    description:
      "A hardware project involving an Arduino-controlled remote car operated using joystick input, built for hands-on experience with embedded systems and control logic.",
    details: {
      features: [
        "Arduino-based control logic",
        "Joystick input handling",
        "Motor control",
        "Wireless communication",
        "Real-time movement control"
      ]
    },
    technologies: ["Arduino", "Joystick", "Motors", "Embedded Systems", "Electronics"],
    github: SITE.github,
    images: [{ label: "RC car photograph", src: "/projects/arduino-rc-car.jpg" }]
  },
  {
    slug: "html-ci-demo",
    title: "HTML CI Demo",
    description: "A simple web development and continuous integration demonstration project.",
    technologies: ["HTML", "Git", "GitHub", "CI/CD concepts"],
    github: "https://github.com/karthikveeramalla19-debug/html-ci-demo",
    images: [{ label: "Website screenshot", src: "/projects/html-ci-demo.png" }]
  }
];

export const HACKATHON_INTERESTS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Software Development",
  "Networking",
  "Automation",
  "Problem Solving",
  "Rapid Prototyping"
];

export const CERTIFICATIONS = [
  { name: "NPTEL Certification" },
  { name: "Java Programming" },
  { name: "Arduino Programming" },
  { name: "Outskill GenAI" },
  { name: "GVim Editor" }
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering — Specialization: Artificial Intelligence & Machine Learning",
    institution: "Vignan Institute of Technology and Science (VITS), JNTUH Affiliated",
    period: "May 2023 – May 2027",
    note: "4th Year — Present"
  },
  {
    degree: "Intermediate (MPC)",
    field: "Narayana Junior College",
    institution: "",
    period: "2021 – 2023",
    note: ""
  },
  {
    degree: "Secondary School (SSC)",
    field: "Nagarjuna High School",
    institution: "",
    period: "2021",
    note: ""
  }
];

export const LEARNING_JOURNEY = [
  "Programming",
  "Data Structures & Algorithms",
  "Data Analytics",
  "Machine Learning",
  "Artificial Intelligence",
  "Software Development",
  "Real-world Projects"
];
