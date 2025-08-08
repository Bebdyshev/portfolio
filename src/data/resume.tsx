import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Berdyshev Kerey",
  initials: "BK",
  url: "https://bebdyshev.github.io",
  location: "Aktobe, Kazakhstan",
  locationLink: "https://www.google.com/maps/place/aktobe",
  description:
    "Full-Stack Developer and AI enthusiast. I love building innovative solutions and participating in hackathons. Currently working on Nomady.live.",
  summary:
    "I'm a passionate Full-Stack Developer with expertise in AI and machine learning. Currently working as a Full-Stack Developer at nFactorial Incubator 2025 and founder of [Nomady.live](https://nomady.live), an AI-powered travel planner. I have experience in developing AI-driven applications, from flood prediction systems to telemedicine platforms. I've participated in numerous hackathons and won several competitions, including Infomatrix-Asia and NASA Space Apps Hackathon.",
  avatarUrl: "/kerey.jpeg",
  skills: [
    "Python",
    "C++",
    "JavaScript",
    "TypeScript",
    "SQL",
    "Golang",
    "React",
    "Next.js",
    "FastAPI",
    "TensorFlow",
    "Keras",
    "LangChain",
    "OpenAI API",
    "Gemini API",
    "Pinecone",
    "Docker",
    "PostgreSQL",
    "MongoDB",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "berdyshev.k1004@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/bebdyshev",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kerey-berdyshev/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Telegram: {
        name: "Telegram",
        url: "https://t.me/BEBdysh",
        icon: Icons.telegram,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:berdyshev.k1004@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "nFactorial Incubator 2025",
      href: "https://nomady.live",
      badges: ["Founder", "Full-Stack Developer"],
      location: "Remote",
      title: "Full-Stack Developer, Founder of Nomady.live",
      logoUrl: "/nfactorial_incubator_logo.jpeg",
      start: "Jun 2025",
      end: "Present",
      description:
        "Built and launched Nomady.live, an AI-powered travel planner with smart itinerary generation, flight/hotel search, and multi-agent architecture using FastAPI, LangChain, and Next.js. Reached 1,000+ users.",
    },
    {
      company: "Master Education",
      href: "#",
      badges: ["Full-Stack Developer"],
      location: "Remote",
      title: "Full-Stack Developer",
      logoUrl: "/master.edu.jpg",
      start: "Jan 2025",
      end: "Present",
      description:
        "Developing full-stack applications and web solutions using modern technologies and frameworks.",
    },
    {
      company: "National Statistics Bureau, Kazakhstan",
      href: "#",
      badges: ["Intern"],
      location: "Kazakhstan",
      title: "Intern",
      logoUrl: "/bns_logo_105_1024.png",
      start: "Aug 2024",
      end: "Aug 2024",
      description:
        "Analyzed large datasets to extract insights and assist in report preparation. Worked with FoxPro databases to optimize data management and processing.",
    },
    {
      company: "Freelance",
      href: "#",
      badges: ["Software Developer"],
      location: "Remote",
      title: "Software Developer",
      logoUrl: "/upwork-round-black.png",
      start: "December 2025",
      end: "Present",
      description:
        "Currently developing the frontend for a taxi application, focusing on UI/UX design and seamless user experience.",
    },
  ],
  education: [
    {
      school: "Nazarbayev Intellectual Schools",
      href: "#",
      degree: "High School Diploma",
      logoUrl: "/nazarbayev_intellectual_schools_logo.jpeg",
      start: "2018",
      end: "2021",
    },
    {
      school: "New York University",
      href: "#",
      degree: "3-month Research Program with Predictive Analytics Professor",
      logoUrl: "/nyu.png",
      start: "2023",
      end: "2023",
    },
    {
      school: "Lazaridis School of Business & Economics",
      href: "#",
      degree: "Business Administration",
      logoUrl: "/laurier.png",
      start: "2022",
      end: "2023",
    },
    {
      school: "Coursera",
      href: "https://coursera.org",
      degree: ".NET backend development",
      logoUrl: "/Coursera-Logo.png",
      start: "June 2024",
      end: "June 2024",
    },
  ],
  projects: [
    {
      title: "Flood Prediction System",
      href: "#",
      dates: "Apr 2024 - Present",
      active: true,
      description:
        "Developed an AI-driven flood monitoring system using IoT sensors, GRU-based analysis, and GAN-generated data. Role: ML Engineer, Backend Developer.",
      technologies: [
        "TensorFlow",
        "Keras",
        "FastAPI",
        "Python",
        "IoT",
        "GRU",
        "GAN",
        ".NET",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/flood-prediction",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Fire Spread Prediction System",
      href: "#",
      dates: "Apr 2024 - Present",
      active: true,
      description:
        "Created a CNN AutoEncoder to predict fire spread with real-time web visualization. Role: ML Engineer.",
      technologies: [
        "TensorFlow",
        "Keras",
        "FastAPI",
        ".NET",
        "CNN",
        "AutoEncoder",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/fire-prediction",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "The HealHunter - AI Telemedicine",
      href: "#",
      dates: "Oct 2024 - Dec 2024",
      active: false,
      description:
        "Developed an AI-powered diagnostics system analyzing images, symptoms, and test data. Integrated chatbot and OpenAI Whisper for transcription.",
      technologies: [
        "Next.js",
        "React",
        "FastAPI",
        ".NET",
        "Gemini API",
        "OpenAI API",
        "Whisper",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/ai-telemedicine",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "CandyData - HR AI",
      href: "#",
      dates: "September 2024 - Present",
      active: true,
      description:
        "Built an AI agent for CV screening, candidate search, and technical interviews using Heygen and Pinecone.",
      technologies: [
        "FastAPI",
        ".NET",
        "OpenAI API",
        "React",
        "Next.js",
        "Pinecone",
        "Heygen",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/hr-ai",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "AI-Powered Library Web App",
      href: "#",
      dates: "September 2024",
      active: false,
      description:
        "Created an AI-based book search and reservation system with NLP-powered recommendations.",
      technologies: [
        "Python",
        "Flask",
        "React",
        "PostgreSQL",
        "NLP",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/library-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Vulnerability Scanner",
      href: "#",
      dates: "December 2024",
      active: false,
      description:
        "Developed an automated security scanner for IPs/domains using Sploitus.",
      technologies: [
        "Python",
        "Shodan API",
        "Sploitus",
        "FastAPI",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/bebdyshev/vulnerability-scanner",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Infomatrix-Asia",
      description: "1st place (600+ teams)",
      location: "Asia",
      dates: "Mar 2025",
      image: "/infomatrix_logo.png",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "Decentrathon 2.0",
      description: "3rd place (700+ teams, 500K KZT prize)",
      location: "Kazakhstan",
      dates: "Oct 2024",
      image: "/decentrathon.png",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "NURIS, Hardware Challenge 4.0",
      description: "1st place (150+ teams, 500K KZT prize)",
      location: "Kazakhstan",
      dates: "Nov-Dec 2024",
      image: "/nuris.svg",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "Daryn, Republican Scientific Projects Competition",
      description: "1st place (1000+ teams)",
      location: "Kazakhstan",
      dates: "Sept 2024 - Feb 2025",
      image: "/daryn.svg",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "NASA, Space Apps Hackathon",
      description: "1st place (100+ teams, 400K KZT prize)",
      location: "Global",
      dates: "Oct 2024",
      image: "/space-apps.png",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "Terricon Valley, HackTheBookshelf",
      description: "2nd place (70+ teams, 200K KZT prize)",
      location: "Kazakhstan",
      dates: "Sept 2024",
      image: "/terricon.svg",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "BICAP, Hackathon",
      description: "2nd place (200+ teams, 100K KZT prize)",
      location: "Kazakhstan",
      dates: "Sept 2024",
      image: "/bicap.svg",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
    {
      title: "KazRockets, Satellite Design Tournament",
      description: "1st place (250+ teams, 200K KZT prize)",
      location: "Kazakhstan",
      dates: "Sept 2024",
      image: "/kazrockets.svg",
      links: [
        {
          title: "Certificate",
          href: "#",
          icon: <Icons.award className="size-3" />,
        },
      ],
    },
  ],
};
