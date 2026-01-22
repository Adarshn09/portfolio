// Mock data for Adarsh's Portfolio

export const personalInfo = {
  name: "Adarsh I Naik",
  title: "BCA Student & Aspiring Developer",
  bio: "Motivated and detail-oriented BCA student with a strong foundation in computer science, programming, and web technologies. Passionate about learning emerging technologies like AI and cloud computing. Eager to apply academic knowledge and technical skills to real-world projects and contribute effectively to team success.",
  email: "adarshnaik276@gmail.com",
  linkedin: "https://www.linkedin.com/in/adarshnaik09?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  github: "https://github.com/Adarshn09",
  leetcode: "https://leetcode.com/Adarshn09",
  instagram: "https://instagram.com/adarsh_naik09",
  location: "Bhatkal, Karnataka"
};

export const skills = {
  languages: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript", "R"],
  frameworks: ["Bootstrap"],
  tools: ["Git", "GitHub", "WordPress", "VS Code", "Linux", "Vercel", "Render"],
  databases: ["SQL"]
};

export const projects = [
  {
    id: 1,
    title: "QR Code Generator",
    description: "A web-based application that generates QR codes from text, URLs, or contact information. Features customizable size, color, and download options.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/Adarshn09",
    liveLink: "#",
    featured: true
  },
  {
    id: 2,
    title: "Student Management System",
    description: "Database-driven application for managing student records, attendance, and grades. Implements CRUD operations with SQL backend.",
    technologies: ["Java", "SQL"],
    githubLink: "https://github.com/Adarshn09",
    liveLink: "#",
    featured: true
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Real-time weather application displaying current conditions and forecasts. Integrated with weather API for live data updates.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/Adarshn09",
    liveLink: "#",
    featured: false
  },
  {
    id: 4,
    title: "Personal Portfolio Website",
    description: "Responsive portfolio website showcasing projects, skills, and professional experience with modern design and smooth animations.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    githubLink: "https://github.com/Adarshn09",
    liveLink: "#",
    featured: false
  }
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  college: "Shree Guru Sudhindra Degree College",
  location: "Bhatkal",
  duration: "2023 - 2026",
  status: "Final Year"
};

// Mock certificates - will be managed via localStorage
export const mockCertificates = [
  {
    id: "cert-1",
    name: "Sample Certificate 1",
    issuer: "Sample Organization",
    date: "2024-01-15",
    description: "Add your own certificates using the Add Certificate button",
    link: ""
  }
];
