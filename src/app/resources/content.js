const createContent = () => {
  const person = {
    firstName: "Marsha Alexis",
    lastName: "Likorawung",
    get name() {
      return `${this.firstName} ${this.lastName}`;
    },
    role: "Software Engineer & AI Developer",
    avatar: "/images/avatar.jpg",
    location: "Asia/Jakarta",
    languages: ["English", "Bahasa"],
  };

  const social = [
    {
      name: "GitHub",
      icon: "github",
      link: "https://github.com/Marsh16",
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      link: "https://www.linkedin.com/in/marsha-alexis-likorawung-16b13a267/",
    },
    {
      name: "Email",
      icon: "email",
      link: "mailto:marshaalexis16@gmail.com",
    },
    {
      name: "Medium",
      icon: "book",
      link: "https://medium.com/@marshaalexis16",
    },
  ];

  const home = {
    label: "Home",
    title: `${person.name}'s Portfolio`,
    description: "Marsha builds mobile apps, web apps and open source AI tools.",
    headline: <>I build apps and AI tools that people actually use</>,
    subline: <>I&apos;m Marsha, a software engineer in Surabaya. I work on client products at Techflouu, and make my own apps and open source tools.</>,
  };

  const about = {
    label: "About",
    title: "About Me",
    description: `Meet ${person.name}, a software engineer from Surabaya, Indonesia`,
    tableOfContent: {
      display: true,
      subItems: true,
    },
    avatar: {
      display: true,
    },
    calendar: {
      display: true,
      link: "https://cal.com",
    },
    intro: {
      display: true,
      title: "Introduction",
      description: <>I like taking an idea all the way to something people can open and use. I have four apps on the App Store, a published paper on computer vision, and a growing set of open source AI tools. By day I build web and mobile products for clients.</>,
    },
    work: {
      display: true,
      title: "Work Experience",
      experiences: [
        {
          company: "Techflouu",
          timeframe: "August 2025 – Present",
          role: "Full Stack Engineer",
          achievements: ["I build web and mobile products for clients from start to finish, with NestJS, Next.js, React Native and PostgreSQL. I joined as an intern and became full time in October 2025."],
          images: [],
        },
        {
          company: "IBM SkillsBuild x Universitas Ciputra",
          timeframe: "February 2025 – September 2025",
          role: "AI Developer",
          achievements: ["Built LeafsAI, which diagnoses mango leaf diseases from a photo and answers questions about them with IBM Watsonx."],
          images: [],
        },
        {
          company: "App Store Bootcamp",
          timeframe: "March 2025 – August 2025",
          role: "iOS Developer",
          achievements: ["Improved BillBro with user feedback, better onboarding and App Store optimization."],
          images: [],
        },
        {
          company: "PT Salam Pacific Indonesia Lines",
          timeframe: "February 2025 – August 2025",
          role: "AI Intern",
          achievements: ["Built document scanning for a Flutter app, a model that predicts logistics lead times, and an image classifier that retrains itself."],
          images: [],
        },
        {
          company: "Apple Developer Academy @ UC",
          timeframe: "March 2024 – December 2024",
          role: "iOS Developer",
          achievements: ["Led development of ArchCalculator and BillBro, and released both on the App Store."],
          images: [
            {
              src: "/images/projects/project-01/certificate-apple.jpeg",
              alt: "Apple Developer Academy",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-01/swift.png",
              alt: "BillBro on the App Store",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-01/grad.jpeg",
              alt: "Apple Developer Academy",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-01/billbro.jpeg",
              alt: "Apple Developer Academy",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          company: "Universitas Ciputra Surabaya",
          timeframe: "February 2023 – January 2024",
          role: "Teaching and Research Assistant",
          achievements: ["Taught programming and mobile development, helped create Bebras computational thinking modules, and built learning tools as an AI research intern."],
          images: [],
        },
      ],
    },
    openSource: {
      display: true,
      title: "Open Source",
      items: [
        {
          title: "Panic Skills",
          link: "https://github.com/Marsh16/pretty-odd-skills",
          description: "14 Claude Code skills for video, design, websites and 3D printing. Install the pack, or fork it and make your own.",
        },
        {
          title: "Skills Not Tragedies",
          link: "https://github.com/Marsh16/skills-not-tragedies-app",
          description: "A web app that puts the same ideas behind simple buttons, for people who do not use Claude Code.",
        },
      ],
    },
    studies: {
      display: true,
      title: "Education",
      institutions: [
        {
          name: "Universitas Ciputra Surabaya",
          description: <>Informatics, GPA 3.85. Finished my thesis in the 7th semester and published research in a SINTA 4 journal.</>,
        },
      ],
    },
    certifications: {
      display: true,
      title: "Certifications",
      items: [
        {
          title: "Artificial Intelligence Professional Certificate (CAIPC)",
          issuer: "CertiProf",
          issued: "Mar 2025",
          expires: "Jan 2028",
          credentialId: "JLRKSDSHPSR-WWTTQHVCW-YQWSYDSBDB",
          skills: [
            "Artificial Intelligence (AI)",
            "Machine Learning",
            "Python (Programming Language)",
          ],
        },
        {
          title: "Lifelong Learning",
          issuer: "CertiProf",
          issued: "Mar 2025",
          expires: "Mar 2028",
        },
        {
          title: "Certified Programming",
          issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
          issued: "Dec 2024",
          expires: "Dec 2027",
          credentialId: "J6201.2514.6.0003766.2024",
          skills: [
            "MySQL",
            "Swift (Programming Language)",
            "Back-End Web Development",
            "Computer Science",
            "Go (Programming Language)",
            "Programming",
            "Databases",
            "REST API",
            "Unit Testing",
            "Object-Oriented Programming (OOP)",
            "Front-End Development",
            "Debugging",
            "Attention to Detail",
          ],
        },
        {
          title: "English Test",
          issuer: "ClarityEnglish",
          issued: "Dec 2023",
          credentialId: "DPT53829949",
        },
      ],
    },
    technical: {
      display: true,
      title: "Skills",
      categories: {
        "Mobile": ["Swift", "SwiftUI", "React Native", "Expo", "Flutter"],
        "Web": ["TypeScript", "React", "Next.js", "NestJS", "Node.js", "Laravel", "Go"],
        "AI": ["Python", "TensorFlow", "Computer Vision", "Claude", "Gemini", "IBM Watsonx", "n8n"],
        "Data & Cloud": ["PostgreSQL", "Supabase", "Firebase", "Docker", "Vercel", "Cloudflare"],
      },
    },
  };

  const work = {
    label: "Work",
    title: "Projects",
    description: "Apps, tools and research I have built.",
  };

  const blog = {
    label: "Blog",
    title: "Articles & Insights",
    description: "Notes from building apps with AI.",
  };

  const achievements = {
    label: "Achievements",
    title: "Achievements",
    description: "Certificates, competitions and published research.",
    categories: {
      "Certifications": [
        {
          title: "Artificial Intelligence Professional Certificate (CAIPC)",
          organization: "Certiprof",
          date: "2025-03-27",
          expiryDate: "2028-01-26",
          description: "Professional certificate in AI concepts and practice.",
          image: "/images/achievements/caipc-certificate.jpg",
          credentialId: "JLRKSDSHPSR-WWTTQHVCW-YQWSYDSBDB",
          credentialUrl: "https://www.credly.com/badges/fab4128e-1bd1-4434-8da7-66672841d004/public_url",
          skills: ["Artificial Intelligence", "AI Professional Practices", "Machine Learning"]
        },
        {
          title: "Apple Developer Academy Certificate",
          organization: "Apple Developer Academy @ UC",
          date: "2024-12-30",
          description: "A ten-month iOS program where I led development of BillBro, now at 500+ downloads.",
          image: "/images/projects/project-01/certificate-apple.jpeg?w=3840&q=75",
          credentialUrl: "https://appledeveloperacademy.uc.ac.id/",
          skills: ["Swift", "SwiftUI", "iOS Development"]
        },
        {
          title: "Certified Programming",
          organization: "Badan Nasional Sertifikasi Profesi (BNSP)",
          date: "2024-12-01",
          expiryDate: "2027-12-01",
          description: "National certificate covering software development, databases and testing.",
          image: "/images/achievements/bnsp-programming-certificate.jpeg",
          credentialId: "J6201.2514.6.0003766.2024",
          credentialUrl: "https://drive.google.com/file/d/1csfC7hoWF6fIlR8TJPVlR34wiMQvBUVv/view",
          skills: ["MySQL", "Swift", "Back-End Web Development"]
        },
        {
          title: "IBM SkillsBuild",
          organization: "IBM SkillsBuild",
          date: "2025-08-08",
          description: "AI program where I built LeafsAI with IBM Watsonx.",
          image: "/images/achievements/ibm-skillsbuild.jpg",
          credentialUrl: "https://skillsbuild.org/",
          skills: ["IBM Watsonx", "Machine Learning", "Computer Vision"]
        }
      ],
      "Courses & Training": [
        {
          title: "App Store Bootcamp",
          organization: "Apple Developer Academy",
          date: "2025-08-31",
          description: "App marketing, onboarding and design, applied to BillBro.",
          image: "/images/achievements/apple-logo.png",
          skills: ["App Store Optimization", "Product Marketing", "UI/UX Design"]
        }
      ],
      "Competitions": [
        {
          title: "East Java Data Hackathon 2023",
          organization: "JCI East Java & JCI4TECH",
          date: "2023-09-24",
          description: "Competed in a three-day hackathon on data and technology.",
          image: "/images/achievements/east-java-hackathon-2023.jpg",
          skills: ["Hackathon", "Innovation", "Technology Solutions"]
        },
        {
          title: "LO KREATIF 2023 - Lomba Nasional Kreativitas Mahasiswa",
          organization: "APTISI WIL VII Jawa Timur",
          date: "2023-11-14",
          description: "Competed in the UI/UX design category of a national student competition.",
          image: "/images/achievements/lo-kreatif-2023.png",
          skills: ["UI/UX Design", "Creativity", "Innovation"]
        }
      ],
      "Awards & Recognition": [
        {
          title: "Full Score Achievement of Red Carpet Night 2022",
          organization: "School of Information Technology · Universitas Ciputra Surabaya",
          date: "2022-02-25",
          description: "Awarded for a 4.0 GPA.",
          image: "/images/achievements/red-carpet-night-2022.jpg",
          skills: ["Academic Excellence", "Information Technology", "4.0 GPA"]
        }
      ],
      "Publications": [
        {
          title: "Implementation of DenseNet Architecture for Mango Leaf Disease Classification",
          organization: "SINTA-4 Indexed Journal",
          date: "2024-10-30",
          description: "A model that classifies mango leaf diseases with 99.5% accuracy.",
          credentialUrl: "https://jurnal.stts.edu/index.php/INSYST/article/view/401",
          skills: ["Deep Learning", "Computer Vision", "Research"]
        }
      ]
    }
  };

  return {
    person,
    social,
    home,
    about,
    work,
    blog,
    achievements,
  };
};

export { createContent };
