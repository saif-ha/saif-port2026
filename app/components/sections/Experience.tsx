"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { TimelineItem } from "../ui/TimelineItem";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section"
      style={{ background: "rgba(5,12,26,0.5)" }}
      aria-label="Experience section"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="Internships, freelance work, and professional engagements."
        />

        <div className="max-w-2xl">
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              index={i}
              isLast={i === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
