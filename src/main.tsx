
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import { startIntro } from "./lib/intro";
  import "./styles/index.css";

  startIntro();

  createRoot(document.getElementById("root")!).render(<App />);
  