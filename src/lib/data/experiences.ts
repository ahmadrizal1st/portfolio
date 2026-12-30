import { Experience } from "../types";

export const experiences: Experience[] = [
  {
    id: "b21f0de3-1c34-419d-924e-6ddfe52aec22",
    slug: "software-engineer-intern-enam-kubuku",
    year: "2026",
    position: "Software Engineer Intern",
    company: "PT Enam Kubuku Indonesia",
    location: "Indonesia",
    imageUrl: "/images/projects/backoffice.png",
    duration: "September 2026 - January 2027",
    description: `Building BO Perpus, the backoffice that digital libraries use to run their collections, members, and reports, while leading the intern team as project manager:

- Library Operations: Member management with bulk import, local content uploads, book recommendations, and donation plans.
- Reporting: Reading, visitor, and content order reports with charts and Excel export.
- Access Control: Separate permissions for viewing, adding, editing, deleting, exporting, and importing in every menu.`,
    achievements: [
      "Led a 5-person intern team, including myself, as project manager",
      "Built the backoffice with Laravel on a multi-tenant database, so each library only works with its own data",
      "Built member management with bulk import, local content uploads, and reading and order reports",
      "Designed per-menu access permissions for each admin group",
      "Covered the main workflows with automated feature and end-to-end tests",
    ],
    skills: [
      "Laravel",
      "PHP",
      "Multi-Tenant Database",
      "Tailwind CSS",
      "Alpine.js",
      "Playwright",
      "Project Management",
    ],
    type: "intern",
    order: 1,
  },
  {
    id: "669369d9-f9be-4acf-80ca-95ef374f2640",
    slug: "software-engineer-efea-inovasi-solusi",
    year: "2026",
    position: "Software Engineer",
    company: "PT Efea Inovasi Solusi",
    location: "Remote, Indonesia",
    imageUrl: "/images/projects/arsis.png",
    duration: "August 2026 - Present",
    description: `Working remotely on Arsis, a platform where schools and institutions manage student internships (PKL/magang) from placement to certificate:

- Placement: Match students with companies, supervisors, and examiners, then follow each placement through its status.
- Assessment: Flexible scoring templates with scores per learning objective.
- Documents: Certificates, score sheets, and request letters generated from each school's own templates.`,
    achievements: [
      "Built student placement with a kanban board, supervisor assignment, and a clear status flow",
      "Built flexible assessment templates, score sheets, and a print designer for certificates",
      "Added Excel import and export for students, staff, partner companies, and scores",
      "Isolated each institution's data with PostgreSQL row-level security",
    ],
    skills: [
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Row-Level Security",
      "Tabler",
      "jQuery",
      "Docker",
    ],
    type: "part-time",
    order: 2,
  },
  {
    id: "55a5f0ae-cb5d-40c1-bf87-738af214328e",
    slug: "lab-assistant-platform-based-programming",
    year: "2026",
    position: "Laboratory Assistant - Platform-Based Programming",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "October 2026 - January 2027",
    description: `Teaching native Android development with Kotlin in the Platform-Based Programming (PBP) labs, from classic XML layouts to Jetpack Compose:

- Android Fundamentals: Activities, Intents, and dynamic lists with RecyclerView using XML layouts.
- Modern UI: Declarative screens, state, and navigation with Jetpack Compose.
- App Architecture: MVVM with StateFlow, local data with Room, and REST APIs with Retrofit.`,
    achievements: [
      "Taught Android fundamentals with XML layouts, Activities, Intents, and RecyclerView",
      "Guided students in building declarative interfaces and navigation with Jetpack Compose",
      "Introduced MVVM architecture, CRUD with Room, and REST API integration with Retrofit",
    ],
    skills: ["Kotlin", "Android", "XML Layouts", "Jetpack Compose", "MVVM", "Room", "Retrofit"],
    type: "part-time",
    order: 3,
  },
  {
    id: "9f0070e6-b86a-467b-a71e-224a8fabb103",
    slug: "programmer-intern-sistem-kesehatan-indonesia",
    year: "2026",
    position: "Programmer Intern",
    company: "PT Sistem Kesehatan Indonesia",
    location: "Yogyakarta, Indonesia",
    duration: "February 2026 - April 2026",
    description: `Contributed to a Hospital Information System (SIMRS) and HRIS built with Laravel and Filament, supporting hospital operational workflows.`,
    achievements: [
      "Contributed to SIMRS and HRIS modules using Laravel and Filament",
      "Built dynamic, responsive UI components with jQuery and AJAX",
      "Integrated REST APIs and managed multi-database environments (MySQL, PostgreSQL, SQLite)",
      "Performed debugging, testing, and query optimization to improve stability and performance",
    ],
    skills: ["Laravel", "Filament", "jQuery", "REST API", "MySQL", "PostgreSQL"],
    type: "intern",
    order: 4,
  },
  {
    id: "1b9907ce-98fe-4566-a0ab-91f009c29d97",
    slug: "lab-assistant-database-management-systems",
    year: "2025",
    position: "Laboratory Assistant - Database Management Systems",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "September 2025 - December 2025",
    description: `Designed and delivered curriculum covering Database Management Systems and PostgreSQL for students:

- Database Architecture: Guided the installation, configuration, and management of PostgreSQL servers and core SQL operations.
- Data Modeling: Led hands-on sessions in Entity-Relationship Diagram (ERD) design and normalization into relational schemas.
- Query Optimization: Trained students in writing complex SQL queries (joins, subqueries) and fundamental performance tuning.`,
    achievements: [
      "Guided the installation, configuration, and management of a PostgreSQL server",
      "Trained students in Entity-Relationship Diagram (ERD) modeling and schema implementation",
      "Taught writing complex SQL queries and basic query optimization techniques",
      "Supervised students in Database Management Systems labs",
    ],
    skills: [
      "PostgreSQL",
      "SQL",
      "Database Management System (DBMS)",
      "Database Design",
    ],
    type: "part-time",
    order: 5,
  },
  {
    id: "b6adb68b-40d7-4ca0-8678-d35c61d601df",
    slug: "lab-assistant-operating-systems",
    year: "2025",
    position: "Laboratory Assistant - Operating Systems",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "September 2025 - December 2025",
    description: `Facilitated technical training in Operating Systems, focusing on modern infrastructure and deployment workflows:

- Containerization & Virtualization: Instructed students on Docker container lifecycle management and Ubuntu Linux virtualization.
- CI/CD & Version Control: Taught industry-standard collaboration practices using Git and GitHub for team programming.
- Task Automation: Developed practical exercises for writing Bash scripts to automate routine Linux environment operations.`,
    achievements: [
      "Introduced virtualization and Linux fundamentals through Virtual Machines and Ubuntu",
      "Taught Docker basics for containerization and management",
      "Instructed on version control using Git and GitHub for collaboration",
      "Trained students to write Bash scripts for task automation",
    ],
    skills: ["Docker", "Git", "GitHub", "CLI", "Linux", "Ubuntu", "Bash"],
    type: "part-time",
    order: 6,
  },
  {
    id: "fb70ed35-7517-44b6-8ce2-d61ccf380cb4",
    slug: "lab-assistant-object-oriented-programming",
    year: "2025",
    position: "Laboratory Assistant - Object-Oriented Programming",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "September 2025 - December 2025",
    description: `Mentored students in Object-Oriented Programming using Java, bridging theoretical concepts with software engineering practices:

- OOP Architecture: Deep-dived into Encapsulation, Inheritance, Polymorphism, and Abstraction to design modular applications.
- Robust Code Practices: Emphasized error handling, data structures (Collections), and efficient control flow integration.
- Capstone Mentorship: Supervised the end-to-end development of console-based applications, guiding students through problem-solving and architectural decisions.`,
    achievements: [
      "Instructed on fundamental Java syntax and core OOP concepts",
      "Deep-dived into the four pillars of OOP: Encapsulation, Inheritance, Polymorphism, and Abstraction",
      "Practiced using Java collections and control flow in OOP context",
      "Supervised capstone project integrating OOP concepts",
    ],
    skills: ["Object-Oriented Programming (OOP)", "Java"],
    type: "part-time",
    order: 7,
  },
  {
    id: "a1e0e7c4-6720-44ef-88f0-6571c3bd1cb4",
    slug: "ict-teacher-taruna-al-quran",
    year: "2025",
    position: "Extracurricular ICT Teacher",
    company: "Pondok Pesantren Taruna Al-Qur’an",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/extracurricular-ict.jpeg",
    duration: "July 2025 - November 2025",
    description: `Extracurricular ICT Teacher
Al-Qur’an Islamic Boarding School

Taught extracurricular ICT classes for students aged 14–16 (average age 14), focusing on practical digital skills and creativity. The curriculum included:

- Microsoft Office (Word, Excel, PowerPoint) for productivity and academic tasks

- Canva for graphic design and presentation projects

- Scratch for introducing programming logic and problem-solving


Guided students to develop digital literacy, improve their computer proficiency, and apply technology effectively in both academic and personal projects.`,
    achievements: [
      "Developed and delivered ICT curriculum for students aged 14-16",
      "Enhanced students' digital literacy through practical tools like Microsoft Office, Canva, and Scratch",
      "Created learning resources for beginners",
    ],
    skills: [
      "Microsoft Excel",
      "Microsoft Office",
      "Microsoft Word",
      "Microsoft PowerPoint",
      "Canva",
      "Scratch",
    ],
    type: "part-time",
    order: 8,
  },
  {
    id: "c827b135-420c-4603-b46e-4269af4c3f43",
    slug: "documentation-coordinator-akprind-sport-week",
    year: "2025",
    position: "Documentation Coordinator, AKPRIND Sport Week 2025",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprindsportweek.png",
    duration: "July 2025",
    description: `Documentation Design and Publication for the AKPRIND Sport Week event, featuring 6 sports branches: futsal, chess, table tennis, badminton, volleyball, and e-sports (Mobile Legends), held over 6 days from July 18 to 23, 2025. Full documentation available on Instagram @akprindsportweek.`,
    achievements: [
      "Created documentation designs for internal and external organizational needs",
      "Managed creative content for Instagram and TikTok social media",
    ],
    skills: [
      "Documentation Design",
      "Creative Content Management",
      "Social Media Management",
      "Canva",
    ],
    type: "volunteer",
    order: 9,
  },
  {
    id: "a72d6cd0-2382-45ad-89a8-3f4db40cd01e",
    slug: "lab-assistant-structured-programming",
    year: "2025",
    position: "Laboratory Assistant – Structured Programming",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "March 2025 - June 2025",
    description: `Laboratory Assistant – Structured Programming
Universitas AKPRIND Indonesia

- Assisted students in learning basic Python programming with an emphasis on structured coding principles.

- Introduced and guided the practice of writing clean code to improve readability and maintainability.

- Supported students in understanding program structure, modularization, and best coding practices.

- Provided hands-on guidance and feedback to build a strong foundation in structured programming.`,
    achievements: [
      "Assisted students in learning basic Python programming with emphasis on structured coding principles",
      "Introduced and guided the practice of writing clean code to improve readability and maintainability",
      "Supported students in understanding program structure, modularization, and best coding practices",
      "Provided hands-on guidance and feedback to build a strong foundation in structured programming",
    ],
    skills: [
      "Python (Programming Language)",
      "Pandas (Software)",
      "Clean Coding",
      "Basic Programming",
    ],
    type: "part-time",
    order: 10,
  },
  {
    id: "c36bcd6f-4948-473f-aa30-17ebd383af96",
    slug: "lab-assistant-data-structures",
    year: "2025",
    position: "Laboratory Assistant – Data Structures",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "March 2025 - June 2025",
    description: `Laboratory Assistant – Data Structures
Universitas AKPRIND Indonesia

- Assisted students in implementing fundamental data structures (Linked List, Stack, Queue) using C++.

- Guided practical sessions on algorithms including sorting, searching, and filtering techniques.

- Helped students understand the relationship between algorithms and data structures for efficient problem-solving.

- Provided mentoring and feedback to improve students’ coding skills and ability to design structured programs.`,
    achievements: [
      "Assisted students in implementing fundamental data structures (Linked List, Stack, Queue) using C++",
      "Guided practical sessions on algorithms including sorting, searching, and filtering techniques",
      "Helped students understand the relationship between algorithms and data structures for efficient problem-solving",
      "Provided mentoring and feedback to improve students’ coding skills and ability to design structured programs",
    ],
    skills: [
      "Data Structures",
      "C++",
      "Sorting",
      "Filtering",
      "Searching",
      "Queue",
      "Stack",
    ],
    type: "part-time",
    order: 11,
  },
  {
    id: "8b9f3302-3e0e-4f42-84bf-2886d0ebd66d",
    slug: "lab-assistant-algorithm-basic-programming",
    year: "2024",
    position: "Laboratory Assistant – Algorithm and Basic Programming",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/akprind.png",
    duration: "September 2024 - December 2024",
    description: `Laboratory Assistant – Algorithm and Basic Programming
Universitas AKPRIND Indonesia

- Assisted students in learning fundamental programming concepts using C++.

- Guided students in creating and understanding flowcharts to visualize problem-solving steps.

- Supported hands-on practice sessions and provided feedback to improve coding skills.

- Helped students build a strong foundation in algorithmic thinking and structured programming.`,
    achievements: [
      "Assisted students in learning fundamental programming concepts using C++",
      "Guided students in creating and understanding flowcharts to visualize problem-solving steps",
      "Supported hands-on practice sessions and provided feedback to improve coding skills",
      "Helped students build a strong foundation in algorithmic thinking and structured programming",
    ],
    skills: [
      "C++",
      "Basic Programming",
      "Critical Thinking",
      "Logic Programming",
    ],
    type: "part-time",
    order: 12,
  },
  {
    id: "38e8608f-1222-4af0-b1ed-bc5ae5608e2b",
    slug: "general-secretary-humanika",
    year: "2025",
    position: "General Secretary",
    company: "HUMANIKA | Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/humanika.png",
    duration: "January 2025 - February 2026",
    description: `Managed administrative tasks for the organization, including organizing meetings, maintaining records, and handling correspondence. Coordinated events and ensured smooth communication between members and external parties.`,
    achievements: [
      "Organized meetings and events",
      "Maintained organizational records",
      "Handled correspondence and communication",
      "Coordinated with members and external parties",
    ],
    skills: [
      "Administration",
      "Communication",
      "Event Planning",
      "Record Keeping",
    ],
    type: "organization",
    order: 13,
  },
  {
    id: "312f3447-a1a4-4ea6-ae03-096865ac4536",
    slug: "research-and-development-humanika",
    year: "2024",
    position: "Research and Development",
    company: "HUMANIKA | Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/humanika.png",
    duration: "January 2024 - February 2025",
    description: `Collaborated with fellow Informatics students on research and knowledge development in the IT field, and ran training for student competitions such as Gemastik, the Student Creativity Program (PKM), and PPK Ormawa.`,
    achievements: [
      "Collaborated with Informatics students on research and knowledge development in IT",
      "Conducted training for competitions such as Gemastik, PKM, and PPK Ormawa",
    ],
    skills: ["Research", "Training", "Team Collaboration"],
    type: "organization",
    order: 14,
  },
  {
    id: "a8b9460d-f336-45d1-b4cb-b4db05180e79",
    slug: "documentation-design-ppk-ormawa-humanika",
    year: "2024",
    position:
      "Documentation Design and Publication PPK ORMAWA HUMANIKA | Universitas AKPRIND Indonesia",
    company: "Universitas AKPRIND Indonesia",
    location: "Yogyakarta, Indonesia",
    imageUrl: "/images/experience/ppkormawa.png",
    duration: "June 2024 - October 2024",
    description: `Responsible for creating documentation designs, such as activity reports and proposals, for both internal and external organizational needs.

Manage creative content for Instagram and TikTok social media on @ppkormawahumanika, including designing posters, infographics, and promotional videos to raise awareness and encourage public participation.`,
    achievements: [
      "Created documentation designs for internal and external organizational needs",
      "Managed creative content for Instagram and TikTok social media",
    ],
    skills: [
      "Documentation Design",
      "Creative Content Management",
      "Social Media Management",
      "Canva",
      "Figma",
    ],
    type: "volunteer",
    order: 15,
  },
];
