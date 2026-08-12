export const initialData = {
  profile: {
    name: "Syah Bintang",
    title: "Software Engineer",
    subtitle: "Software Engineering Graduate — IPB University",
    bio: "Software Engineering graduate from IPB University dedicated to engineering fast, scalable, and responsive full-stack web applications. Grounded in solid software architecture, clean code discipline, and modern UX standards, ready to deliver high-impact digital solutions.",
    tagline: "Transforming Ideas into High-Impact Digital Products",
    email: "syahbintang.dev@gmail.com",
    phone: "+62 812-8888-9999",
    location: "Bogor / Jakarta, Indonesia",
    github: "https://github.com/syahbintang",
    linkedin: "https://linkedin.com/in/syahbintang",
    whatsapp: "https://wa.me/6281288889999",
    cvUrl: "#",
    avatarUrl: "/syahbintang.png",
    availableForWork: true,
    stats: [
      { label: "Education", value: "IPB University" },
      { label: "Completed Projects", value: "10+ Projects" },
      { label: "Hire Status", value: "Ready to Hire" },
      { label: "GPA / Distinction", value: "3.80 / 4.00" }
    ]
  },

  techStack: [
    // Frontend
    { id: "1", name: "React.js", category: "Frontend", level: "Expert", icon: "Code2", color: "#61DAFB" },
    { id: "2", name: "Next.js", category: "Frontend", level: "Advanced", icon: "Globe", color: "#FFFFFF" },
    { id: "3", name: "JavaScript (ES6+)", category: "Frontend", level: "Expert", icon: "FileCode", color: "#F7DF1E" },
    { id: "4", name: "TypeScript", category: "Frontend", level: "Advanced", icon: "Code", color: "#3178C6" },
    { id: "5", name: "Tailwind CSS", category: "Frontend", level: "Expert", icon: "Palette", color: "#06B6D4" },
    { id: "6", name: "HTML5 / CSS3", category: "Frontend", level: "Expert", icon: "Layout", color: "#E34F26" },

    // Backend
    { id: "7", name: "Node.js", category: "Backend", level: "Advanced", icon: "Server", color: "#339933" },
    { id: "8", name: "Express.js", category: "Backend", level: "Advanced", icon: "Cpu", color: "#AAAAAA" },
    { id: "9", name: "Python", category: "Backend", level: "Intermediate", icon: "Terminal", color: "#3776AB" },
    { id: "10", name: "RESTful APIs", category: "Backend", level: "Expert", icon: "Zap", color: "#FF6C37" },

    // Database
    { id: "11", name: "PostgreSQL", category: "Database", level: "Advanced", icon: "Database", color: "#4169E1" },
    { id: "12", name: "MySQL", category: "Database", level: "Advanced", icon: "Database", color: "#4479A1" },
    { id: "13", name: "MongoDB", category: "Database", level: "Intermediate", icon: "Layers", color: "#47A248" },

    // DevOps & Tools
    { id: "14", name: "Git / GitHub", category: "DevOps & Tools", level: "Expert", icon: "GitBranch", color: "#F05032" },
    { id: "15", name: "Docker", category: "DevOps & Tools", level: "Intermediate", icon: "Box", color: "#2496ED" },
    { id: "16", name: "Postman", category: "DevOps & Tools", level: "Advanced", icon: "Send", color: "#FF6C37" },
    { id: "17", name: "Vite / Webpack", category: "DevOps & Tools", level: "Advanced", icon: "Zap", color: "#646CFF" }
  ],

  projects: [
    {
      id: "proj-1",
      title: "AgroSmart Analytics Platform",
      category: "Fullstack",
      description: "Web-based precision agriculture monitoring and analytics dashboard platform for crop health detection and yield forecasting. Capstone software project at IPB University.",
      longDescription: "AgroSmart Analytics is a full-stack web platform integrating agricultural IoT sensor feeds with interactive chart visualizations. Built with React.js frontend, Node.js backend, and optimized REST API endpoints.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      tags: ["React.js", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "Recharts"],
      demoUrl: "https://example.com/demo-agrosmart",
      githubUrl: "https://github.com/syahbintang/agrosmart-analytics",
      featured: true
    },
    {
      id: "proj-2",
      title: "DevSpace Community Portal",
      category: "Fullstack",
      description: "Developer community platform and social portal for sharing code snippets, technology articles, and discussing software engineering architecture.",
      longDescription: "DevSpace provides an open hub for software engineers to exchange technical knowledge. Core features include JWT authentication, real-time markdown preview, instant search indexing, and post bookmarking.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
      demoUrl: "https://example.com/demo-devspace",
      githubUrl: "https://github.com/syahbintang/devspace-community",
      featured: true
    },
    {
      id: "proj-3",
      title: "OmniOrder E-Commerce API Gateway",
      category: "Backend",
      description: "High-throughput microservices backend API gateway handling fast e-commerce transactions with payment gateway integration and Redis caching.",
      longDescription: "High-performance backend service engineered with Node.js and Express. Complete with OpenAPI 3.0 Swagger documentation, rate limiting, and clean modular domain architecture.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      tags: ["Node.js", "Express.js", "Redis", "Docker", "MongoDB", "Swagger"],
      demoUrl: "https://example.com/demo-omniorder",
      githubUrl: "https://github.com/syahbintang/omniorder-api",
      featured: true
    },
    {
      id: "proj-4",
      title: "IPB Campus Lab Booking System",
      category: "Fullstack",
      description: "Computer lab inventory management and reservation system for IPB University featuring automated schedule collision validation.",
      longDescription: "Web-based laboratory reservation system facilitating seamless lab slot booking for students and faculty members without scheduling conflicts.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      tags: ["React.js", "Tailwind CSS", "Express.js", "MySQL"],
      demoUrl: "https://example.com/demo-lab-booking",
      githubUrl: "https://github.com/syahbintang/ipb-lab-booking",
      featured: false
    }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Certified Fullstack Web Development",
      issuer: "Kampus Merdeka x Dicoding Indonesia",
      date: "December 2024",
      credentialUrl: "https://dicoding.com/certificates/example1",
      badgeImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
      skills: ["React.js", "Node.js", "RESTful API", "Clean Architecture"]
    },
    {
      id: "cert-2",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "November 2024",
      credentialUrl: "https://aws.amazon.com/verification",
      badgeImage: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80",
      skills: ["Cloud Architecture", "EC2", "S3", "IAM", "Serverless"]
    },
    {
      id: "cert-3",
      title: "React Web Developer Expert Accreditation",
      issuer: "Dicoding Indonesia",
      date: "August 2024",
      credentialUrl: "https://dicoding.com/certificates/example2",
      badgeImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=600&q=80",
      skills: ["Redux Toolkit", "React Testing Library", "PWA", "CI/CD"]
    },
    {
      id: "cert-4",
      title: "Google IT Automation with Python",
      issuer: "Google / Coursera",
      date: "May 2024",
      credentialUrl: "https://coursera.org/verify/example3",
      badgeImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
      skills: ["Python", "Git", "OS Automation", "Troubleshooting"]
    }
  ]
};
