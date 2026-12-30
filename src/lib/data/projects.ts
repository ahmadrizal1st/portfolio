import { Project } from "../types";

export const projects: Project[] = [
  // Featured projects
  {
    id: "59b3476b-1bf9-4408-8115-7393900d3c0d",
    slug: "arsis",
    featured: true,
    title: "Arsis",
    description:
      "An internship management platform for schools and institutions, covering placement, assessment, and certificates in one place.",
    longDescription: `Arsis helps schools and institutions run their student internship programs (PKL/magang) from start to finish. I develop it at PT Efea Inovasi Solusi.

**The Problem**
An internship program involves students, teachers, companies, scores, and official letters. Arsis keeps them in one system, so a school can see at a glance who has not been placed and which scores are still missing.

**Key Features**
- **Placement**: Assign students to companies with a supervisor and examiner, then follow each placement on a table or kanban board.
- **Assessment**: Flexible templates with components, grade scales, and scores per learning objective.
- **Documents**: A print designer for certificates and score sheets, plus request letters from the school's own Word templates.
- **Excel Import and Export**: Bulk import for students, staff, and partner companies, and score exports per student.
- **Dashboard**: Progress of the current program, placement status, and a map of partner companies.

**Technical Highlights**
Built with Laravel 12 and PostgreSQL. Many institutions share one application, and row-level security in the database keeps each institution's data separate. The interface uses Tabler and is available in Indonesian and English.`,
    technologies: [
      "laravel",
      "php",
      "postgresql",
      "tabler",
      "jquery",
      "docker",
    ],
    category: "Website Application",
    year: "2026",
    order: 0,
    imageUrl: "/images/projects/arsis.png",
  },
  {
    id: "5007b31f-2345-4e52-9a91-159a885b5ba7",
    slug: "bo-perpus",
    featured: true,
    title: "BO Perpus",
    description:
      "A multi-tenant backoffice where digital libraries manage their books, members, local content, and reports.",
    longDescription: `BO Perpus is the backoffice behind a digital library service. I work on it during my internship at PT Enam Kubuku Indonesia, where I lead a team of 5 interns, including myself, as project manager.

**The Problem**
Every library has its own members, collection, look, and staff. BO Perpus lets each library manage all of that in one place without seeing the data of other libraries.

**Key Features**
- **Members**: Registration, bulk import, active and expired status, and last activity.
- **Collection**: Book lists, recommendations for titles the library does not own yet, and donation plans.
- **Local Content**: Upload and organize the library's own documents in folders.
- **App Content**: Banners, news, digital shelves, and notifications for the library's app.
- **Reports**: Reading, visitor, and content order reports with charts and export.
- **Permissions**: Separate rights to view, add, edit, delete, export, and import for every menu.

**Technical Highlights**
Built with Laravel 11 on a multi-tenant database, with Tailwind CSS and Alpine.js for the interface. Main workflows are covered by PHPUnit feature tests and Playwright end-to-end tests.`,
    technologies: [
      "laravel",
      "php",
      "tailwindcss",
      "alpinejs",
      "playwright",
    ],
    category: "Website Application",
    year: "2026",
    order: 1,
    imageUrl: "/images/projects/backoffice.png",
  },
  {
    id: "e9007c7c-9fda-4e7d-8228-f920ccec7dda",
    slug: "niagan-servis",
    featured: true,
    inDevelopment: true,
    title: "Niagan Servis",
    description:
      "A multi-tenant app for phone and computer repair shops: orders, spare parts, payments, and a status link for customers.",
    longDescription: `Niagan is my own software platform for small businesses, with a separate app for each type of business. Niagan Servis, for phone and computer repair shops, is the first one I am building.

**The Problem**
A repair shop has to remember whose device is late, which parts are missing, and who has not paid. Niagan Servis puts those on the first screen, for the owner and the technicians.

**Key Features**
- **Orders**: Device details, condition photos, and clear stages from received to picked up, including warranty claims.
- **Customer Status Link**: Customers follow the repair and approve the cost from a link or QR code, without an account.
- **Spare Parts**: Stock movements, purchase prices, and parts used in each order.
- **Payments and Cash**: Down payments, unpaid bills, receipts, and a daily cash record.
- **Dashboard and Reports**: One view for daily work and one for the business, with gross profit.
- **Staff Access**: Separate roles for owner, admin, and technician, two-factor login for owners, and an activity log.

**Architecture**
- **Monorepo**: The API, web app, contracts, and shared packages live in one repository managed with pnpm and Turborepo.
- **Modular Backend**: A Go API with chi and pgx, split into modules for repair, inventory, cash, and subscriptions. A separate worker handles daily jobs such as subscription reminders.
- **One API Contract**: OpenAPI files describe every endpoint, and Orval turns them into typed TanStack Query hooks for the web app.
- **Shared Screens**: React screens receive data through props and do not know where it comes from, so they can be reused outside the cloud version.

**Data and Security**
Many businesses share one PostgreSQL database. Row-level security keeps their data separate, and the API refuses to start with a database user that can bypass it. Device PINs are encrypted with AES-GCM, and backend tests run against a real PostgreSQL database.

**Status**
The version for phone and computer repair is nearly complete. Support for vehicle workshops, laundries, and home appliance repair comes next.`,
    technologies: [
      "go",
      "chi",
      "postgresql",
      "openapi",
      "react",
      "typescript",
      "vite",
      "tanstack query",
      "tailwindcss",
      "turborepo",
    ],
    category: "Website Application",
    year: "2026",
    order: 2,
    imageUrl: "/images/projects/niagan-servis.webp",
  },
  {
    id: "b83b2849-31df-4479-870f-7ff8556ab939",
    slug: "capiko",
    featured: true,
    inDevelopment: true,
    title: "Capiko",
    description:
      "An Android app for managing money, time, and health in one place, with a capybara mascot and all data stored on the phone.",
    longDescription: `Capiko is an Android app that brings money, time, and health into one place, guided by a capybara named Capy. It is my own product and still in development.

**The Problem**
Spending, deadlines, and sleep affect each other, but people usually track them in separate apps. Capiko puts them side by side on one home screen with a daily balance score.

**Inside the App**
- **Rubi (Money)**: Quick entry such as "kopken 22rb", accounts, budgets, bills, savings goals, and transactions suggested from bank and e-wallet notifications.
- **Huko (Time)**: Tasks, schedules, reminders for official documents, a journal, and a focus timer.
- **Poni (Health)**: Steps and sleep from Health Connect, water, mood, and medicine reminders.
- **Tanya Capy**: Ask about your own data or write a note in everyday language. Capy only suggests, and the user approves.

**Technical Highlights**
Built with Flutter, Riverpod, and Drift, with Kotlin for Android features such as reading notifications. There is no backend: data stays in an encrypted database on the phone, and backups are encrypted files the user keeps.`,
    technologies: [
      "flutter",
      "dart",
      "riverpod",
      "drift",
      "sqlite",
      "kotlin",
      "health connect",
    ],
    category: "Mobile Application",
    year: "2026",
    order: 3,
    imageUrl: "/images/projects/capiko.webp",
  },
  {
    id: "999db92a-4365-4bee-a5a8-2cc112dabe64",
    slug: "bertunas-smart-greenhouse",
    featured: true,
    inDevelopment: true,
    title: "Bertunas Smart Greenhouse",
    description:
      "An ESP32 smart greenhouse with a live web dashboard: sensors, automatic climate and pH control, and settings that change with the crop.",
    longDescription: `Bertunas is a smart greenhouse built by a team of three. An ESP32 reads the air, soil, and water, controls the equipment, and sends its data to a web dashboard. I built the dashboard, the data bridge, and the MQTT and Firestore setup. My teammates built the circuit and the firmware. The hardware currently runs as a simulation in Wokwi, not yet as a physical device.

**The Problem**
Many greenhouse controllers have their limits written into the firmware, so they only suit one crop. Here the operator picks orange, melon, or strawberry on the dashboard, and the limits are sent to the ESP32 without uploading new firmware.

**Hardware**
- **Controller**: ESP32 DevKitC v4 using 18 pins, with every analog sensor on ADC1 because ADC2 conflicts with Wi-Fi.
- **Air and Light**: DHT22 for temperature and humidity, and an LDR for light.
- **Soil and Water**: DS18B20 for root temperature and HC-SR04 for the tank level. Potentiometers stand in for the pH, soil moisture, and EC probes.
- **Actuators**: A servo for the roof vent and five relays for the fan, grow light, irrigation pump, and pH up and down pumps.
- **Local Display**: A 20x4 I2C LCD, a push button, and a buzzer for alarms.

![ESP32 circuit in Wokwi with the sensors, LCD, servo, buzzer, and five relays](/images/projects/bertunas-wokwi.webp)

**Firmware**
Written in C++ with Arduino. The vent opens in proportion to the temperature, while the fan, light, and pump use hysteresis so the relays do not flicker. pH is corrected in short doses with a mixing pause, then locked with an alarm if it stays out of range. Pumps stop when the tank is low.

**Architecture**
The ESP32 and the dashboard talk through an MQTT broker with three topics: telemetry, config, and command. A Node.js bridge saves telemetry every 15 seconds, plus alarms, to Firestore. The dashboard shows live data from MQTT and loads recent history from Firestore.

![Architecture: ESP32, HiveMQ broker, React dashboard, Node.js bridge, and Firestore](/images/projects/bertunas-architecture.webp)

**Web Dashboard**
- **3D Greenhouse**: A Three.js scene where sensors and equipment follow the live data.
- **Charts**: Temperature, humidity, light, pH, and soil moisture against the limits of the active crop.
- **Remote Control**: Automatic and manual modes, equipment switches, vent angle, and pH lock reset.
- **Warnings**: Low tank, pH alarm, root stress, and data that stops arriving.

![Full dashboard with the 3D greenhouse, controls, and sensor charts](/images/projects/bertunas-dashboard.webp)

**Status**
Telemetry from the simulated ESP32 has reached both the dashboard and Firestore in testing. The MQTT part of the firmware is still being finished. It uses public test brokers, so a physical version will need a private broker with login first.`,
    technologies: [
      "esp32",
      "c++",
      "arduino",
      "wokwi",
      "mqtt",
      "react",
      "three.js",
      "recharts",
      "node.js",
      "firestore",
    ],
    category: "IoT",
    year: "2026",
    order: 4,
    imageUrl: "/images/projects/bertunas-smart-greenhouse.webp",
  },
  {
    id: "46e9abbb-1408-4839-b7c8-fc17cd0deb47",
    slug: "mora",
    featured: true,
    title: "Mora",
    description:
      "A full-stack personal finance application powered by an AI pipeline for transaction inputs (Text, OCR, PDF, STT), multi-LLM failover, and gamification.",
    longDescription: `Mora is a comprehensive full-stack personal finance management platform engineered with a monorepo architecture, designed to make financial tracking intelligent, accessible, and engaging.

**Core AI Pipeline**
The centerpiece of Mora is its multi-modal AI pipeline that processes transaction inputs through four channels: natural language text, image-based OCR for receipts and invoices, PDF parsing for bank statements, and Speech-to-Text (STT) for voice inputs. All inputs are processed asynchronously to ensure a non-blocking, responsive user experience.

**Multi-LLM Failover System**
Mora implements a resilient multi-LLM orchestration layer with automatic failover across six AI providers Gemini, Groq, OpenAI, Anthropic, Ollama, and Mistral. A unique "bring your own key" (BYOK) feature allows each user to configure their own API keys per provider, giving full control over cost and privacy.

**Financial Intelligence**
The system auto-categorizes transactions, tracks spending patterns, and visualizes budgets through custom SVG-based 50/30/20 budget ring charts built entirely from scratch without charting libraries for maximum performance and customizability.

**Gamification Engine**
To encourage positive financial habits, Mora integrates a gamification system featuring XP points, daily/weekly streaks, and achievement badges. Users are rewarded for consistent logging, hitting savings goals, and maintaining budget discipline.

**Technical Architecture**
Built on a React + Vite frontend with TypeScript, a Laravel PHP backend serving the core API, and a FastAPI Python microservice handling the AI processing layer. PostgreSQL serves as the primary data store, with the entire stack containerized via Docker for reproducible deployments.`,
    technologies: [
      "react",
      "typescript",
      "vite",
      "tabler",
      "tanstack query",
      "laravel",
      "php",
      "postgresql",
      "fastapi",
      "docker",
    ],
    category: "Website Application",
    year: "2026",
    order: 5,
    imageUrl: "/images/projects/mora.png",
    githubUrl: "https://github.com/ahmadrizal1st/mora",
  },
  {
    id: "9f5cb67a-4896-4b7d-aef6-4fc93664efad",
    slug: "keeper-app",
    featured: true,
    title: "Keeper App",
    description:
      "Developed a mobile file storage app with Firebase and Room  enabling offline-first access and cloud synchronization for seamless file management.",
    longDescription: `Keeper App is an Android mobile application built around an offline-first architecture, ensuring users can access and manage their files regardless of network connectivity with seamless cloud synchronization whenever a connection is available.

**Offline-First Architecture**
The application uses Room Database (an abstraction over SQLite) as its local data store. All file metadata names, paths, folder structure, and sync status is persisted locally, enabling instant access without any network dependency. A background sync service reconciles local and cloud states when connectivity is restored.

**Cloud Storage & Authentication**
Firebase powers the cloud layer: Firebase Authentication handles secure user sign-in (email/password and Google Sign-In), while Firebase Cloud Storage manages the actual file uploads and downloads. Real-time sync listeners ensure the UI reflects the latest cloud state automatically.

**File Management Features**
Users can upload any file type (documents, images, videos, audio), organize files into custom folder hierarchies, rename and delete entries, and search across their entire file library. A file preview system renders common formats (images, PDFs, text) inline without requiring a separate app.

**Technical Implementation**
Built natively in Kotlin following the MVVM architecture pattern with Android Jetpack components (LiveData, ViewModel, Navigation Component). Coroutines handle all asynchronous operations from database queries to network requests ensuring a smooth, non-blocking UI. The sync engine uses a last-write-wins conflict resolution strategy with optimistic UI updates for perceived responsiveness.`,
    technologies: ["kotlin", "firebase", "room", "sqlite"],
    category: "Mobile Application",
    year: "2025",
    order: 6,
    imageUrl: "/images/projects/keeper-app.png",
    githubUrl: "https://github.com/ahmadrizal1st/keeper-app",
  },
  {
    id: "a006c649-33c9-4180-86d3-52deb8a0abac",
    slug: "kilonin",
    featured: true,
    title: "Kilonin",
    description:
      "A mobile app design for selling household waste to nearby collectors. Finalist in the UX Design competition at ITCC 2026, Universitas Udayana.",
    longDescription: `Kilonin is a mobile app design that connects people who have recyclable waste with the collectors and waste banks that buy it. I led a team of 3 designing it in Figma with Design Thinking, from wireframes to a high-fidelity prototype. The design was a finalist in the UX Design competition at the Information Technology Creative Competition (ITCC) 2026, held by Universitas Udayana.

**The Problem**
People who want to sell their waste often do not know the fair price or who will pick it up, and collectors spend time finding them. Kilonin puts prices, schedules, and payments in one app.

**Key Screens**
- **Search and Prices**: Browse collectors with their ratings, discounts, and price per kilogram for each type of waste.
- **Pickup**: A map for the collector and a step-by-step status for the seller, from the schedule to the payment.
- **Weighing**: The collector enters the weight of each item and the total is calculated before both sides finish the transaction.
- **Wallet and Rewards**: A balance for bills and e-wallet transfers, plus daily rewards, vouchers, and weekly challenges.
- **Collector Side**: Separate screens for activity, income, catalog, and achievements.

**Design Style**
Pixel-art icons and illustrations, a bright green base, and thick outlines give the app a playful, game-like look. The interface is in Indonesian.`,
    technologies: ["figma", "ux design", "ui design"],
    category: "UX Design",
    year: "2026",
    order: 7,
    imageUrl: "/images/projects/kilonin-uxdesign.webp",
    figmaUrl:
      "https://www.figma.com/design/2SNrRTksyoX0c5YHzMxvGf/KILONIN?node-id=2-23",
  },
  {
    id: "f52505c2-ad66-4f92-a4da-f34c8d2a6ef8",
    slug: "niagan-pos",
    featured: true,
    inDevelopment: true,
    title: "Niagan POS",
    description:
      "Dashboard design for a shop's point of sale: today's sales, cash in the drawer, and what to restock.",
    longDescription: `Niagan POS is the point of sale app in Niagan, my software platform for small businesses. This is the dashboard design for desktop, tablet, and mobile. The app itself has not been built yet. It is planned to use the same foundation as Niagan Servis: a Go API, PostgreSQL, and shared React components.

**The Problem**
A shop owner needs to know three things during the day: how sales are going, whether the cash matches, and what is about to run out.

**On the Main Screen**
- **Today's Sales**: Transactions per hour compared with a usual day of the same name.
- **Cash Drawer**: The amount that should be there when the register closes.
- **Restock List**: What to buy for the next 7 days, based on remaining stock and daily sales, with the cost.
- **Gross Profit**: Sales minus discounts, returns, and purchase prices.

**Design Approach**
All Niagan apps share the same components and layout. Each has its own color, icons, and information that fits the business.`,
    technologies: [
      "go",
      "chi",
      "postgresql",
      "openapi",
      "react",
      "typescript",
      "vite",
      "tanstack query",
      "tailwindcss",
      "turborepo",
    ],
    category: "UX Design",
    year: "2026",
    order: 8,
    imageUrl: "/images/projects/niagan-pos.webp",
  },
  {
    id: "8a812d9d-5c93-4e5e-ae5d-3821cbb28199",
    slug: "niagan-sewa",
    featured: true,
    inDevelopment: true,
    title: "Niagan Sewa",
    description:
      "Dashboard designs for boarding houses and guest houses: rooms, tenants, bookings, and bills.",
    longDescription: `Niagan Sewa is the rental app in Niagan, my software platform for small businesses. These are the dashboard designs for desktop, tablet, and mobile. The app itself has not been built yet. It is planned to use the same foundation as Niagan Servis: a Go API, PostgreSQL, and shared React components.

**One App, Two Kinds of Business**
A boarding house collects rent every month, while a guest house sells nights. They share one app, but each opens to the view it needs.

**Boarding House**
- **Room Map**: Every room by floor, colored by paid, due, late, leaving soon, or empty.
- **Bills to Collect**: Late tenants with their payment habits and amount owed.
- **Empty Rooms**: Rent lost since each room became empty.

**Guest House**
- **Unit Calendar**: Bookings per unit, nightly prices, and how many units are still free.
- **Today's Guests**: Who checks in, who checks out, and who still has to pay.

![Niagan Sewa dashboard for a guest house on a laptop and a phone](/images/projects/niagan-sewa-penginapan.webp)`,
    technologies: [
      "go",
      "chi",
      "postgresql",
      "openapi",
      "react",
      "typescript",
      "vite",
      "tanstack query",
      "tailwindcss",
      "turborepo",
    ],
    category: "UX Design",
    year: "2026",
    order: 9,
    imageUrl: "/images/projects/niagan-sewa-kos.webp",
  },
  {
    id: "704ddc68-9da8-4c88-a16c-6988ad9d1d7d",
    slug: "niagan-kelas",
    featured: true,
    inDevelopment: true,
    title: "Niagan Kelas",
    description:
      "Dashboard design for tutoring centers and courses: class schedule, attendance, and student packages.",
    longDescription: `Niagan Kelas is the class app in Niagan, my software platform for small businesses. This is the dashboard design for desktop, tablet, and mobile. The app itself has not been built yet. It is planned to use the same foundation as Niagan Servis: a Go API, PostgreSQL, and shared React components.

**The Problem**
Tutoring centers often sell packages of a set number of sessions. It is easy to miss a class with no attendance filled in, or a student whose package has already run out.

**On the Main Screen**
- **Today's Classes**: A timeline per teacher with filled seats and a line for the current time.
- **Attendance**: A reminder when a class has started and students are not marked yet.
- **Time to Renew**: Sessions used per student, so staff can remind them before the package ends.
- **Rarely Attending**: Students who have started to miss classes.

**Design Approach**
On mobile, the class in progress comes first with one button to fill in attendance. The rest of the day follows below it.`,
    technologies: [
      "go",
      "chi",
      "postgresql",
      "openapi",
      "react",
      "typescript",
      "vite",
      "tanstack query",
      "tailwindcss",
      "turborepo",
    ],
    category: "UX Design",
    year: "2026",
    order: 10,
    imageUrl: "/images/projects/niagan-kelas.webp",
  },
  {
    id: "5da5484c-f908-432e-9184-565ea9215dec",
    slug: "humanika",
    featured: false,
    title: "HUMANIKA Organization Management",
    description:
      "Built a full-stack organization platform handling member registrations with Next.js & MongoDB  solving manual administrative workflows.",
    longDescription: `HUMANIKA is the official digital platform for the Informatics Student Association at Universitas AKPRIND Indonesia, built to replace a fragmented, manual administrative workflow with a unified, modern web application. It is actively used by 50+ members.

**Problem Solved**
Before this platform, member registrations were handled via paper forms and scattered spreadsheets, leading to data inconsistencies, lost records, and slow onboarding. The website centralizes all organizational activities into a single, accessible source of truth.

**Key Features**
- **Organization Profile & Divisions**: Dynamic pages showcasing the organizational structure, mission, vision, and individual division descriptions all managed through a content layer backed by MongoDB.
- **Member Registration System**: A multi-step registration form with validation, duplicate detection, and automatic data storage. Submitted member data is organized and accessible through an admin dashboard.
- **Activity Gallery**: A responsive image gallery powered by Google Drive API, allowing administrators to upload activity photos directly from Drive without manual file management.
- **Activity Feed**: A dynamic section for publishing organizational events, news, and announcements with rich text support.

**Technical Highlights**
The application is built with Next.js (App Router) for server-side rendering and optimal SEO, TypeScript for type safety, Prisma ORM for schema-driven data modeling against MongoDB, and Tailwind CSS for a consistent design system. Google Drive API integration eliminates the need for dedicated storage infrastructure while keeping media management familiar for non-technical administrators.`,
    technologies: [
      "nextjs",
      "tailwindcss",
      "typescript",
      "prisma",
      "mongodb",
      "google drive api",
    ],
    category: "Website Application",
    year: "2025",
    order: 11,
    imageUrl: "/images/projects/humanika.png",
    githubUrl: "https://github.com/ahmadrizal1st/website-humanika",
  },
  {
    id: "a7bbeaa2-1c20-4649-a9a9-c58cfcd79f08",
    slug: "cadira-rental",
    featured: false,
    title: "Cadira Rental",
    description:
      "Created a Car Rental Management System in Java with MVC architecture  streamlining vehicle tracking and transaction processing.",
    longDescription: `Cadira Rental is a desktop-based Car Rental Management System developed in Java, designed to digitize and streamline the end-to-end operations of a vehicle rental business from fleet tracking to customer transactions.

**MVC Architecture**
The application strictly follows the Model-View-Controller (MVC) architectural pattern. Models represent domain entities (Vehicle, Customer, Transaction, Employee), Views are built with Java Swing for the GUI layer, and Controllers mediate business logic making the codebase maintainable and testable.

**Core Modules**
- **Fleet Management**: Add, update, and retire vehicles with details such as brand, model, year, plate number, daily rate, and availability status. Vehicles are automatically marked as unavailable during active rental periods.
- **Customer Management**: Maintain a customer database with personal details, rental history, and status tracking.
- **Transaction Processing**: Create rental agreements specifying vehicle, customer, pickup/return dates, and pricing. The system auto-calculates total costs including late return penalties.
- **Dashboard & Reports**: A summary dashboard displays key metrics active rentals, vehicles available, overdue returns, and revenue for the current period.

**Database Layer**
MySQL serves as the relational backend, with JDBC for database connectivity. Prepared statements are used throughout to prevent SQL injection. The schema enforces referential integrity through foreign key constraints, ensuring data consistency across the Vehicle, Customer, and Transaction tables.

**UI Design**
Built with Java Swing and JavaFX components, the interface uses a tabbed navigation layout with modal dialogs for data entry forms, table views for list management, and real-time status indicators for vehicle availability.`,
    technologies: ["mysql", "mvc", "javafx", "swing"],
    category: "Desktop Application",
    year: "2025",
    order: 12,
    imageUrl: "/images/projects/cardira-rental.png",
    githubUrl: "https://github.com/ahmadrizal1st/cadira-rental",
  },

  // Other projects
  {
    id: "883f52ac-65dd-4011-84ff-19e246e50cf2",
    slug: "cengkrem",
    featured: false,
    title: "Cengkrem",
    description:
      "Official website for Cengkrem - an information system featuring articles, product showcase, gallery, and contact functionality",
    longDescription: `Cengkrem is the official digital presence for a local creative business, built as a full-featured WordPress-based information system that gives the brand a professional, scalable online platform without requiring a custom development backend.

**Content Management**
The site is powered by WordPress CMS, giving non-technical administrators full control over publishing articles, updating product listings, and managing the image gallery all through a familiar dashboard. Custom post types were registered for Products and Gallery entries, separating concerns cleanly from standard blog posts.

**Core Pages & Features**
- **Home Page**: A dynamic landing page with hero section, featured products highlight, and latest articles assembled using custom Gutenberg blocks and a lightweight custom theme.
- **Articles / Blog**: A categorized content section for publishing brand stories, guides, and updates, complete with search and tag filtering.
- **Product Showcase**: A structured product catalog displaying offerings with images, descriptions, and inquiry call-to-action buttons.
- **Image Gallery**: A masonry-layout gallery with lightbox support for showcasing the business's work and events.
- **Contact Page**: An integrated contact form (built with Contact Form 7) that routes inquiries directly to the business email.

**Technical Approach**
Developed with a custom WordPress child theme for design flexibility while maintaining upgrade safety. PHP template files were customized for each page type. The site is optimized for performance with image lazy loading, minified assets, and caching. It is live and accessible at cengkrem.id.`,
    technologies: ["wordpress", "cms", "php"],
    category: "Website Application",
    year: "2024",
    order: 13,
    imageUrl: "/images/projects/cengkrem.jpeg",
    githubUrl: "https://cengkrem.id",
  },
  {
    id: "fbf28e24-dafd-4f84-94aa-ddac3c4d51ec",
    slug: "wijaya-kusuma-craft",
    featured: false,
    title: "Wijaya Kusuma Craft",
    description:
      "Website finance dashboard for Wijaya Kusuma Craft - managing transactions, reports, and financial tracking",
    longDescription: `Wijaya Kusuma Craft Finance Dashboard is a web-based financial management system built for a local craft business to replace manual bookkeeping with a structured, digital solution that provides real-time visibility into the business's financial health.

**Problem Context**
The business previously tracked income, expenses, and inventory transactions through physical ledgers and spreadsheets, making it difficult to generate accurate reports, identify spending trends, or audit past transactions quickly.

**Core Modules**
- **Transaction Ledger**: Record income and expense transactions with categories, dates, amounts, notes, and attached receipts. Supports bulk entry and inline editing for efficiency.
- **Financial Reports**: Generate period-based profit & loss summaries, expense breakdowns by category, and income trend charts all exportable for accountant review.
- **Dashboard Overview**: A real-time summary view displaying current month revenue, expenses, net profit, and visual trend indicators giving the business owner an instant financial pulse.
- **User Authentication**: Role-based access control separating admin (full CRUD) and viewer (read-only) roles.

**Technical Stack**
Built with PHP following the MVC architectural pattern for clean separation of concerns, MySQL for relational data storage with properly normalized schemas (transactions, categories, users), and vanilla JavaScript for dynamic UI interactions such as chart rendering and inline form validation. The application runs without a framework, demonstrating proficiency in core web technologies and server-side PHP development.`,
    technologies: ["mysql", "mvc", "php", "javascript"],
    category: "Website Application",
    year: "2025",
    order: 14,
    imageUrl: "/images/projects/wijaya-kusuma-craft.jpeg",
    githubUrl: "https://github.com/ahmadrizal1st/wkc-finance-dashboard",
  },
  {
    id: "5347542c-9d93-4f95-9345-1576939ea12f",
    slug: "trimurl",
    featured: false,
    title: "TrimUrl",
    description:
      "Engineered a full-stack URL shortener with a Go backend and React frontend  utilizing Redis caching to deliver fast, trackable redirects.",
    longDescription: `TrimUrl is a production-grade, full-stack URL shortener application that goes beyond basic link compression offering custom short codes, expiration scheduling, tagging, and redirect analytics in a clean, fast interface.

**Backend Architecture (Go)**
The API server is written in Go, chosen for its exceptional concurrency model and low latency. Each redirect request is resolved in microseconds: the short code is looked up first in Redis (in-memory cache), and only falls back to PostgreSQL on a cache miss. This two-layer lookup strategy ensures sub-millisecond redirect performance under high load.

**Key Features**
- **Custom Short Codes**: Users can define their own memorable short codes (e.g., trim.url/my-link) or let the system generate a random alphanumeric code.
- **Link Expiration**: Set optional expiry timestamps; expired links return a clean 410 Gone response with a user-friendly error page.
- **Tagging System**: Organize links with custom tags for grouping and filtering in the management dashboard.
- **Click Tracking**: Every redirect is logged with timestamp, referrer, and user-agent data, aggregated into per-link analytics accessible via the dashboard.

**Frontend (React + TypeScript + Vite)**
The React frontend provides a minimal, fast dashboard for creating, managing, and analyzing links. Built with TypeScript for full type safety and Vite for instant HMR during development. The UI updates optimistically on link creation for a snappy user experience.

**Infrastructure**
PostgreSQL persists all link metadata and analytics events. Redis caches active short code to URL mappings with a configurable TTL. The system is containerized with Docker Compose, allowing the full stack (API, frontend, PostgreSQL, Redis) to spin up with a single command.`,
    technologies: ["react", "typescript", "vite", "go", "redis", "postgres"],
    category: "Website Application",
    year: "2025",
    order: 15,
    imageUrl: "/images/projects/trimurl.png",
    githubUrl: "https://github.com/ahmadrizal1st/trimurl",
  },
  {
    id: "39c74677-1b91-4d39-881f-90f9b1b0640d",
    slug: "aquafin",
    featured: false,
    title: "Aquafin",
    description:
      "Developed an aquaculture management system with Laravel and Docker  streamlining fish farming operations and financial tracking through a centralized admin panel.",
    longDescription: `Aquafin is a web-based information system purpose-built for managing aquaculture (fish farming) operations, combining cultivation tracking with integrated financial management into a single, unified platform.

**Domain Context**
Fish farming operations require careful tracking of multiple variables simultaneously pond cycles, feeding schedules, harvest volumes, stock purchases, and sales revenue. Aquafin centralizes this data, replacing disconnected spreadsheets and manual records with a structured, queryable system.

**Admin Panel (Filament)**
The application leverages Filament a powerful Laravel admin toolkit to rapidly deliver a feature-rich, polished admin interface. Filament's resource-based architecture maps cleanly to domain entities:
- **Cultivation Records**: Log and monitor fish pond cycles including species, stock quantity, seeding date, feeding schedule, water quality notes, and projected harvest date.
- **Harvest Management**: Record harvest volumes and weights per pond cycle, automatically computing yield vs. stock ratios for performance analysis.
- **Financial Transactions**: Track all income (sales) and expense (feed, labor, equipment) entries linked to specific cultivation cycles, enabling true cost-per-cycle profitability analysis.
- **Dashboard Widgets**: Real-time Filament widgets display active ponds, upcoming harvests, monthly revenue/expense charts, and inventory alerts.

**Technical Stack**
Built on Laravel (PHP) following repository and service patterns for clean business logic separation. MySQL stores all relational data with proper foreign key constraints across cultivation, harvest, and financial tables. The entire application is fully Dockerized a single docker-compose up launches the app, MySQL, and a Redis cache layer for session management. This ensures environment parity between development and production.`,
    technologies: ["laravel", "mysql", "filament", "docker"],
    category: "Website Application",
    year: "2025",
    order: 16,
    imageUrl: "/images/projects/aquafin.png",
    githubUrl: "https://github.com/ahmadrizal1st/aquafin",
  },
  {
    id: "6c96659d-2ea0-4a33-a96f-a014fd9b34d9",
    slug: "tun8n",
    featured: false,
    title: "Tun8n",
    description:
      "Dockerized n8n with Ngrok integration for instant webhook exposure and custom domain support.",
    longDescription: `Tun8n is a developer-focused Docker Compose setup that solves a common pain point in automation development: exposing a locally-running n8n instance to the public internet for webhook testing without deploying to a server.

**The Problem**
n8n is a powerful self-hosted workflow automation tool, but testing webhook-triggered workflows locally requires a publicly accessible URL. Setting up a VPS, configuring DNS, and managing SSL certificates just to test a webhook is a significant overhead for development iterations.

**The Solution**
Tun8n bundles n8n with an Ngrok sidecar container in a pre-configured Docker Compose stack. On startup, Ngrok automatically establishes a secure tunnel and exposes the n8n instance on a public HTTPS URL ready for webhook testing within seconds.

**Key Capabilities**
- **Instant Public URL**: Every docker-compose up generates a live public HTTPS endpoint for your n8n instance, no server required.
- **Custom Domain Support**: For paid Ngrok accounts, the setup supports static custom domains via environment variable configuration eliminating the need to update webhook URLs on every restart.
- **Environment Variable Driven**: All configuration (Ngrok auth token, custom domain, n8n credentials) is managed through a single .env file for clean, reproducible setups.
- **Persistent Workflows**: n8n data is volume-mounted, so workflows, credentials, and execution history persist across container restarts.

**Use Case**
Ideal for developers building and testing n8n automation workflows that integrate with third-party services (Stripe, GitHub, Slack webhooks) where a live public endpoint is required for end-to-end testing in local development.`,
    technologies: ["n8n", "docker", "ngrok"],
    category: "Website Application",
    year: "2025",
    order: 17,
    imageUrl: "/images/projects/tun8n.png",
    githubUrl: "https://github.com/ahmadrizal1st/tun8n",
  },
  {
    id: "0e646b37-a7ab-4458-ba87-7049b4847cff",
    slug: "url-shortener",
    featured: false,
    title: "URL Shortener",
    description:
      "Simple URL shortener API built with Golang, PostgreSQL, and Redis for generating short links.",
    longDescription: `A focused, high-performance URL Shortener REST API built with Golang designed as a clean, well-structured backend service demonstrating proficiency in Go API development, relational database design, and caching strategies.

**API Design**
The service exposes a minimal REST API with clear resource semantics:
- POST /shorten accepts a long URL, validates it, generates a unique short code, persists it, and returns the shortened URL.
- GET /{code} resolves the short code to the original URL and issues an HTTP 301 redirect.
- GET /stats/{code} returns metadata for a given short code including creation timestamp, original URL, and redirect count.

**Performance Architecture**
Redis sits in front of PostgreSQL as a read-through cache. On every redirect request, the short code is looked up in Redis first (O(1) time complexity). On a cache hit, the redirect is served instantly. On a cache miss, the system queries PostgreSQL, caches the result in Redis with a configurable TTL, and serves the response ensuring the database is only hit for cold lookups.

**Data Layer**
PostgreSQL stores the core urls table with columns for the short code (indexed), original URL, creation timestamp, and redirect count (maintained via atomic increments). The schema is minimal and optimized for the primary read-heavy workload pattern of a URL shortener.

**Code Quality**
Structured following idiomatic Go conventions clean package organization, interface-driven dependencies for testability, and proper error handling with meaningful HTTP status codes. The project includes a docker-compose.yml for spinning up PostgreSQL and Redis dependencies locally with zero manual configuration.`,
    technologies: ["golang", "postgres", "redis"],
    category: "API",
    year: "2025",
    order: 18,
    imageUrl: "/images/projects/url-shortener.png",
    githubUrl: "https://github.com/ahmadrizal1st/url-shortener",
  },
  {
    id: "0e81adb3-c021-48ef-8d64-137acb8d0dba",
    slug: "nitisaka-studio",
    featured: false,
    title: "Nitisaka Studio",
    description:
      "A showcase, portfolio, and template marketplace platform for Nitisaka Studio built with Astro Island Architecture, Supabase, and Cloudflare R2.",
    longDescription: `Nitisaka Studio Platform is a centralized web platform for Nitisaka Studio, combining a showcase of client works, a studio portfolio, and a template marketplace into a single, production-grade application.

**Domain & Architecture**
The platform is split across purposeful subdomains: nitisakastudio.com hosts the landing page (React + Vite), while app.nitisakastudio.com serves the main application built with Astro. Static assets and uploaded files are delivered globally via cdn.nitisakastudio.com, backed by Cloudflare R2 object storage and Cloudflare's CDN network.

**Astro Island Architecture**
The application leverages Astro's hybrid rendering model static pages (SSG) for SEO-critical content like the portfolio and store listings, and server-side rendering (SSR) for dynamic sections like the reference gallery and admin panel. Interactive UI components (upload forms, data tables, download buttons) are implemented as React Islands, hydrated only where needed for minimal JavaScript overhead.

**Core Sections**
- **Reference Gallery**: A paginated, filterable showcase of client work images served via CDN with client-side browser compression before upload to Cloudflare R2.
- **Portfolio**: A content-driven studio portfolio with individual project detail pages generated at build time from Supabase data via Drizzle ORM.
- **Template Store**: A marketplace for WordPress, Astro, and Next.js templates. Registered users can download free templates; premium templates are gated behind Midtrans / Lemon Squeezy payment (Fase 2).
- **Admin Panel**: A protected dashboard at /admin for managing all content references, portfolio entries, and store templates with presigned R2 upload URLs generated server-side.

**Auth & Security**
Authentication is handled by Supabase Auth (email/password) with sessions stored in HTTP-only cookies. Astro middleware intercepts all /admin/* routes and validates the session token before rendering, ensuring zero client-side auth bypasses. Supabase Row Level Security (RLS) enforces data access policies at the database level.

**Tech Stack**
Astro v5 + React v19 + TypeScript on the frontend, Supabase (PostgreSQL + Auth) as the backend, Drizzle ORM for type-safe queries, Cloudflare R2 + CDN for storage, and Vercel for hosting with automatic CI/CD from GitHub.`,
    technologies: [
      "astro",
      "react",
      "typescript",
      "supabase",
      "postgresql",
      "drizzle",
      "cloudflare r2",
      "tailwindcss",
    ],
    category: "Website Application",
    year: "2026",
    order: 19,
    imageUrl: "/images/projects/nitisaka.png",
    demoUrl: "https://nitisakastudio.com",
  },
];

