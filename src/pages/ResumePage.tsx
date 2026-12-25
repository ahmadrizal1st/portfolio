import { Link } from "react-router-dom";
import { ArrowLeft } from "../components/icons";
import { PdfActions } from "../components/PdfActions";
import { PdfPages } from "../components/PdfPages";
import { personalInfo } from "../lib/data";

const RESUME_URL = "/resume/Ahmad_Rizal_Resume.pdf";

export function ResumePage() {
  return (
    <div className="min-h-screen pt-12 pb-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 hover:underline"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <h1 className="font-display text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
              Resume
            </h1>
            <PdfActions url={RESUME_URL} />
          </div>

          <PdfPages url={RESUME_URL} title={`Resume of ${personalInfo.name}`} />
        </div>
      </div>
    </div>
  );
}
