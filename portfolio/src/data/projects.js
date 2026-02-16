// To add a project WITHOUT GitHub: simply omit the "github" field.
// You can add an optional "link" field for a live demo or other URL (e.g. link: "https://example.com").
// Required: id, title, shortDescription, period, tech, description
// Optional: features (array), github (string), link (string)

export const projects = [
  {
    id: "excel-automation",
    title: "Excel Reports Automation Tool",
    shortDescription: "Automated Excel report generation using Python to streamline data analysis and reporting.",
    period: "January 2026 - October 2025",
    tech: ["Python", "Excel", "Data Processing", "Statistical Analysis"],
    description: "Built an automation tool that generates Excel reports programmatically. The project showcases skills in data processing, statistical analysis, business intelligence reporting, and professional software development practices. Streamlined data analysis workflows and improved reporting efficiency.",
    features: [
      "Automated report generation from raw data",
      "Statistical analysis integration",
      "Business intelligence reporting",
      "Data processing pipelines",
    ],
    github: "https://github.com/fjollanebihi/automationtool.git",
  },
  {
    id: "guitar-website",
    title: "Guitar Website",
    period: "January 2026 - Present",
    tech: ["Next.js", "React.js", "Apollo Client", "GraphQL", "i18next"],
    shortDescription: "Multi-language guitar website built with modern web technologies.",
    description: "A full-featured guitar website built with Next.js and React. Implements React i18next for multi-language support (Albanian, English, German), Apollo Client for GraphQL data fetching, and a modern responsive design.",
    features: [
      "Multi-language support (Albanian, English, German)",
      "GraphQL API integration with Apollo Client",
      "Next.js SSR/SSG for performance",
      "Responsive modern UI",
    ],
    github: "https://github.com/fjollanebihi/guitarwebsite.git",
  },
  {
    id: "data-hackathon",
    title: "Data Hackathon Project",
    period: "January 2026 - January 2025",
    tech: ["Databricks", "Python", "Slack API"],
    shortDescription: "Automated data pipelines with Databricks and Python for hackathon.",
    description: "Collaborated in a team hackathon project to develop automated data pipelines using Databricks and Python. Built end-to-end workflows for data processing and report generation, integrated Slack notifications for real-time updates, and improved overall data automation efficiency. Presented the project to judges, demonstrating the pipeline's functionality and impact.",
    features: [
      "End-to-end data pipelines with Databricks",
      "Automated data processing workflows",
      "Slack notifications for real-time updates",
      "Report generation automation",
    ],
  },
  {
    id: "university-management",
    title: "University Management System",
    period: "January 2026 - Present",
    tech: ["Spring Boot", "React.js", "MySQL", "JWT"],
    shortDescription: "Full-stack web application for managing students, professors, and courses.",
    description: "Developed a full-stack web application to manage students, professors, and course registrations. Features a RESTful API built with Spring Boot and MySQL database, JWT authentication with refresh token system, and a modern React frontend.",
    features: [
      "Student, professor, and course management",
      "RESTful API with Spring Boot",
      "JWT authentication and refresh token system",
      "MySQL database integration",
      "React.js frontend",
    ],
    github: "https://github.com/FjollaNebihi/LabCourse",
  },
  {
    id: "data-management",
    title: "DataManagement - Microservices E-Commerce",
    period: "Present",
    tech: ["FastAPI", "React", "Kafka", "MySQL", "JWT", "Docker", "Grafana"],
    shortDescription: "Event-driven e-commerce platform built with FastAPI microservices and React.",
    description: "A modern e-commerce platform built with FastAPI microservices and React frontend. Features event-driven notifications via Kafka, JWT authentication, and comprehensive CI/CD with GitHub Actions. Includes User Service, Stock Service, Order Service, and Notification Service with MySQL persistence, Redis cache, and Grafana monitoring.",
    features: [
      "Microservices architecture (User, Stock, Order, Notification)",
      "Event-driven notifications via Kafka",
      "JWT authentication and authorization",
      "React frontend with Context API",
      "Docker & Docker Compose deployment",
      "CI/CD pipeline with GitHub Actions",
      "Grafana dashboards for monitoring",
    ],
    github: "https://github.com/FjollaNebihi/DataManagement",
  },
];
