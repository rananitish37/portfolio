export const profile = {
  name: "Nitish Rana",
  role: "Java Full Stack Developer",
  tagline:
    "Backend-leaning full stack developer building secure, high-throughput microservices — currently shipping banking infrastructure at TCS.",
  location: "Gurugram, India",
  email: "rananitish37@gmail.com",
  phone: "+91 7634898214",
  github: "https://github.com/rananitish37",
  linkedin: "https://www.linkedin.com/in/nitish-rana-094506247/",
  resumeUrl: "/Nitish_Resume.pdf",
  status: "Open to backend / full stack opportunities",
}

export const experience = [
  {
    company: "Tata Consultancy Services",
    role: "Software Development Engineer",
    project: "BANCS Banking Platform",
    location: "Gurugram, India",
    period: "Sep 2024 — Present",
    points: [
      {
        text: "Reduced API latency using cache-aside strategies with Spring Cache and optimized Hibernate queries for high-volume transactions.",
        metric: "−35% latency",
      },
      {
        text: "Designed and maintained RESTful APIs for microservices-based banking applications, improving data retrieval speed via pagination and lazy loading.",
        metric: null,
      },
      {
        text: "Secured application endpoints using Spring Security with JWT-based authentication and role-based access control, eliminating unauthorized access vectors.",
        metric: "JWT + RBAC",
      },
      {
        text: "Built and maintained Jenkins CI/CD pipelines automating build, test, and deployment workflows.",
        metric: "−50% deploy time",
      },
      {
        text: "Engineered automated scheduled batch jobs and event-driven email notification workflows for the Loan Management System, with configurable 1–15 day reminders and CIF-based recipient identification.",
        metric: "0 manual follow-ups",
      },
    ],
  },
]
 
export const projects = [
  {
    name: "Authem — Sneaker & Streetwear Resale Marketplace",
    status: "Building now",
    description:
      "A StockX-style resale marketplace built as microservices, centered on a real-time bid/ask matching engine — buyers place bids, sellers list asks, and a trade executes the instant they cross.",
    highlights: [
      "Bid/ask matching engine as its own service, publishing trade events to Kafka for settlement and notifications",
      "RabbitMQ handles point-to-point workflows — payment processing and authentication verification — decoupled from the high-throughput bid stream",
      "Dockerized services for local dev and deployment parity across environments",
      "MySQL with a database-per-service split for users, listings, bids/asks, and orders",
      "JWT-secured REST APIs with role-based access for Buyer, Seller, and Authenticator/Admin",
    ],
    stack: ["Java", "Spring Boot", "Microservices", "Kafka", "RabbitMQ", "Docker", "MySQL", "React.js", "JWT"],
    link: null,
    code: "https://github.com/",
  },
  {
    name: "VitalArc — AI-Driven Coach",
    status: null,
    description:
      "A scalable microservices platform that evaluates sports-science load data (ACWR) and turns it into coaching decisions, integrating the Claude AI API for domain-specific analysis.",
    highlights: [
      "Dedicated API Gateway with strict database-per-service isolation",
      "Asynchronous, event-driven communication across services using RabbitMQ",
      "Claude AI API integration for structured sports-science evaluation",
      "CI/CD via GitHub Actions with Testcontainers, deployed to AWS ECS Fargate",
    ],
    stack: ["Java 21", "Spring Boot 3", "Microservices", "RabbitMQ", "AWS ECS Fargate", "Claude AI"],
    link: null,
    code: "https://github.com/",
  },
]
 
export const skills = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "SQL", "C"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring MVC", "Microservices", "REST APIs", "Spring Security", "JWT"],
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Data & Testing",
    items: ["MySQL", "PostgreSQL", "JUnit", "Mockito"],
  },
  {
    category: "Tooling & Cloud",
    items: ["Git", "Jenkins", "Postman", "AWS", "Linux", "Docker"],
  },
]
 
export const education = [
  {
    degree: "Bachelor of Engineering, Computer Engineering",
    school: "LD College of Engineering, Ahmedabad",
    period: "Aug 2021 — Jun 2024",
    detail: "CGPA: 8.1 / 10.0",
  },
  {
    degree: "Diploma, Computer Engineering",
    school: "Birla Institute of Technology, Mesra",
    period: "Jul 2018 — Jun 2021",
    detail: "CGPA: 8.9 / 10.0",
  },
]
 
export const achievements = [
  "Secured a Top 5 rank in a corporate coding competition at TCS, earning a performance voucher for exceptional algorithmic problem-solving.",
  "Completed the Spring Boot Microservices Course (Udemy, 2024).",
]