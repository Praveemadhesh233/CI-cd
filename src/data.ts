import { Project, Experience, Certification, SkillCategory, TimelineEvent, Achievement } from './types';

export const personalInfo = {
  name: 'Praveen M',
  title: 'Software Developer',
  location: 'Dharmapuri, Tamil Nadu, India',
  email: 'praveenmadesh233@gmail.com',
  phone: '+91 9342263135',
  github: 'https://github.com/Praveemadhesh233',
  linkedin: 'https://linkedin.com/in/praveen-madhesh',
  resumeUrl: '/assets/resume/Praveen_M_Resume.pdf',
  bio: 'Highly skilled Software Developer and Databricks Certified Data Engineer specializing in building robust web applications, high-performance REST APIs, and enterprise data analytics pipelines. With hands-on internship experience across full-stack development, automation, and analytics dashboards, I bridge the gap between secure, scalable backend architectures and fluid, responsive user experiences.',
};

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    metric: '3',
    title: 'Professional Internships',
    description: 'Practical industry exposure across Software Engineering, Data Pipelines, and Web Development.',
  },
  {
    id: 'ach-2',
    metric: '3x',
    title: 'Databricks Certified',
    description: 'Certified Professional Data Engineer, Data Analyst, and Generative AI Engineer.',
  },
  {
    id: 'ach-3',
    metric: '10+',
    title: 'Full-Stack & Analytics Projects',
    description: 'Designed and deployed scalable applications, microservices, and live dashboards.',
  },
  {
    id: 'ach-4',
    metric: '100%',
    title: 'REST API & CI/CD Delivery',
    description: 'Engineered high-throughput, secure ASP.NET Core APIs with automated Docker deployments.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Backend',
    skills: [
      { name: 'C# / .NET', level: 92 },
      { name: 'ASP.NET Core', level: 90 },
      { name: 'REST APIs', level: 95 },
      { name: 'Node.js', level: 85 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 88 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'HTML5 & CSS3', level: 95 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'SQL Server', level: 88 },
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 85 },
    ],
  },
  {
    category: 'DevOps',
    skills: [
      { name: 'Docker', level: 85 },
      { name: 'Kubernetes', level: 75 },
      { name: 'GitHub Actions', level: 82 },
      { name: 'Linux OS', level: 80 },
    ],
  },
  {
    category: 'Analytics',
    skills: [
      { name: 'Databricks', level: 92 },
      { name: 'Kafka Message Bus', level: 78 },
      { name: 'n8n Workflow Automation', level: 90 },
      { name: 'Power BI / Recharts', level: 85 },
    ],
  },
  {
    category: 'Artificial Intelligence',
    skills: [
      { name: 'OpenCV Computer Vision', level: 82 },
      { name: 'LLM Orchestration', level: 85 },
      { name: 'AI Automations', level: 90 },
      { name: 'Predictive Modeling', level: 80 },
    ],
  },
];

