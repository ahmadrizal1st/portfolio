import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send } from "../components/icons";
import { Astronaut3D } from "../components/Astronaut3D";
import { SectionHeading } from "../components/SectionHeading";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { personalInfo } from "../lib/data";
import { Button } from "../components/Button";
import { sendContactEmail, type ContactFormData } from "../lib/emailService";

export function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    const sent = await sendContactEmail(data);
    setSubmitStatus(sent ? "success" : "error");
    if (sent) reset();

    setTimeout(() => setSubmitStatus("idle"), 5000);
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          figure={
            <Astronaut3D className="size-28 flex-shrink-0 sm:-mt-16 sm:-mb-16 sm:size-80" />
          }
          title="Let's talk"
          description="Have a role, a project, or a question? Send a message and I'll reply within 1–2 days."
        />

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="border border-border p-5 bg-card rounded-lg">
              <h3 className="text-lg font-normal mb-6">Send Me a Message</h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block font-medium mb-2">
                    Name *
                  </label>
                  <input
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                    type="text"
                    id="name"
                    maxLength={100}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block font-medium mb-2">
                    Email *
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email",
                      },
                    })}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className="block font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    {...register("subject", {
                      required: "Subject is required",
                      minLength: {
                        value: 5,
                        message: "Subject must be at least 5 characters",
                      },
                    })}
                    type="text"
                    id="subject"
                    maxLength={120}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring bg-card text-foreground rounded-md"
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Message must be at least 10 characters",
                      },
                    })}
                    id="message"
                    maxLength={5000}
                    rows={6}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none bg-card text-foreground rounded-md"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.message.message}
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
                    "Sending..."
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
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
                    Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-100 dark:bg-red-900 border border-red-600 dark:border-red-400 text-red-800 dark:text-red-200 rounded-lg"
                  >
                    Something went wrong. Please try again, or email me at{" "}
                    <a href={`mailto:${personalInfo.email}`} className="underline">
                      {personalInfo.email}
                    </a>
                    .
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="border border-border p-5 bg-card rounded-lg">
              <h3 className="text-lg font-normal mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-medium mb-1">Email</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-muted-foreground hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                {personalInfo.phone && (
                  <div className="flex items-start gap-4">
                    <Phone className="flex-shrink-0 mt-1" size={24} />
                    <div>
                      <div className="font-medium mb-1">Phone</div>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="text-muted-foreground hover:underline"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <MapPin className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-medium mb-1">Location</div>
                    <p className="text-muted-foreground">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="border border-border p-5 bg-card rounded-lg">
              <h4 className="text-base font-normal mb-4">Response Time</h4>
              <p className="text-muted-foreground">
                I typically respond to messages within 24-48 hours. For urgent
                inquiries, please mention "URGENT" in the subject line.
              </p>
            </div>

            {/* Alternative Contact */}
            <div className="border border-border p-5 bg-card rounded-lg">
              <h4 className="text-base font-normal mb-4">Prefer Another Way?</h4>
              <p className="mb-4 text-muted-foreground">
                Feel free to reach out to me on social media or schedule a call
                at your convenience.
              </p>
              <div className="space-y-2">
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:underline"
                  >
                    → LinkedIn
                  </a>
                )}
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:underline"
                  >
                    → GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
