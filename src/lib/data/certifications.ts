import { Certification } from "../types";

export const certifications: Certification[] = [
  {
    id: "fb79bf8a-0484-4668-a603-462483b72761",
    name: "Finalist – UX Design Competition, ITCC 2026",
    issuer: "Universitas Udayana",
    date: "2026",
    credentialId: "B/508/UN14.2.5/KM.04.02/2026",
    imageUrl: "/images/certifications/itcc-2026-finalist.jpeg",
    description:
      "Finalist in the university-level UX Design competition at the Information Technology Creative Competition (ITCC) 2026, held on November 6–7, 2026.",
    skills: ["UX Design", "Figma"],
    order: 1,
  },
  {
    id: "94f82caa-29ce-4051-945e-01bb85521f93",
    name: "Author – ICERA 2026",
    issuer: "International Conference on Electronics Representation and Algorithm",
    date: "2026",
    imageUrl: "/images/certifications/icera-2026.jpeg",
    description:
      "Participated as an author at the 5th ICERA on July 25, 2026 with the paper \"Performance and Accuracy Evaluation of PostgreSQL-Pgvector and ChromaDB in Docker Containers\".",
    skills: ["Research", "PostgreSQL", "pgvector", "ChromaDB", "Docker"],
    order: 2,
  },
  {
    id: "d467c5e2-b86e-4f29-ae92-442d3d375980",
    name: "Certificate of Achievement – Student Organization Capacity Strengthening Program (PPK Ormawa) 2024",
    issuer: "Pusat Layanan Pembiayaan Pendidikan Kemendikbud Ristek",
    date: "2024",
    imageUrl: "/images/certifications/ppkormawahumanika-dikti.jpeg",
    credentialUrl:
      "https://drive.google.com/file/d/1bEJYR4nAQLBLF0smhp5WolSIehFElayK/view?usp=drivesdk",
    description:
      "Awarded for active participation in the PPK Ormawa 2024 program. Recognizes contributions to community empowerment, organizational development, and innovative projects for sustainable growth.",
    skills: [
      "Project Management",
      "Community Engagement",
      "Content Management",
    ],
    order: 3,
  },
  {
    id: "da0c0fe1-b27b-4111-ac3e-b0c8128a7240",
    name: "Certificate of Achievement – PPK ORMAWA Grant Recipient 2024",
    issuer: "Universitas AKPRIND Indonesia",
    date: "2024",
    imageUrl: "/images/certifications/ppkormawahumanika-uai.jpeg",
    credentialUrl:
      "https://drive.google.com/file/d/14nOzB8nd95NPwRIBdJn8R0arXJCeMerK/view?usp=drivesdk",
    description:
      "Awarded for obtaining grant funding for PPK ORMAWA 2024. Acknowledges contributions to innovative project proposals for community empowerment and organizational development.",
    skills: ["Project Proposal", "Organizational Development"],
    order: 4,
  },
];
