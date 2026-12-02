"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, ChevronDown, ScanLine, Trophy, UsersRound, X } from "lucide-react";
import { compareExperienceDates, experienceCategories, experienceItems, formatExperienceDate, type ExperienceItem } from "@/content/experience";
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "./reui/timeline";
import styles from "./experience.module.css";

const icons = { experience: BriefcaseBusiness, organization: UsersRound, certification: Award, achievement: Trophy };
const overviewSpotlight = new Set([
  "apple-developer-academy", "freelance-ai-ml-engineer", "brin-internship", "brightchamps-coding-ai-instructor",
  "hmif-external-department-head", "fepora-research-lead", "pplk-2024-technology",
  "google-cloud-backend", "ai-fundamentals",
  "iibfe-2024-scientific-writing", "ozt-award-2023",
]);
const confirmedItems = experienceItems.filter((item) => !item.sample);
const categories = experienceCategories.map((category) => ({
  ...category,
  items: confirmedItems
    .filter((item) => item.category === category.id)
    .sort(compareExperienceDates),
}));
const certificates = confirmedItems
  .filter((item) => item.category === "certification" && item.image && item.certificatePdf)
  .sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""));

function ExperienceCard({ item, step, hasProfile, onPreview }: { item: ExperienceItem; step: number; hasProfile: boolean; onPreview: (event: MouseEvent<HTMLButtonElement>) => void }) {
  const Icon = icons[item.category];
  return (
    <TimelineItem step={step} render={<li />} className={styles.entry}>
      <TimelineSeparator className={styles.connector} />
      <TimelineIndicator className={styles.marker}><Icon size={16} /></TimelineIndicator>
      <article className={styles.card} data-category={item.category}>
        <TimelineHeader>
          {(item.startDate || item.endDate || item.ongoing) && <div className={styles.period}>
            {item.startDate && <TimelineDate dateTime={item.startDate}>{formatExperienceDate(item.startDate)}</TimelineDate>}
            {item.ongoing ? " – Present" : item.endDate && <> – <time dateTime={item.endDate}>{formatExperienceDate(item.endDate)}</time></>}
          </div>}
          <TimelineTitle>{item.title}</TimelineTitle>
        </TimelineHeader>
        <TimelineContent className={styles.content}>
          <p>{[item.organization, item.role, item.level].filter(Boolean).join(" · ")}</p>
          {item.description && <p>{item.description}</p>}
          {item.metric && <p className={styles.metric}><strong>{item.metric.value}</strong> {item.metric.label}</p>}
          {!!(item.highlights?.length || item.projectContributions?.length || item.skills?.length) && (
            <details className={styles.details}>
              <summary aria-label={`Key contributions for ${item.title}`}>Key contributions <ChevronDown size={16} aria-hidden="true" /></summary>
              {item.highlights?.length ? <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul> : null}
              {item.projectContributions?.length ? (
                <ul className={styles.appContributions} role="list">
                  {item.projectContributions.map(({ slug, name, contribution }) => (
                    <li key={slug}><Link href={`/projects/${slug}`} prefetch={false}>{name} <ArrowUpRight size={14} aria-hidden="true" /></Link><p>{contribution}</p></li>
                  ))}
                </ul>
              ) : null}
              {item.skills?.length ? <div className={styles.skills}>{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div> : null}
            </details>
          )}
          {item.credentialId && <p>Credential ID: {item.credentialId}</p>}
          {item.image && !item.certificatePdf && <Image src={item.image.src} alt={item.image.alt} width={1000} height={708} sizes="(max-width: 680px) 100vw, 50vw" className={styles.image} />}
          {item.image && item.certificatePdf && (
            <button className={styles.preview} type="button" onClick={onPreview} aria-label={`Preview certificate for ${item.title}`}>
              <ScanLine size={17} aria-hidden="true" /> Preview certificate
            </button>
          )}
          {(hasProfile || item.externalUrl) && <div className={styles.projectLinks}>
            {hasProfile && <Link href={`/experience/${item.id}`} className="text-link" prefetch={false} aria-label={`Read role profile for ${item.title} at ${item.organization}`}>Read role profile <ArrowRight size={15} aria-hidden="true" /></Link>}
            {item.externalUrl && <Link href={item.externalUrl} className="text-link">{item.externalLabel ?? "View related work"} <ArrowUpRight size={15} aria-hidden="true" /></Link>}
          </div>}
        </TimelineContent>
      </article>
    </TimelineItem>
  );
}

export function ExperienceFilter({ profileIds }: { profileIds: string[] }) {
  const [filter, setFilter] = useState<"all" | (typeof experienceCategories)[number]["id"]>("all");
  const [certificateIndex, setCertificateIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previewTrigger = useRef<HTMLButtonElement>(null);
  const workspace = useRef<HTMLElement>(null);
  const filterButtons = useRef(new Map<string, HTMLButtonElement>());
  const visible = filter === "all"
    ? categories.map((category) => {
      const featured = category.items.filter((item) => overviewSpotlight.has(item.id));
      return { ...category, items: featured.length ? featured : category.items.slice(0, 2) };
    }).filter((category) => category.items.length > 0)
    : categories.filter((category) => category.id === filter);
  const certificate = certificateIndex === null ? null : certificates[certificateIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (certificate && dialog && !dialog.open) dialog.showModal();
  }, [certificate]);

  function moveCertificate(direction: number) {
    setCertificateIndex((index) => index === null ? null : (index + direction + certificates.length) % certificates.length);
  }

  return (
    <section id="experience-timeline" ref={workspace} className={styles.workspace} aria-label="Experience timeline" tabIndex={-1}>
      <div className={`filter-row ${styles.filters}`} role="group" aria-label="Filter experience">
        <button type="button" className={filter === "all" ? "selected" : ""} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          Overview
        </button>
        {categories.map((category) => (
          <button key={category.id} ref={(node) => {
            if (node) filterButtons.current.set(category.id, node);
            else filterButtons.current.delete(category.id);
          }} type="button" className={filter === category.id ? "selected" : ""} aria-pressed={filter === category.id} onClick={() => setFilter(category.id)}>
            {category.label} ({category.items.length})
          </button>
        ))}
      </div>
      <p className={styles.announcement} role="status">{visible.reduce((total, category) => total + category.items.length, 0)} entries shown</p>
      <div className={styles.groups}>
        {visible.map((category) => (
          <section key={`${filter}-${category.id}`} aria-labelledby={`experience-${category.id}`}>
            <h2 id={`experience-${category.id}`}>{category.id === "experience" ? "Work experience" : category.label}</h2>
            {category.items.length > 0 ? <Timeline defaultValue={0} render={<ol role="list" />} className={styles.timeline}>
              {category.items.map((item, index) => (
                <ExperienceCard key={item.id} item={item} step={index + 1} hasProfile={profileIds.includes(item.id)} onPreview={(event) => {
                  previewTrigger.current = event.currentTarget;
                  setCertificateIndex(certificates.indexOf(item));
                }} />
              ))}
            </Timeline> : <p className={styles.empty}>No {category.label.toLowerCase()} are listed yet.</p>}
            {filter === "all" && category.items.length < (categories.find(({ id }) => id === category.id)?.items.length ?? 0) && (
              <button type="button" className={`${styles.preview} ${styles.viewAll}`} onClick={() => {
                setFilter(category.id);
                filterButtons.current.get(category.id)?.focus({ preventScroll: true });
                workspace.current?.scrollIntoView({ block: "start" });
              }}>
                View all {category.label.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </section>
        ))}
      </div>
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="certificate-preview-title"
        onClose={() => {
          setCertificateIndex(null);
          previewTrigger.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveCertificate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {certificate && (
          <>
            <div className={styles.dialogHead}>
              <div aria-live="polite">
                <p>Dicoding · {(certificateIndex ?? 0) + 1} / {certificates.length}</p>
                <h2 id="certificate-preview-title">{certificate.title}</h2>
              </div>
              <button type="button" className={styles.iconButton} aria-label="Close certificate preview" onClick={() => dialogRef.current?.close()}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            {certificate.image && (
              <Image key={certificate.id} src={certificate.image.src} alt={certificate.image.alt} width={1000} height={708}
                sizes="(max-width: 760px) 90vw, 750px" loading="eager" className={styles.dialogImage} />
            )}
            <div className={styles.dialogActions}>
              <a href={certificate.certificatePdf} className={styles.preview} target="_blank" rel="noopener noreferrer" aria-label={`Open PDF for ${certificate.title} in a new tab`}>
                Open PDF <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <div>
                <button type="button" className={styles.iconButton} onClick={() => moveCertificate(-1)} aria-label="Previous certificate"><ArrowLeft size={20} aria-hidden="true" /></button>
                <button type="button" className={styles.iconButton} onClick={() => moveCertificate(1)} aria-label="Next certificate"><ArrowRight size={20} aria-hidden="true" /></button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
