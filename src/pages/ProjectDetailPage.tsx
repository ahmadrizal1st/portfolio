import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  Send,
  Code,
} from "../components/icons";
import { personalInfo } from "../lib/data";
import { sendContactEmail, type ContactFormData } from "../lib/emailService";
import { Button } from "../components/Button";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

export function ProjectDetailPage() {
  const { t } = useLang();
  const { projects } = useData();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const project = projects.find((p) => p.slug === slug);

  const onSubmit = async (data: ContactFormData) => {
    const sent = await sendContactEmail({
      ...data,
      subject: `${project?.title || "Project"} | ${data.subject}`,
    });
    setSubmitStatus(sent ? "success" : "error");
    if (sent) reset();
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  if (!project) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-normal mb-4">{t("Project Not Found", "Proyek tidak ditemukan")}</h1>
          <Button onClick={() => navigate("/#project")}>{t("Back to Projects", "Kembali ke Proyek")}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/#project", { viewTransition: true })}
          className="flex items-center gap-2 mb-8 hover:underline"
        >
          <ArrowLeft size={20} />
          {t("Back to Projects", "Kembali ke Proyek")}
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs rounded bg-muted text-foreground font-mono">
              {project.category}
            </span>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar size={16} />
              <span>{project.year}</span>
            </div>
          </div>

          <h1 className="text-3xl font-normal mb-6">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {project.description}
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-start gap-5 lg:grid-cols-3">
          {/* Main Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            {/* Project Image */}
            <div className="mb-8">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-auto border border-border rounded-md"
                  style={{ viewTransitionName: "project-image" }}
                />
              ) : (
                <div className="w-full aspect-[16/9] border border-border bg-card flex items-center justify-center rounded-md">
                  <Code
                    size={64}
                    className="text-muted-foreground"
                  />
                </div>
              )}
              {project.imageUrl && (
                <p className="mt-3 text-sm text-muted-foreground">
                  {t("Disclaimer: data shown in the project screenshots is dummy data.", "Disclaimer: data yang tampil di tangkapan layar proyek adalah data dummy.")}
                </p>
              )}
            </div>

            <div className="border border-border p-5 bg-card rounded-lg">
              <h2 className="text-2xl font-normal mb-6">{t("About This Project", "Tentang Proyek Ini")}</h2>
              <div className="text-sm text-muted-foreground leading-relaxed">
                <ReactMarkdown 
                  components={{
                    p: ({node, ...props}) => <p className="mb-4" {...props} />,
                    strong: ({node, ...props}) => <strong className="font-medium text-foreground" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                    li: ({node, ...props}) => <li {...props} />
                  }}
                >
                  {project.longDescription}
                </ReactMarkdown>
              </div>

              {/* Technologies Used */}
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-lg font-normal mb-4">{t("Technologies Used", "Teknologi yang Dipakai")}</h3>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary text-primary-foreground px-4 py-2 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Links */}
            <div className="border border-border p-5 bg-card rounded-lg">
              <h3 className="text-base font-normal mb-4">{t("Project Links", "Tautan Proyek")}</h3>
              <div className="space-y-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 border border-border hover:bg-accent hover:text-accent-foreground transition-colors rounded-md"
                  >
                    <ExternalLink size={20} />
                    <span>{t("Live Demo", "Demo Langsung")}</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 border border-border hover:bg-accent hover:text-accent-foreground transition-colors rounded-md"
                  >
                    <Github size={20} />
                    <span>{t("View Code", "Lihat Kode")}</span>
                  </a>
                )}
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 border border-border hover:bg-accent hover:text-accent-foreground transition-colors rounded-md"
                  >
                    <ExternalLink size={20} />
                    <span>{t("View in Figma", "Lihat di Figma")}</span>
                  </a>
                )}
                {!project.demoUrl && !project.githubUrl && !project.figmaUrl && (
                  <p className="text-muted-foreground text-sm">
                    {t("Links not available for this project", "Tautan belum tersedia untuk proyek ini")}
                  </p>
                )}
              </div>
            </div>

            {/* Project Info */}
            <div className="border border-border p-5 bg-card rounded-lg">
              <h3 className="text-base font-normal mb-4">{t("Project Info", "Info Proyek")}</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground">
                    {t("Category", "Kategori")}
                  </div>
                  <div className="font-medium">{project.category}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    {t("Year", "Tahun")}
                  </div>
                  <div className="font-medium">{project.year}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    Status
                  </div>
                  <div className="font-medium">
                    {project.inDevelopment
                      ? t("In development", "Dalam pengembangan")
                      : project.featured
                        ? t("Featured", "Unggulan")
                        : t("Completed", "Selesai")}
                  </div>
                </div>
              </div>
            </div>

            {/* Feedback Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="border border-border p-5 bg-card rounded-lg">
                <h2 className="text-lg font-normal mb-6">{t("Send Feedback", "Kirim Masukan")}</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block font-medium mb-2">
                      {t("Name", "Nama")} *
                    </label>
                    <input
                      {...register("name", {
                        required: t("Name is required", "Nama wajib diisi"),
                        minLength: {
                          value: 2,
                          message: t("Name must be at least 2 characters", "Nama minimal 2 karakter"),
                        },
                      })}
                      type="text"
                      id="name"
                      maxLength={100}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                      placeholder={t("Your name", "Nama Anda")}
                    />
                    {errors.name?.message && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {String(errors.name.message)}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block font-medium mb-2">
                      {t("Email", "Email")} *
                    </label>
                    <input
                      {...register("email", {
                        required: t("Email is required", "Email wajib diisi"),
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: t("Please enter a valid email", "Masukkan email yang valid"),
                        },
                      })}
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                      placeholder={t("your.email@example.com", "email.anda@contoh.com")}
                    />
                    {errors.email?.message && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {String(errors.email.message)}
                      </p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block font-medium mb-2">
                      {t("Subject", "Subjek")} *
                    </label>
                    <input
                      {...register("subject", {
                        required: t("Subject is required", "Subjek wajib diisi"),
                        minLength: {
                          value: 5,
                          message: t("Subject must be at least 5 characters", "Subjek minimal 5 karakter"),
                        },
                      })}
                      type="text"
                      id="subject"
                      maxLength={120}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                      placeholder={t("What's this about?", "Tentang apa?")}
                    />
                    {errors.subject?.message && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {String(errors.subject.message)}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block font-medium mb-2">
                      {t("Message", "Pesan")} *
                    </label>
                    <textarea
                      {...register("message", {
                        required: t("Message is required", "Pesan wajib diisi"),
                        minLength: {
                          value: 10,
                          message: t("Message must be at least 10 characters", "Pesan minimal 10 karakter"),
                        },
                      })}
                      id="message"
                      maxLength={5000}
                      rows={6}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none bg-card text-foreground rounded-md"
                      placeholder={t("Tell me about your project...", "Ceritakan proyek Anda...")}
                    />
                    {errors.message?.message && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {String(errors.message.message)}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2"
                    size="lg"
                  >
                    {isSubmitting ? (
                      t("Sending...", "Mengirim...")
                    ) : (
                      <>
                        <Send size={20} />
                        {t("Send Message", "Kirim Pesan")}
                      </>
                    )}
                  </Button>

                  {/* Status Messages */}
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-green-100 dark:bg-green-900 border border-green-600 dark:border-green-400 text-green-800 dark:text-green-200 rounded-lg"
                    >
                      {t("Message sent successfully! I'll get back to you soon.", "Pesan terkirim! Saya akan segera membalas.")}
                    </motion.div>
                  )}

                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-100 dark:bg-red-900 border border-red-600 dark:border-green-400 text-red-800 dark:text-red-200 rounded-lg"
                    >
                      {t("Something went wrong. Please try again, or email me at", "Terjadi kesalahan. Coba lagi, atau kirim email ke")}{" "}
                      <a href={`mailto:${personalInfo.email}`} className="underline">
                        {personalInfo.email}
                      </a>
                      .
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Related Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <h2 className="text-2xl font-normal mb-8">{t("More Projects", "Proyek Lainnya")}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.slug !== slug)
              .slice(0, 3)
              .map((relatedProject) => (
                <div
                  key={relatedProject.id}
                  onClick={() => navigate(`/project/${relatedProject.slug}`)}
                  className="cursor-pointer group"
                >
                  <div className="border border-border p-5 hover:border-ring transition-all h-full rounded-lg">
                    {/* Project Image */}
                    <div className="mb-6">
                      {relatedProject.imageUrl ? (
                        <img
                          src={relatedProject.imageUrl}
                          alt={relatedProject.title}
                          className="w-full aspect-[16/9] object-cover border border-border rounded-md"
                        />
                      ) : (
                        <div className="w-full aspect-[16/9] border border-border bg-muted flex items-center justify-center rounded-md">
                          <Code
                            size={64}
                            className="text-muted-foreground"
                          />
                        </div>
                      )}
                    </div>

                    <h3 className="text-base font-normal mb-2 group-hover:underline">
                      {relatedProject.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {relatedProject.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedProject.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-border px-2 py-1 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
