
'use client';
import { FaEnvelope, FaLinkedin, FaGithub, FaGlobe } from 'react-icons/fa';

export const personalInfo = {
    name: "Hari Malam",
    title: "Full Stack MERN Developer",
    contact: [
        { href: "mailto:malamharid@gmail.com", icon: FaEnvelope, text: "malamharid@gmail.com" },
        { href: "https://www.harimalam.in", icon: FaGlobe, text: "Website" },
        { href: "https://www.linkedin.com/in/harimalam", icon: FaLinkedin, text: "LinkedIn" },
        { href: "https://github.com/harimalam", icon: FaGithub, text: "GitHub" },
    ],
    summary: "A highly motivated and detail-oriented Full Stack Developer with a strong foundation in backend technologies, including Node.js and Nest.js, and extensive experience with the MERN stack. Proven ability to design, develop, and deploy robust and scalable web applications from scratch. A collaborative team player with a passion for problem-solving and continuous learning, poised to deliver high-quality software solutions in a fast-paced professional environment."
};

export const sections = {
    summary: { title: "Professional Summary" },
    skills: { title: "Technical Skills" },
    experience: { title: "Experience" },
    education: { title: "Education" },
    projects: { title: "Projects" },
    declaration: { title: "Declaration" },
};

export const skills = {
    frontend: [
        { name: 'HTML', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'SCSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg' },
        { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
        { name: 'Tailwind CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Figma', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'React.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Next.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        // { name: 'Angular.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
    ],
    backend: [
        { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
        { name: 'Fastify.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastify/fastify-original.svg' },
        { name: 'Nest.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
        { name: 'REST API', iconUrl: 'https://img.icons8.com/ios-filled/50/api-settings.png' },
        { name: 'GraphQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
    ],
    microservices: [
        { name: 'TCP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg' },
        { name: 'RabbitMQ', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg' },
        { name: 'gRPC', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grpc/grpc-plain.svg' },
        { name: 'Apache Kafka', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg' },
    ],
    databases: [
        { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'Redis', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
    ],
    devops: [
        { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'GitHub Actions', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        // { name: 'Jenkins', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
        { name: 'CircleCI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/circleci/circleci-plain.svg' },
        // { name: 'Kubernetes', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { name: 'AWS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'GCP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
        { name: 'Azure', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
        { name: 'Firebase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
        { name: 'Cloudflare', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg' },
        { name: 'Nginx', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' },
    ],
    OS: [
        { name: 'Windows', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
        { name: 'Linux', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
        { name: 'macOS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg' },
    ],
    Others: [
        { name: 'C (DSA)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
        { name: 'Java (OOPs)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Numpy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
        { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
        { name: 'FastAPI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    ]
};

export const experience = [
    {
        institution: "Zignuts Technolab",
        location: "Gandhinagar, Gujarat, India",
        date: "Jul 2025 - Present",
        title: "Software Engineer",
        type: "Full-time",
        details: [
            "Working on-site as a Software Engineer, contributing to backend and full-stack projects.",
            "Utilizing NestJS, Node.js, and other technologies to deliver scalable solutions.",
            "Collaborating with cross-functional teams to meet project goals and deadlines.",
            "Participating in code reviews, system design discussions, and mentoring junior developers.",
            "Implementing CI/CD pipelines and optimizing application performance."
        ]
    },
    {
        institution: "Zignuts Technolab",
        location: "Gandhinagar, Gujarat, India",
        date: "Jan 2025 - Jul 2025",
        title: "Software Engineer Intern",
        type: "Internship",
        details: [
            "Completed a 6-month internship focused on backend development using NestJS and Node.js.",
            "Gained hands-on experience with REST APIs, database integration, and code optimization.",
            "Worked closely with senior engineers to learn best practices and agile methodologies.",
            "Contributed to real-world projects and participated in daily stand-ups and sprint planning.",
            "Enhanced debugging and troubleshooting skills through active involvement in production issues."
        ]
    },
    {
        institution: "InfoLabz",
        location: "Remote",
        date: "Jun 2024 - Jul 2024",
        title: "Summer Internship",
        type: "Internship",
        details: [
            "Worked remotely on React.js based frontend modules.",
            "Implemented responsive UI components and collaborated with backend developers.",
            "Improved user experience by optimizing performance and accessibility.",
            "Participated in code reviews and learned modern React best practices."
        ]
    }
];

export const education = [
    {
        institution: "Government Engineering College, Gandhinagar",
        date: "2025 - 2027 (Ongoing)",
        title: "Master of Engineering in Software Engineering",
        details: []
    },
    {
        institution: "Government Engineering College, Modasa",
        date: "2021 - 2025",
        title: "B.E. in Information Technology | 7.6 CGPA",
        details: []
    },
    {
        institution: "Royal Higher Secondary School, Dhoraji",
        date: "2021",
        title: "12th Science (GSHSEB) | 82.05%",
        details: []
    },
    {
        institution: "Lions Secondary School, Manavadar",
        date: "2019",
        title: "10th (GSHSEB) | 93.77%",
        details: []
    }
];

export const projects = [
    {
        title: "HariMalam.in - Personal Portfolio Website",
        description: ["Designed and developed a portfolio website using Next.js, React, and GSAP for smooth animations. Styled with Tailwind CSS and managed global state with Context API. Deployed on Vercel."],
        tags: [
            "Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Context API", "Vercel"
        ]
    },
    {
        title: "Secure Chat App - End-to-End Encrypted Messaging",
        description: ["Engineered a privacy-focused real-time chat system with client-side encryption (E2EE), ensuring messages are unreadable by the server. Built using NestJS, Next.js, Redis for WebSockets, and PostgreSQL with TypeORM."],
        tags: [
            "NestJS", "Next.js", "TypeScript", "Redis", "PostgreSQL", "TypeORM", "WebSockets", "E2EE"
        ]
    },
    {
        title: "EcoSnap - Environmental Issue Reporting System",
        description: ["Developed a full-stack platform to report and manage environmental issues with geolocation, image uploads, and role-based dashboards for users, moderators, and admins. Integrated Google OAuth and real-time status tracking."],
        tags: [
            "Node.js", "Express.js", "MongoDB", "EJS", "Cloudinary", "JWT", "Google OAuth", "Leaflet.js"
        ]
    },
    {
        title: "Haansh - Job Portal Web Application",
        description: ["Built a job listing platform allowing users to search and apply for jobs while employers can post and manage listings. Included session-based authentication, a responsive UI, and category-based job filtering."],
        tags: [
            "Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap", "Session Auth"
        ]
    },
    {
        title: "BlogNest - Full-Stack Blogging Platform",
        description: ["Created a blogging CMS with rich-text editor, SEO-friendly URLs, category/tag management, Cloudinary image support, Google Login, and commenting system. Includes an admin dashboard and responsive design."],
        tags: [
            "Node.js", "Express.js", "MongoDB", "EJS", "Tailwind CSS", "JWT", "Google OAuth", "Cloudinary"
        ]
    },

];
