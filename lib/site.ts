export const site = {
  name: "Vishaal S",
  role: "Software Engineer",
  title: "Vishaal S | Software Engineer, Java Backend Developer, Full Stack Developer, AI & Embedded Systems Enthusiast",
  description:
    "Premium portfolio for Vishaal S, a Mechanical Engineering student and software engineer focused on Java backend systems, full stack development, artificial intelligence, and scalable product engineering.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishaal-s-portfolio.vercel.app",
  email: "vishaal.s2024mech@sece.ac.in",
  phone: "+91 9786807177",
  github: "https://github.com/vishaal2207",
  leetcode: "https://leetcode.com/u/VishaalS22/",
  linkedin: "https://www.linkedin.com/in/vishaals22/",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroRoles = [
  "Software Engineer",
  "Java Backend Developer",
  "Full Stack Developer",
  "AI & Embedded Systems Enthusiast",
];

export const aboutHighlights = [
  "Mechanical Engineering Student",
  "Passionate Software Engineer",
  "Java Backend Developer",
  "Full Stack Developer",
  "AI Enthusiast",
];

export const skillCategories = [
  {
    title: "Programming",
    items: ["Java", "Python", "JavaScript", "SQL", "C"],
  },
  {
    title: "Frontend",
    items: ["HTML", "CSS", "React", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "AI / ML",
    items: ["Python", "OpenCV", "Scikit-Learn", "Random Forest"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman"],
  },
  {
    title: "Mechanical",
    items: ["SolidWorks", "NX CAD", "Arduino", "ESP32"],
  },
];

export const projectFilters = ["All", "Backend", "Full Stack", "AI", "Java", "React", "Spring Boot"];

export const projects = [
  {
    title: "Hospital Management System",
    category: "Full Stack",
    image: "/projects/hospital-management.svg",
    github: "https://github.com/vishaal2207",
    live: null,
    tags: ["Full Stack", "Backend", "React"],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    description:
      "A full-stack web application for managing hospital operations with role-based dashboards for administrators, doctors, and patients. The system simplifies appointment scheduling, doctor management, medical records, billing, support requests, and backend CRUD operations.",
    features: [
      "Role-Based Authentication",
      "Admin Dashboard",
      "Doctor Dashboard",
      "Patient Dashboard",
      "Appointment Scheduling",
      "Medical Records",
      "Billing Management",
      "Support Requests",
      "CRUD APIs",
      "Responsive UI",
    ],
  },
  {
    title: "Violence Detection System",
    category: "Artificial Intelligence",
    image: "/projects/violence-detection.svg",
    github: "https://github.com/vishaal2207",
    live: null,
    tags: ["AI", "Backend", "Python"],
    tech: ["Python", "Flask", "OpenCV", "Scikit-Learn", "NumPy", "Pandas"],
    description:
      "An AI-powered violence detection application capable of detecting violent activities using live webcam streams and uploaded videos. The system combines computer vision and machine learning to provide real-time alerts and detailed analytics.",
    features: [
      "Webcam Monitoring",
      "Video Upload Detection",
      "Motion Analysis",
      "Optical Flow",
      "Random Forest Classifier",
      "Confidence Score",
      "Real-Time Alerts",
      "Analytics Dashboard",
      "Download Reports",
    ],
  },
  {
    title: "BloodFinder",
    category: "Full Stack",
    image: "/projects/bloodfinder.svg",
    github: "https://github.com/vishaal2207",
    live: null,
    tags: ["Full Stack", "Spring Boot", "Java", "React"],
    tech: ["Spring Boot", "Java", "React", "Vite", "PostgreSQL", "Spring Security"],
    description:
      "BloodFinder is a blood donor and request management platform that enables users to register, authenticate, search donors, manage blood requests, and connect donors with recipients using a secure Spring Boot backend and modern React frontend.",
    features: [
      "User Authentication",
      "Role-Based Access",
      "Donor Management",
      "Blood Request APIs",
      "Search by Blood Group",
      "Secure REST APIs",
      "PostgreSQL Integration",
      "Responsive Interface",
    ],
  },
];

export const education = {
  degree: "Bachelor of Engineering",
  field: "Mechanical Engineering",
  institution: "Current Institution",
  graduationYear: "2026",
  cgpa: "Available on request",
};

export const achievements = [
  "Built multiple full-stack applications",
  "Developed AI-based applications",
  "Strong Java Backend Developer",
  "Passionate Problem Solver",
  "Continuous Learner",
];

export const certifications = [
  {
    title: "Future Certification Slot",
    description: "Reserved for a verified certification in backend engineering, AI, or cloud computing.",
    status: "Ready to add",
  },
  {
    title: "Future Certification Slot",
    description: "Reserved for a second credential once you upload the certificate details.",
    status: "Ready to add",
  },
];

export const contactLinks = [
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "github.com/vishaal2207", href: site.github },
  { label: "LeetCode", value: "leetcode.com/u/VishaalS22", href: site.leetcode },
  { label: "LinkedIn", value: "linkedin.com/in/vishaals22", href: site.linkedin },
];