// Flat tech stack list for quick badge listings
export const techStackData = {
  languages: ['C#', 'Python', 'SQL', 'JavaScript', 'TypeScript'],
  frontend: ['HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Framer Motion'],
  backend: ['ASP.NET Core', 'REST APIs', 'Node.js', 'Express'],
  database: ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL'],
  devops: ['Docker', 'Kubernetes', 'Linux', 'GitHub Actions', 'Git'],
  analytics: ['Databricks', 'Apache Kafka', 'Power BI', 'n8n Workflow Engine'],
  tools: ['Git', 'GitHub', 'Postman API Client', 'OpenCV'],
};

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Breakthru.ai',
    role: 'Software / Data Engineer Intern',
    period: 'Jan 2026 - Present',
    highlights: [
      'Built production-grade Databricks ETL pipelines to transform structured telemetry streams and unstructured datasets.',
      'Created complex automated intelligence workflows using n8n, saving over 30 hours of manual lookup work per week.',
      'Designed and developed the company official website from scratch using high-performance React and Tailwind CSS.',
      'Developed secure, containerized microservices and microservice REST APIs utilizing C#, .NET, and PostgreSQL, deployed via Docker and Kubernetes.',
      'Implemented robust CI/CD automations using GitHub Actions, ensuring consistent and secure code deployments.',
      'Integrated prescriptive analytics algorithms within active client dashboards to provide actionable optimization recommendations.',
    ],
  },
  {
    id: 'exp-2',
    company: 'Learnfli',
    role: 'Web Development Intern',
    period: 'Jul 2025 - Dec 2025',
    highlights: [
      'Developed fully responsive web interfaces using HTML, CSS, JavaScript, and Node.js for optimized client viewing.',
      'Configured MongoDB database architectures, optimizing collection indices to accelerate query speeds for active portal accounts.',
      'Managed code revision control and collaborative feature branches using Git and GitHub, adhering to clean agile standards.',
    ],
  },
  {
    id: 'exp-3',
    company: 'Go I Media',
    role: 'Web Development Intern',
    period: 'Jan 2025 - Jun 2025',
    highlights: [
      'Engineered a complete portfolio and landing page platform for corporate services, elevating user click-through engagement.',
      'Implemented secure user authentication and login systems using robust session management and encryption algorithms.',
      'Built custom e-commerce product catalogs with seamless checkout simulations and dynamic filtering controls.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Driver Drowsiness Detection System',
    description: 'AI-powered computer vision system designed to monitor driver eye-closure rate and facial fatigue patterns in real-time, instantly triggering alarms to prevent road accidents.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Keras', 'NumPy', 'Dlib'],
    features: [
      'Real-time video frame parsing via low-latency camera inputs.',
      'Calculates Eye Aspect Ratio (EAR) to measure micro-sleep episodes dynamically.',
      'Detects yawning metrics utilizing facial landmark coordinates.',
      'Triggers synchronous warning sound alarms when drowsiness metrics breach defined thresholds.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'ai',
  },
  {
    id: 'proj-2',
    name: 'Company Official Website',
    description: 'Corporate portal built for Breakthru.ai featuring high-performance layouts, immersive scrolling animations, and glassmorphism styling to project modern technical excellence.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    features: [
      'Fully responsive, SEO-optimized semantic HTML architecture.',
      'Stunning glassmorphism UI containers and interactive hover glow layouts.',
      'Optimized performance achieving top-tier ratings on mobile and desktop viewports.',
      'Secure contact workflows with custom form verification schemas.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'fullstack',
  },
  {
    id: 'proj-3',
    name: 'Business Development Automation',
    description: 'Automated intelligence pipeline designed with n8n and Databricks to discover, extract, and qualify high-intent business leads from web indexing feeds.',
    tech: ['n8n', 'Python', 'Databricks', 'PostgreSQL', 'REST APIs', 'Slack API'],
    features: [
      'Multi-stage scheduling nodes fetching targeted records autonomously.',
      'NLP classification scoring leads based on matching product alignment definitions.',
      'Direct data syncing to PostgreSQL tables with high transaction isolation.',
      'Real-time automated Slack alerts and custom formatted pitch emails.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'analytics',
  },
  {
    id: 'proj-4',
    name: 'T-Rams Platform',
    description: 'Enterprise transactional record management and microservice platform architected to process high-throughput data audits and broker event notifications.',
    tech: ['C#', 'ASP.NET Core', 'SQL Server', 'Docker', 'Kubernetes', 'Apache Kafka'],
    features: [
      'Decoupled architecture with high-performance C# microservices.',
      'Robust transaction auditing using secure REST API endpoints with JWT authentication.',
      'Event streaming using Apache Kafka for real-time transaction logs.',
      'Fully containerized with Docker and orchestrated using Kubernetes manifests.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'fullstack',
  },
  {
    id: 'proj-5',
    name: 'Heat Exchanger Analytics Dashboard',
    description: 'Industrial IoT analytics dashboard that monitors thermal flow rates, pipe corrosion parameters, and logs anomalies in thermodynamic machinery.',
    tech: ['Databricks', 'Apache Spark', 'Python', 'SQL Server', 'React', 'Recharts'],
    features: [
      'Ingests high-frequency real-time temperature sensor telemetry.',
      'Runs Spark predictive maintenance algorithms to flag tube corrosion risks.',
      'Stunning charting comparing current performance vs baseline standards.',
      'One-click automated thermal analysis PDF export utility.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'analytics',
  },
  {
    id: 'proj-6',
    name: 'Prescriptive Analytics Dashboard',
    description: 'Advanced business intelligence center integrating prescriptive optimization engines to advise team resource allocations and maximize budget utility.',
    tech: ['Python', 'C#', 'ASP.NET Core', 'React', 'PostgreSQL', 'Docker', 'Recharts'],
    features: [
      'Prescriptive solver recommending ideal budget splits based on active goals.',
      'Interactive sandbox enabling users to run complex scenario simulations.',
      'Responsive data visualization using high-contrast Recharts canvas.',
      'Seamless multi-user cloud synchronization with strict database locks.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'analytics',
  },
  {
    id: 'proj-7',
    name: 'Battery Health Analytics Dashboard',
    description: 'Advanced energy telemetry dashboard tracking electric vehicle battery cells, plotting charge cycles, state-of-health decay, and thermal curves.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Databricks', 'REST APIs'],
    features: [
      'Comparative cell view overlaying charge capacity curves side by side.',
      'Advanced linear regression algorithms projecting remaining battery lifetime.',
      'Monitors state-of-health (SoH) metrics and internal resistance trends.',
      'Fast client-side CSV and Excel data exporters.'
    ],
    github: 'https://github.com/Praveemadhesh233',
    category: 'analytics',
  },
];

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    title: 'Databricks Certified Data Engineer Professional',
    issuer: 'Databricks',
    year: '2026',
  },
  {
    id: 'cert-2',
    title: 'Databricks Certified Data Analyst',
    issuer: 'Databricks',
    year: '2025',
  },
  {
    id: 'cert-3',
    title: 'Databricks Generative AI Engineer',
    issuer: 'Databricks',
    year: '2026',
  },
  {
    id: 'cert-4',
    title: 'Web Development Certification',
    issuer: 'Learnfli & Go I Media',
    year: '2025',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'tl-1',
    type: 'internship',
    title: 'Software / Data Engineer Intern',
    subtitle: 'Breakthru.ai',
    period: 'Jan 2026 - Present',
    description: 'Designing Databricks ETL pipelines, ASP.NET Core REST APIs, n8n automations, company portal in React, and container deployment under Docker/K8s.',
  },
  {
    id: 'tl-2',
    type: 'certification',
    title: 'Professional Certifications',
    subtitle: 'Databricks Professional & Analyst Level',
    period: '2025 - 2026',
    description: 'Achieved elite professional certifications in enterprise Spark pipeline design, data analytics, and generative AI patterns.',
  },
  {
    id: 'tl-3',
    type: 'internship',
    title: 'Web Development Intern',
    subtitle: 'Learnfli',
    period: 'Jul 2025 - Dec 2025',
    description: 'Engineered responsive frontends, structured MongoDB datastores, and managed agile versioning cycles under Git.',
  },
  {
    id: 'tl-4',
    type: 'education',
    title: 'Master of Computer Applications (MCA)',
    subtitle: 'Postgraduate Degree',
    period: '2024 - 2026',
    description: 'Specialized in Advanced Software Engineering, Cloud Architecture, Distributed Databases, and Artificial Intelligence.',
  },
  {
    id: 'tl-5',
    type: 'internship',
    title: 'Web Development Intern',
    subtitle: 'Go I Media',
    period: 'Jan 2025 - Jun 2025',
    description: 'Built customer landing platforms, secure encrypted login dashboards, and simulated e-commerce modules.',
  },
  {
    id: 'tl-6',
    type: 'education',
    title: 'B.Sc Computer Science',
    subtitle: 'Undergraduate Degree',
    period: '2021 - 2024',
    description: 'Acquired foundational proficiency in Object-Oriented Programming (C#/Java/Python), Data Structures, Algorithms, and Relational Systems.',
  },
];
