"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { SkillGroupCard } from "../ui/SkillBadge";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="section"
      style={{ background: "rgba(5,12,26,0.5)" }}
      aria-label="Skills section"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="My technical toolkit"
          subtitle="Technologies I work with daily, organized by domain."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skillGroups.map((group, i) => (
            <SkillGroupCard
              key={group.category}
              category={group.category}
              icon={group.icon}
              color={group.color}
              skills={group.skills}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
