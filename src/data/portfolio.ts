export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
}

export const projects: Project[] = [
  {
    id: "1",
    title: "SimCare",
    description:
      "An Android application designed for NGOs, clubs, and charitable organizations to request, manage, and accept donations. The platform helps connect donors with organizations and streamlines donation management and communication.",
    techStack: [
      "Angular",
      "Capacitor",
      "TypeScript",
      "Firebase",
      "Node.js",
      "Express",
      "MongoDB",
      "Ant Design",
    ],
  },
  {
    id: "2",
    title: "Techno Triumph",
    description:
      "A job portal platform that connects job seekers with employers. The system provides job listings, application management, user profiles, and recruitment tools for organizations.",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Fastify",
      "MongoDB",
      "Tailwind CSS",
    ],
    demo: "https://www.technotriumph.com/",
  },
  {
    id: "3",
    title: "Turniq",
    description:
      "A virtual queue management system that enables businesses and organizations to manage customer queues digitally, reducing waiting times and improving customer experience through real-time queue tracking.",
    techStack: [
      "React",
      "Node.js",
      "Fastify",
      "Socket io",
      "MongoDB",
      "TypeScript",
      "REST API",
      "Firebase",
      "S3 bucket",
      'AWS'
    ],
    demo: "https://turniq.in",
  },
  {
    id: "4",
    title: "JustGuide",
    description:
      "A guidance and consultation platform that helps users connect with experts through scheduling, communication, and personalized recommendations.",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Fastify",
      "MongoDB",
      "Material UI",
      "Firebase",
      "S3 bucket",
      "OpenAi APIs",
      "Stream.io",
    ],
    demo: "https://www.justguide.me",
  },
  {
    id: "5",
    title: "360TF",
    description:
      "A global trade finance platform that connects banks and corporates digitally, enabling customers to discover financial institutions, streamline trade finance processes, and obtain competitive financing solutions for international trade flows.",
    techStack: [
      "Angular",
      "TypeScript",
      "REST API",
      "Material UI",
      "Jest",
      "AWS",
    ],
    demo: "https://360tf.trade",
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Full-Stack Developer",
    company: "Kriyatma Infotainment LLP",
    period: "September 2024 - Present",
    description:
      "Developing and maintaining scalable web applications using React, Node.js, TypeScript, and MongoDB. Collaborating with cross-functional teams to deliver new features, optimize application performance, integrate third-party APIs, and ensure high-quality, maintainable code through code reviews and best practices.",
  },
  {
    id: "2",
    role: "Full-Stack Developer Trainee",
    company: "Kriyatma Infotainment LLP",
    period: "April 2024 - September 2024",
    description:
      "Worked on full-stack web applications using React, Node.js, Express, and MongoDB. Built responsive user interfaces, developed RESTful APIs, fixed bugs, implemented new features, and gained hands-on experience with Git, Agile workflows, and deployment processes.",
  },
  {
    id: "3",
    role: "Full-Stack Developer Intern",
    company: "Entri Elevate",
    period: "November 2023 - February 2024",
    description:
      "Completed an intensive MERN Stack internship focused on building real-world applications. Developed responsive web interfaces with React, created backend services using Node.js and Express, managed MongoDB databases, and strengthened problem-solving and software development fundamentals.",
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Angular", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Bootstrap", category: "frontend" },
  { name: "Material UI", category: "frontend" },
  { name: "Redux Toolkit", category: "frontend" },
  { name: "React Query", category: "frontend" },
  { name: "Vite", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "Fastify", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "Mongoose", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "JWT Authentication", category: "backend" },
  { name: "Socket.IO", category: "backend" },
  { name: "Zod", category: "backend" },

  // Tools
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "GitLab", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "AWS", category: "tools" },
  { name: "AWS Lambda", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "Netlify", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "npm", category: "tools" },
  { name: "Yarn", category: "tools" },
];
