import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { formatExperienceDate } from "@/content/experience";
import { experienceProfileItems, experienceRoleProfiles } from "@/content/experience-details";
import styles from "./role-profile.module.css";

type Props = { params: Promise<{ id: string }> };

function getProfile(id: string) {
  const item = experienceProfileItems.find((profile) => profile.id === id);
  return item ? { item, details: experienceRoleProfiles[item.id] } : undefined;
}

export function generateStaticParams() {
  return experienceProfileItems.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const profile = getProfile((await params).id);
  return profile ? { title: `${profile.item.title} at ${profile.item.organization}`, description: profile.item.description } : {};
}

export default async function RoleProfilePage({ params }: Props) {
  const profile = getProfile((await params).id);
  if (!profile) notFound();
  const { item, details } = profile;
  const isWork = item.category === "experience";
  const related = experienceProfileItems.filter((entry) => entry.category === item.category);
  const index = related.indexOf(item);
  const previous = related[index - 1];
  const next = related[index + 1];

  return (
    <article className={`page-shell shell ${styles.profile}`} data-experience-page="">
      <Link href="/experience#experience-timeline" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to experience</Link>
      <header className={styles.hero}>
        <div>
          <p className="eyebrow">{isWork ? "WORK EXPERIENCE" : "ORGANIZATIONAL EXPERIENCE"}</p>
          <h1>{item.title}</h1>
          {details.contributions?.length ? <p className={styles.lead}>{item.description}</p> : null}
        </div>
        <dl className={styles.facts}>
          <div><dt>Organization</dt><dd>{item.organization}</dd></div>
          {item.startDate && <div>
            <dt>Period</dt>
            <dd>
              <time dateTime={item.startDate}>{formatExperienceDate(item.startDate)}</time>
              {item.ongoing ? " – Present" : item.endDate && <> – <time dateTime={item.endDate}>{formatExperienceDate(item.endDate)}</time></>}
            </dd>
          </div>}
          {item.role && <div><dt>Engagement</dt><dd>{item.role}</dd></div>}
        </dl>
      </header>

      <div className={styles.body}>
        <section aria-labelledby="role-context">
          <h2 id="role-context">{details.contributions?.length ? "Context" : "Role scope"}</h2>
          <p>{details.context}</p>
        </section>
        {details.contributions?.length ? (
          <section aria-labelledby="role-contributions">
            <h2 id="role-contributions">Contributions</h2>
            <ul>{details.contributions.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>
        ) : null}
        {details.outcome && <section className={styles.outcome} aria-labelledby="role-outcome">
          <h2 id="role-outcome">Outcome</h2><p>{details.outcome}</p>
        </section>}
        {item.skills?.length ? <section aria-labelledby="role-tools">
          <h2 id="role-tools">Tools & skills</h2>
          <div className={styles.tags}>{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </section> : null}
        {(item.externalUrl || item.projectContributions?.length) ? <section aria-labelledby="role-projects">
          <h2 id="role-projects">{item.projectContributions?.length ? "Contributions by app" : "Related projects"}</h2>
          {item.projectContributions?.length ? (
            <ul className={styles.appContributions} role="list">
              {item.projectContributions.map(({ slug, name, contribution }) => (
                <li key={slug}><Link className="text-link" href={`/projects/${slug}`} prefetch={false}>{name} <ArrowUpRight size={15} aria-hidden="true" /></Link><p>{contribution}</p></li>
              ))}
            </ul>
          ) : null}
          {item.externalUrl && <div className={styles.links}>
            <Link className="text-link" href={item.externalUrl}>{item.externalLabel ?? "View project"} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>}
        </section> : null}
      </div>

      {(previous || next) && <nav className={styles.next} aria-label="Other roles">
        {previous && <Link href={`/experience/${previous.id}`} rel="prev">
          <span>Previous profile</span>
          <strong>{previous.title} · {previous.organization}</strong>
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>}
        {next && <Link href={`/experience/${next.id}`} rel="next">
          <span>Next profile</span>
          <strong>{next.title} · {next.organization}</strong>
          <ArrowRight size={20} aria-hidden="true" />
        </Link>}
      </nav>}
    </article>
  );
}
