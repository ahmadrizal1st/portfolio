import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { sections } from "../lib/sections";
import { HomePage } from "../pages/HomePage";
import { ExperienceDetailPage } from "../pages/ExperienceDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PaperDetailPage } from "../pages/PaperDetailPage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { ResumePage } from "../pages/ResumePage";
import { BottomNav } from "../components/BottomNav";
import { PaperDefs } from "../components/PaperSticker";
import { Starfield } from "../components/Starfield";
import { Footer } from "../components/Footer";
import { LangProvider } from "../lib/i18n";
import { usePageMeta } from "../lib/usePageMeta";

function AppContent() {
  usePageMeta();
  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <PaperDefs />
      <Starfield />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <ScrollRestoration />
    </div>
  );
}

// routes live here, not in <Routes>: ScrollRestoration and viewTransition need the data router
const router = createBrowserRouter([
  {
    element: <AppContent />,
    children: [
      { path: "/", element: <HomePage /> },
      // these used to be separate pages, keep old links working
      ...sections.map(({ id }) => ({
        path: `/${id}`,
        element: <Navigate to={`/#${id}`} replace />,
      })),
      { path: "/experience/:slug", element: <ExperienceDetailPage /> },
      { path: "/project/:slug", element: <ProjectDetailPage /> },
      { path: "/paper/:slug", element: <PaperDetailPage /> },
      { path: "/resume", element: <ResumePage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LangProvider>
        <MotionConfig reducedMotion="user">
          <RouterProvider router={router} />
        </MotionConfig>
      </LangProvider>
    </ThemeProvider>
  );
}
