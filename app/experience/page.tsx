import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { ExperienceFilter } from "@/components/experience-filter";
import { experienceItems } from "@/content/experience";
import { experienceProfileItems } from "@/content/experience-details";
import styles from "@/components/experience.module.css";

export const metadata: Metadata = {
  title: "Experience",
  description: "Organizational experience, certifications, and achievements.",
};

export default function ExperiencePage() {
  const confirmed = experienceItems.filter((item) => !item.sample);
  const roles = confirmed.filter((item) => item.category === "experience").length;
  const organizations = confirmed.filter((item) => item.category === "organization").length;
  return (
    <section className={`page-shell shell ${styles.page}`} data-experience-page="">
      <div className={styles.intro}>
        <div>
          <h1>Experience.</h1>
          <p>From building iOS apps and research tools to teaching and leading student partnerships.</p>
        </div>
        <Link href="#experience-timeline" className={styles.overview}>
          <span className={styles.overviewIcon}><ArrowDownRight size={24} aria-hidden="true" /></span>
          <div>
            <strong>Explore the timeline</strong>
            <span>{roles} work roles · {organizations} campus roles</span>
          </div>
        </Link>
      </div>
      <ExperienceFilter profileIds={experienceProfileItems.map(({ id }) => id)} />
    </section>
  );
}
