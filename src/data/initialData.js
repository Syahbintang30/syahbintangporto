export const initialData = {
  profile: {
    name: "Syah Bintang",
    title: "Software Engineer",
    subtitle: "Software Engineering Graduate — IPB University",
    bio: "Full-Stack Developer based in Depok, Indonesia and Software Engineering graduate from IPB University. Experienced in building production web applications using Laravel, React, and PostgreSQL with a focus on speed, clean code, and great user experience.",
    tagline: "Transforming Ideas into High-Impact Digital Products",
    email: "syahbintang30@gmail.com",
    phone: "+62 856-9598-8172",
    location: "Depok, Indonesia",
    github: "https://github.com/Syahbintang30",
    linkedin: "https://linkedin.com/in/syahbintang",
    whatsapp: "https://wa.me/6285695988172",
    cvUrl: "#",
    avatarUrl: "/syahbintang.png",
    availableForWork: true,
    stats: [
      { label: "Education", value: "IPB University" },
      { label: "Degree Major", value: "Software Engineering" },
      { label: "Completed Projects", value: "10+ Projects" },
      { label: "Status", value: "Ready to Hire" }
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
    { id: "7", name: "Laravel", category: "Backend", level: "Expert", icon: "Server", color: "#FF2D20" },
    { id: "8", name: "PHP", category: "Backend", level: "Expert", icon: "FileCode", color: "#777BB4" },
    { id: "9", name: "Node.js", category: "Backend", level: "Advanced", icon: "Server", color: "#339933" },
    { id: "10", name: "Express.js", category: "Backend", level: "Advanced", icon: "Cpu", color: "#AAAAAA" },
    { id: "11", name: "RESTful APIs", category: "Backend", level: "Expert", icon: "Zap", color: "#FF6C37" },
    { id: "12", name: "Python", category: "Backend", level: "Intermediate", icon: "Terminal", color: "#3776AB" },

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
      id: "proj-guitarclass",
      title: "Guitarclassbynde",
      category: "Fullstack",
      description: "Interactive online music learning and 1-on-1 coaching platform with structured video curriculum and practice tools.",
      longDescription: "Guitarclassbynde is a comprehensive online music learning platform designed for guitarists of all levels. Features structured curriculum video delivery, real-time 1-on-1 video call coaching integration with mentor Nde, interactive chord & scale practice tools, and seamless member registration and access management.",
      image: "/project-guitarclass.webp",
      tags: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "MySQL", "REST API"],
      demoUrl: "https://guitarclassbynde.id/ndeofficial",
      featured: true
    },
    {
      id: "proj-nutrafood",
      title: "Nutrafood",
      category: "Fullstack",
      description: "Corporate web application and digital product showcase for PT. Nutrafood manufacturing facilities and services.",
      longDescription: "Nutrafood is a modern web application built for PT. Nutrafood to showcase their food processing and contract manufacturing capabilities. Developed with responsive interactive UI components, dynamic product formulation displays, company portfolio highlights, and optimized client inquiry channels.",
      image: "/project-nutrafood.png",
      tags: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "MySQL", "Vite"],
      demoUrl: "https://nutrafood.id/",
      featured: true
    },
    {
      id: "proj-eshbi",
      title: "ESHBI",
      category: "Fullstack",
      description: "Official B2B contract manufacturing web portal for PT. Eshbi Putra Indonesia with BPOM & Halal compliance.",
      longDescription: "ESHBI is an enterprise B2B web portal engineered for PT. Eshbi Putra Indonesia, a leading contract manufacturer established in 2019. The platform features all-in-one manufacturing service flows (formulation, design, BPOM/Halal registration, and distribution), interactive service navigators, and high-performance SEO architecture.",
      image: "/project-eshbi.webp",
      tags: ["Laravel", "PHP", "Tailwind CSS", "MySQL", "SEO Engine"],
      demoUrl: "https://eshbi.id/",
      featured: true
    }
  ],

  certifications: [
    {
      id: "cert-bnsp-se",
      title: "Software Engineer Occupation Certification",
      scheme: "Skema Sertifikasi Okupasi Software Engineer",
      issuer: "LSP Vokasi IPB • BNSP (Badan Nasional Sertifikasi Profesi)",
      licenseNo: "BNSP-LSP-928-ID",
      referenceNo: "380/LSP.928.2/VII/2026",
      date: "July 23, 2026",
      status: "Certified",
      credentialUrl: "/surat-rekomendasi-bnsp-syahbintang.pdf",
      skills: ["Software Engineering", "Full-Stack Development", "System Architecture", "Database Design", "Code Quality & Standards"]
    }
  ]
};
