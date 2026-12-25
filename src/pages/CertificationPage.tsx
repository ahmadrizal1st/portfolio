import { motion } from "motion/react";
import { Award, ExternalLink, Calendar } from "../components/icons";
import { SectionHeading } from "../components/SectionHeading";
import { certifications } from "../lib/data";
import { useState } from "react";
import { Certification } from "../lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../app/components/ui/dialog";

export function CertificationPage() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section
      id="certification"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="medal"
          title="Recognition"
          description="Awards, conference participation, and grants."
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
              onClick={() => setSelectedCert(cert)}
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
                  alt={`${cert.name} certificate`}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover border border-border mb-4 rounded-md"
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
                  No description available.
                </p>
              )}

              {/* Credential Info */}
              {cert.credentialId && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium">Credential ID:</span>{" "}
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
                  Verify Credential
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 p-5 border border-border bg-muted rounded-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
            <div>
              <div className="text-3xl font-normal mb-2">
                {certifications.length}
              </div>
              <div className="text-muted-foreground">Total Certifications</div>
            </div>
            <div>
              <div className="text-3xl font-normal mb-2">
                {new Set(certifications.flatMap((c) => c.skills)).size}
              </div>
              <div className="text-muted-foreground">Verified Skills</div>
            </div>
            <div>
              <div className="text-3xl font-normal mb-2">
                {new Set(certifications.map((c) => c.issuer)).size}
              </div>
              <div className="text-muted-foreground">Issuing Organizations</div>
            </div>
          </div>
        </motion.div>

        <Dialog
          open={!!selectedCert}
          onOpenChange={(open) => !open && setSelectedCert(null)}
          modal={false}
        >
          <DialogContent className="max-w-2xl z-[102] [&>button]:p-3 [&>button>svg]:size-6">
            {selectedCert && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedCert.name}</DialogTitle>
                  <DialogDescription>
                    {selectedCert.issuer} - {selectedCert.date}
                  </DialogDescription>
                </DialogHeader>
                {selectedCert.imageUrl && (
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.name} certificate`}
                    className="w-full aspect-[4/3] object-cover border border-border mb-4 rounded-md"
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
                    <span className="font-medium">Credential ID:</span>{" "}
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
                    Verify Credential
                  </a>
                )}
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
