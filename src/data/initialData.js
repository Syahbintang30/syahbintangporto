export const initialData = {
  profile: {
    name: "Syah Bintang",
    title: "Software Engineer",
    subtitle: "Lulusan Teknologi Rekayasa Perangkat Lunak - IPB University",
    bio: "Saya adalah lulusan Software Engineering dari IPB University yang berdedikasi dalam membangun aplikasi web yang responsif, scalable, dan memiliki performa tinggi. Berbekal pemahaman kuat tentang arsitektur perangkat lunak, clean code, serta UX modern, saya siap berkontribusi secara maksimal di dunia industri perangkat lunak.",
    tagline: "Transforming Ideas into High-Impact Digital Products",
    email: "syahbintang.dev@gmail.com",
    phone: "+62 812-8888-9999",
    location: "Bogor / Jakarta, Indonesia",
    github: "https://github.com/syahbintang",
    linkedin: "https://linkedin.com/in/syahbintang",
    whatsapp: "https://wa.me/6281288889999",
    cvUrl: "#",
    availableForWork: true,
    stats: [
      { label: "Pendidikan", value: "IPB University" },
      { label: "Proyek Selesai", value: "10+ Project" },
      { label: "Status Kerja", value: "Ready to Hire" },
      { label: "IPK / GPA", value: "3.80 / 4.00" }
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
      description: "Platform dashboard pemantauan dan analisis data presisi pertanian berbasis web untuk mendeteksi kesehatan tanaman dan estimasi hasil panen. Merupakan proyek akhir unggulan di IPB University.",
      longDescription: "AgroSmart Analytics adalah platform Web Fullstack yang mengintegrasikan data sensor IoT pertanian dengan visualisasi grafik interaktif. Dibuat menggunakan React.js dan Node.js backend dengan arsitektur REST API yang efisien.",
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
      description: "Platform media sosial dan forum komunitas khusus developer untuk berbagi snippet kode, artikel teknologi, dan berdiskusi seputar software engineering.",
      longDescription: "DevSpace dibangun untuk memberikan wadah bertukar pikiran antar pengembang lunak. Fitur utama mencakup autentikasi berbasis JWT, markdown rendering, pencarian instan, dan bookmarking.",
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
      description: "Sistem backend API gateway e-commerce berskala mikro yang mampu menangani transaksi cepat dengan integrasi payment gateway dan Redis caching.",
      longDescription: "Backend service berkinerja tinggi menggunakan Node.js dan Express. Dilengkapi dengan dokumentasi Swagger OpenAPI 3.0, rate limiting, dan arsitektur modular yang rapi.",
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
      description: "Aplikasi web inventaris dan peminjaman fasilitas laboratorium komputer di IPB University dengan validasi jadwal otomatis.",
      longDescription: "Sistem informasi peminjaman laboratorium berbasis web yang memudahkan mahasiswa dan dosen menjadwalkan penggunaan ruang lab tanpa adanya konflik jadwal.",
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
      title: "Studi Independen Bersertifikat: Fullstack Web Development",
      issuer: "Kampus Merdeka x Dicoding Indonesia",
      date: "Desember 2024",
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
      title: "Menjadi React Web Developer Expert",
      issuer: "Dicoding Indonesia",
      date: "Agustus 2024",
      credentialUrl: "https://dicoding.com/certificates/example2",
      badgeImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=600&q=80",
      skills: ["Redux Toolkit", "React Testing Library", "PWA", "CI/CD"]
    },
    {
      id: "cert-4",
      title: "Google IT Automation with Python",
      issuer: "Google / Coursera",
      date: "Mei 2024",
      credentialUrl: "https://coursera.org/verify/example3",
      badgeImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
      skills: ["Python", "Git", "OS Automation", "Troubleshooting"]
    }
  ]
};
