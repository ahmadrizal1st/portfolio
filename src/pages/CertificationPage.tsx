import { motion } from "motion/react";
import { Award, ExternalLink, Calendar } from "../components/icons";
import { SectionHeading } from "../components/SectionHeading";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../app/components/ui/dialog";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

export function CertificationPage() {
  const { t } = useLang();
  const { certifications } = useData();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCert = certifications.find((c) => c.id === selectedId) ?? null;

  return (
    <section
      id="certification"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="medal"
          title={t("Recognition", "Penghargaan")}
          description={t("Awards, conference participation, and grants.", "Prestasi, partisipasi konferensi, dan hibah.")}
        />

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-border p-5 bg-card hover:border-ring transition-all flex flex-col cursor-pointer rounded-lg"
              onClick={() => setSelectedId(cert.id)}
            >
              {/* Content */}
              <h3
                className="text-lg font-normal mb-3 line-clamp-1"
                title={cert.name}
              >
                {cert.name}
              </h3>
              <p
                className="text-sm text-muted-foreground mb-4 line-clamp-1"
                title={cert.issuer}
              >
                {cert.issuer}
              </p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Calendar size={16} />
                <span>{cert.date}</span>
              </div>

              {/* Image */}
              {cert.imageUrl ? (
                <img
                  src={cert.imageUrl}
                  alt={`${t("Certificate", "Sertifikat")}: ${cert.name}`}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-contain bg-muted border border-border mb-4 rounded-md"
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-muted border border-border mb-4 flex items-center justify-center rounded-md">
                  <Award size={24} className="text-muted-foreground" />
                </div>
              )}

              {cert.description && cert.description.trim().length > 0 ? (
                <p className="text-muted-foreground mb-4 flex-grow line-clamp-2">
                  {cert.description}
                </p>
              ) : (
                <p className="text-muted-foreground mb-4 flex-grow">
                  {t("No description available.", "Belum ada deskripsi.")}
                </p>
              )}

              {/* Credential Info */}
              {cert.credentialId && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium">{t("Credential ID:", "ID Kredensial:")}</span>{" "}
                  {cert.credentialId}
                </p>
              )}

              {/* Skills */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs rounded bg-muted text-foreground font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify Link */}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm hover:underline mt-4 border-t border-border pt-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={16} />
                  {t("Verify Credential", "Verifikasi Kredensial")}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <Dialog
          open={!!selectedCert}
          onOpenChange={(open) => !open && setSelectedId(null)}
        >
          <DialogContent className="z-[102] flex max-h-[calc(100dvh-2rem)] flex-col sm:max-w-3xl [&>button]:p-3 [&>button>svg]:size-6">
            {selectedCert && (
              <>
                <DialogHeader className="px-10 sm:pl-0">
                  <DialogTitle>{selectedCert.name}</DialogTitle>
                  <DialogDescription>
                    {selectedCert.issuer} - {selectedCert.date}
                  </DialogDescription>
                </DialogHeader>
                <div className="min-h-0 overflow-y-auto">
                  {selectedCert.imageUrl && (
                    <img
                      src={selectedCert.imageUrl}
                      alt={`${t("Certificate", "Sertifikat")}: ${selectedCert.name}`}
                      className="mx-auto max-h-[65dvh] max-w-full border border-border mb-4 rounded-md"
                    />
                  )}
                  <p className="text-muted-foreground mb-4">
                    {selectedCert.description}
                  </p>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 text-xs rounded bg-muted text-foreground font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  {selectedCert.credentialId && (
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">{t("Credential ID:", "ID Kredensial:")}</span>{" "}
                      {selectedCert.credentialId}
                    </p>
                  )}
                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm hover:underline"
                    >
                      <ExternalLink size={16} />
                      {t("Verify Credential", "Verifikasi Kredensial")}
                    </a>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
