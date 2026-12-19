// All site content lives here. Components only render it.
// A `null` value means "not supplied yet": the component renders nothing for it.

import instantMernNoodles from '../assets/images/instantmernnoodles.png'
import zoomy from '../assets/images/zoomy.png'
import nulqueue from '../assets/images/nulqueue.png'
import futurevault from '../assets/images/futurevault.png'
import resume from '../assets/cv/Russel_Kurt_Nolasco.pdf'

export const profile = {
  name: 'Russel Kurt Nolasco.',
  shortName: 'Russel Kurt Nolasco',
  initials: 'RN',
  title: 'Software Engineer',
  tagline:
    'Building Java (Spring Boot) services, Databricks/PySpark data pipelines, and Dynamics 365 integrations.',
  // TODO(owner): set a photo path (e.g. an imported image) to replace the "RN" badge.
  heroImage: null,
  heroImageAlt: 'Portrait of Russel Kurt Nolasco',
  // The owner replaces this PDF's contents on their own; keep the path.
  resume,
  links: {
    github: 'https://github.com/kurt-lo',
    linkedin: 'https://www.linkedin.com/in/kurtlo/',
    email: 'kurtlonolasco@gmail.com',
  },
  location: 'Muntinlupa City',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: '2+ yrs', label: 'Experience' },
  { value: '125', label: 'Sales users reached by the Outlook add-in' },
  { value: '9', label: 'Cities served by the sales form' },
  { value: 'Best Capstone', label: 'ITA Bootcamp (four teams)' },
]

export const about = {
  paragraph:
    'Software Engineer with 2+ years of experience building Java (Spring Boot) services, Databricks/PySpark pipelines, and Dynamics 365 integrations. Joined OOCL as a Programmer in August 2024 and was promoted to Software Engineer in August 2026. Graduated with a BS in Information Technology from NU Laguna in 2024.',
  education: 'BS Information Technology, NU Laguna, 2024',
}

export const experience = [
  {
    id: 'oocl-se',
    year: '2026',
    role: 'Software Engineer',
    company: 'OOCL (Philippines) Inc.',
    dates: 'Aug 2026 – Present · Manila, Philippines',
    open: true,
    bullets: [
      'Built from scratch and deployed an Outlook add-in (Office.js, Spring Boot, MSAL) linking emails to Dynamics 365 records for 125 North American sales users',
      'Co-developed the redesign of the case process into Dynamics 365 in a Spring Boot (Java) service (Hibernate/JPA); maintain opportunity publishing via RabbitMQ',
      'Plan, design, and implement Databricks jobs consolidating three email sources (two new) into silver and gold layers for email, activity party, and attachment data',
      'Contribute to Python ETL jobs (PySpark) loading email, contact, and activity data into Dynamics 365; deployed with Docker and Azure DevOps CI/CD',
      'Support Databricks jobs that handle hundreds to tens of thousands of emails each; helped recover missed email-attachment data in production after a Databricks misconfiguration; enhanced the actual email-attachment job',
      'Contribute to automating Dynamics 365 sales processes with JavaScript, Power Automate, and Power Apps (sales form for nine cities in 2–3 minutes)',
    ],
  },
  {
    id: 'oocl-programmer',
    year: '2024',
    role: 'Programmer',
    company: 'OOCL (Philippines) Inc.',
    dates: 'Aug 2024 – Jul 2026 · Manila, Philippines',
    open: false,
    // The approved OOCL bullets are listed once, under Software Engineer. The brief gives none
    // specific to the Programmer title, so this row shows title, company, and dates only.
    bullets: [],
  },
  {
    id: 'spiralytics',
    year: '2024',
    role: 'Full Stack Web Development Intern',
    company: 'Spiralytics Inc.',
    dates: 'Jan 2024 – May 2024',
    open: false,
    bullets: [
      'Customized WordPress/WooCommerce sites for about 5 clients; set up Google Tag Manager conversion tracking for SEO',
    ],
  },
]

export const featuredProject = {
  title: 'ContainerTrack',
  subtitle: 'ITA Bootcamp Capstone · Aug 2025 – Sep 2025',
  award: 'Best Capstone Award',
  bullets: [
    'Co-developed a cargo movement tracking web application in a team of five; won Best Capstone Award among four competing teams',
    'Built Spring Boot REST APIs (JPA, MySQL, JWT, Kafka) and a React dashboard with PDF export; wrote JUnit tests for container service, controller, and repository',
  ],
  stack: ['Spring Boot', 'Kafka', 'MySQL', 'React', 'Vite', 'JUnit'],
  code: 'https://github.com/kurt-lo/capstone-group4',
  live: null,
  // TODO(owner): no demo link exists yet; set `demo` when one does.
  demo: null,
}

export const moreProjects = [
  {
    id: 'instant-mern-noodles',
    title: 'Instant Mern Noodles',
    description: 'A fullstack e-commerce for instant noodles.',
    image: instantMernNoodles,
    imageAlt: 'Homepage of Instant Mern Noodles',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    code: 'https://github.com/kurt-lo/instantmern-noodles',
    live: null,
    demo: 'https://drive.google.com/file/d/1f5PExk3A1_aCT9C_Kxk32gK2SgKjVTSF/view',
  },
  {
    id: 'zoomy',
    title: 'Zoomy',
    description: 'A video conference call.',
    image: zoomy,
    imageAlt: 'Homepage of Zoomy',
    stack: ['Next.js', 'Tailwind CSS'],
    code: 'https://github.com/kurt-lo/Zoomy',
    live: 'https://zoomy-gray.vercel.app/',
    demo: 'https://www.youtube.com/watch?v=ue3OmChzzIM',
  },
  {
    id: 'queueing-management-system',
    title: 'Queueing Management System',
    description: 'Developed a queue management system for NU Laguna campus',
    image: nulqueue,
    imageAlt: 'Queueing Management System for NU Laguna',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'jQuery', 'Bootstrap', 'MySQL'],
    code: 'https://github.com/kurt-lo/NUL-QUEUE',
    live: null,
    demo: null,
  },
  {
    id: 'future-vault',
    title: 'Future Vault',
    description:
      'A desktop application that predict number of student enrollment based on historical data.',
    image: futurevault,
    imageAlt: 'Overview of Future Vault',
    stack: ['Python', 'NumPy'],
    code: 'https://github.com/kurt-lo/futurevault',
    live: null,
    demo: null,
  },
]

export const skillGroups = [
  {
    title: 'Languages and frameworks',
    items: [
      'Java', 'Python', 'JavaScript (ES6)', 'SQL', 'Spring Boot', 'Spring Security',
      'Hibernate', 'JPA', 'React', 'Vite', 'Node.js', 'Office.js', 'MSAL', 'JUnit',
      'pandas', 'PySpark',
    ],
  },
  {
    title: 'Data and messaging',
    items: [
      'Databricks', 'Delta Lake', 'ETL', 'MySQL', 'MongoDB', 'RabbitMQ',
      'Apache Kafka', 'REST API',
    ],
  },
  {
    title: 'Platform and DevOps',
    items: [
      'Dynamics 365', 'Power Apps', 'Power Automate', 'SharePoint', 'Docker',
      'Azure DevOps', 'GitLab', 'CI/CD', 'Git', 'Agile',
    ],
  },
  {
    title: 'Training',
    items: [
      'React – The Complete Guide (Udemy)',
      'OOCL Cybersecurity training',
      'OOCL AI training',
      'OOCL Leadership training',
    ],
  },
]
