import { Paper } from "../types";

export const papers: Paper[] = [
  {
    id: "2d44d374-7bb6-4855-b513-fcb6a9a4d524",
    slug: "yolov8-waste-detection-small-businesses",
    title:
      "Accuracy and Computational Efficiency of YOLOv8 Waste Detection for Small Waste Management Businesses",
    authors: [
      "Indah Dwi Putri",
      "Friena Sellisya Saputri",
      "Ahmad Rizal",
      "Edhy Sutanta",
    ],
    venue:
      "Bengkulu International Conference on Economics, Management, Business and Accounting (BICEMBA) 2026, pp. 447–460",
    date: "December 2026",
    doi: "10.33369/bicemba.3.2026.1306",
    pdf: "/papers/yolov8-waste-detection.pdf",
    license: "by-sa",
    abstract:
      "Efficient waste management is a crucial part of the transition to a green economy. Image-based waste detection offers a practical operational solution, yet high-accuracy models typically demand substantial hardware capacity, and waste in the field is often stacked and partially hidden. This study asks three questions. Do the attention mechanisms CBAM, SE, and ECA improve the accuracy of YOLOv8n in detecting waste? How much computational overhead do they add? And what do the answers mean for small organizations that must decide where to spend limited resources? The baseline model and three variants were trained with identical hyperparameters on the combined TACO and TrashNet datasets. Accuracy was measured with precision, recall, and mAP50 at several occlusion levels, and efficiency was measured with parameter count, GFLOPs, model size, and latency. All three attention variants reached a lower mAP50 than the baseline (0.136 to 0.153 against 0.185), and a similar pattern appeared in the heavily occluded subset, even though the added computational cost was almost nil (under 0.4 percent of parameters). The interpretation most consistent with these observations is that the training data were limited in volume and skewed in class distribution, rather than that the attention mechanisms failed. The baseline training curve shows signs of overfitting. Because each configuration was trained only once, this remains an interpretation and not a proven cause. The results point to a practical boundary condition for architectural enhancements when data are scarce. Small waste management organizations may therefore do better to collect and balance local data before investing in model modifications.",
    order: 1,
  },
  {
    id: "a817bc47-633c-4fd8-9591-990a5eb13c42",
    slug: "kilonin-circular-economy-platform",
    title:
      "Kilonin: A Circular Economy Platform Based on Design Science Research to Enhance Community Empowerment in the Waste Trade",
    authors: [
      "Friena Sellisya Saputri",
      "Ahmad Rizal",
      "Indah Dwi Putri",
      "Edhy Sutanta",
    ],
    venue:
      "Bengkulu International Conference on Economics, Management, Business and Accounting (BICEMBA) 2026, pp. 495–506",
    date: "December 2026",
    doi: "10.33369/bicemba.3.2026.1319",
    pdf: "/papers/kilonin-circular-economy.pdf",
    license: "by-sa",
    abstract:
      "The increase in household waste volume has raised a number of issues in the waste management and trading system, including information asymmetry, logistical inefficiencies, and low levels of trust between waste generators and collectors. In response to these issues, this study aims to evaluate Kilonin, a digital circular economy platform, as a digital technology intervention to optimize the waste management and trading process between waste generators and collectors. This study applies a Design Science Research (DSR) approach integrated with the System Development Life Cycle (SDLC) stages to systematically guide the process of problem identification, artifact design, implementation, and platform evaluation. During the implementation stage, the researchers built the platform's technical infrastructure by separating the concurrency-based backend system developed using the Go programming language from the cross-platform user interface, which was built using the Flutter framework. The novelty of the Kilonin platform lies in the implementation of two key features: a \"one-account, two-role\" identity architecture that allows each actor to serve as both a producer and a collector within a single account, and \"governance-by-design\" that automatically and consistently regulates interactions among actors. The results of the conceptual analysis indicate that the Kilonin architecture is designed to reduce information asymmetry, accelerate transaction processes, and enhance trust among actors in the waste trading ecosystem. However, these effects have not yet been verified using real-world user data. Additionally, this platform contributes to greater community empowerment through the active participation of actors in digital-based circular economy practices. This research is expected to provide a theoretical contribution to the development of DSR-based circular economy platform models, as well as a practical contribution to the development of inclusive and sustainable waste management systems.",
    order: 2,
  },
  {
    id: "10a1c203-f3fa-4fb9-b718-2f20834ed8a0",
    slug: "pgvector-vs-chromadb-docker",
    title:
      "Performance and Accuracy Evaluation of PostgreSQL-pgvector and ChromaDB in Docker Containers",
    authors: [
      "Ahmad Rizal",
      "Friena Sellisya Saputri",
      "Nasya Kemal Giffari",
      "Naufal Rifki Ramadhan",
      "Edhy Sutanta",
      "Eko Riswanto",
    ],
    venue:
      "ICERA 2026, International Conference on Electronics Representation and Algorithm",
    date: "July 2026",
    abstract:
      "This study evaluates the performance and query accuracy of PostgreSQL-pgvector (System A) and ChromaDB (System B) as vector stores for retrieval-augmented generation (RAG), both running in separate Docker containers. Using the IndoQA dataset (300 documents, 625 ground-truth queries, with an average of one relevant document per query) and the paraphrase-multilingual-mpnet-base-v2 embedding model, tests were run at four query load tiers (30, 60, 90, 120) with three repetitions per query. A comparative statistical analysis, including the Shapiro-Wilk test, Mann-Whitney U test, Cohen's d, and linear regression, tested the significance of latency differences between the two systems. System A's global average latency (3.16 ms) was slightly lower than System B's (3.28 ms). Three of the four load tiers showed statistically significant differences (p < 0.05), but the effect sizes (Cohen's d = 0.041-0.310) were very small to small, so the practical difference is minimal. Both systems achieved nearly identical retrieval accuracy (Recall@5: 0.77-0.87; Precision@5: 0.15-0.17, close to the 0.20 theoretical ceiling set by the dataset's ground-truth structure), although System A used cosine distance while System B use Euclidean (L2) distance, a confounding variable noted as a study limitation. System A read disk 33.1 times more per query than System B, an architectural consequence rather than a sign of worse I/O efficiency. The study offers an empirical, tiered-testing basis for choosing a vector store in Indonesian-language RAG systems.",
    order: 3,
  },
  {
    id: "1f499f83-6710-4544-88e7-8e320a0b69e9",
    slug: "sistem-informasi-manajemen-humanika",
    title:
      "Perancangan Sistem Informasi Manajemen Himpunan Mahasiswa Informatika AKPRIND Berbasis Web Menggunakan Next.js dan Google Drive dengan Metode Agile Scrum",
    authors: [
      "Ahmad Rizal",
      "Hizkia Imanuel Sugondo",
      "Dinul Hayat",
      "Prita Haryani",
      "Erfanti Fatkhiyah",
    ],
    venue: "Jurnal Teknologi, Vol. 19, No. 1, pp. 98–107",
    date: "June 2026",
    doi: "10.34151/jurtek.v19i1.5576",
    pdf: "/papers/humanika-information-system.pdf",
    license: "by-nc-sa",
    abstract:
      "The Informatics Student Association (HUMANIKA) of AKPRIND University is a student organization that plays an important role in managing academic and non-academic activities, membership administration, and organizational document archiving. However, data and document management processes were still carried out manually and separately, leading to issues such as delayed information access, data duplication, and risk of document loss. This study aims to design a web-based Management Information System (MIS) to support integrated organizational management. The system is designed using the Next.js framework with a full-stack architecture that integrates the frontend and backend in a single platform, and is integrated with Google Drive as cloud-based document storage using OAuth 2.0 authentication. The development method applied is Agile Scrum, consisting of four sprints over four months, covering 22 data entities and four user roles: DPO, BPH, Pengurus, and Anggota. The system design encompasses modules for membership management, work programs, events, finance, document management, letter management, articles, gallery, and an organizational statistics dashboard. The system design was validated through Sprint Review sessions at the end of each sprint involving representatives of DPO, BPH, and departmental administrators. The evaluation results confirm that all design artifacts, including system architecture, use case diagrams, ERD, approval workflows, and user interface prototypes, are valid and aligned with the operational needs of HUMANIKA AKPRIND.",
    order: 4,
  },
  {
    id: "3407237c-8ee3-4790-a346-be058661c4d5",
    slug: "sistem-manajemen-keuangan-wijaya-kusuma-craft",
    title:
      "Sistem Informasi Manajemen Keuangan Berbasis Website Responsive Menggunakan Agile Development pada UMKM Wijaya Kusuma Craft",
    authors: [
      "Prita Haryani",
      "Ahmad Rizal",
      "Dinul Hayat",
      "Uning Lestari",
    ],
    venue: "Jurnal Teknologi, Vol. 19, No. 1, pp. 82–90",
    date: "June 2026",
    doi: "10.34151/jurtek.v19i1.5585",
    pdf: "/papers/umkm-finance-agile.pdf",
    license: "by-nc-sa",
    abstract:
      "The rapid development of digital technology has encouraged Micro, Small, and Medium Enterprises (MSMEs) to adopt information systems in financial management in order to improve administrative efficiency and accuracy. However, Wijaya Kusuma Craft MSME in Madurejo, Sleman still manages financial transactions manually, resulting in potential recording errors, delays in financial reporting, and difficulties in monitoring financial conditions in real time. This study aims to design and implement a responsive website-based Financial Management Information System using the Agile Development method. Data collection was conducted through observation, interviews, documentation, and literature studies. The system development process was carried out iteratively through the stages of planning, design, development, testing, evaluation, and implementation. The system was developed using PHP programming language and MySQL database, with main features including income and expense transaction management, automated financial reports, user management, and system settings. System testing was performed using the Blackbox Testing method to ensure that all functions operated according to user requirements. The results of the study indicate that the developed system is capable of improving the efficiency and structure of financial management processes while providing easier access through multiple devices. In addition, the implementation of the Agile Development method provided flexibility during the development process, allowing the system to be adjusted gradually according to the operational needs of the MSME.",
    order: 5,
  },
  {
    id: "92e4cf24-0d22-46c4-b709-248f192c49aa",
    slug: "design-thinking-keuangan-wijaya-kusuma-craft",
    title:
      "Penerapan Metode Design Thinking dalam Perancangan Sistem Manajemen Keuangan Berbasis Website Responsive untuk UMKM Wijaya Kusuma Craft",
    authors: [
      "Prita Haryani",
      "Ahmad Rizal",
      "Dinul Hayat",
      "Erfanti Fatkhiyah",
      "Uning Lestari",
    ],
    venue: "Jurnal Teknologi, Vol. 18, No. 2, pp. 141–149",
    date: "December 2025",
    doi: "10.34151/jurtek.v18i2.5344",
    pdf: "/papers/design-thinking-umkm.pdf",
    license: "by-nc-sa",
    abstract:
      "Digital transformation encourages MSMEs to adapt in managing their businesses, especially in the field of financial management. MSME Wijaya Kusuma Craft, as a business actor in the craft sector, still uses manual methods for recording transactions, which can lead to errors and delays in the process of preparing financial reports. This study aims to develop a digital-based financial management website that can facilitate the process of recording, monitoring, and reporting transactions efficiently. The development method applied is Design Thinking, which includes five main stages: Empathize, Define, Ideate, Prototype, and Test. This approach was chosen because it focuses on user needs (user-centered), so that the resulting solution can adapt to the characteristics and level of digital capabilities of MSMEs. Test results showed that the developed website received a positive response from users. The interface design was considered easy to understand, system navigation was clear, and key features such as recording income and expenses, financial reports, and account settings were in accordance with business operational needs. Based on the results obtained, it can be concluded that the application of the Design Thinking method can produce a functional, simple, and user-friendly financial management website, and is able to support the process of digitizing financial management at MSME Wijaya Kusuma Craft.",
    order: 6,
  },
];
