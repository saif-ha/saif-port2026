"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { CertBadge } from "../ui/CertBadge";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-label="Certifications section">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & learning"
          subtitle="Industry certifications and continuous professional development."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <CertBadge key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
