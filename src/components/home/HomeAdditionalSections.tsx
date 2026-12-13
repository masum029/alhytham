import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { getPublicAssetPath } from "@/lib/assets";
import type {
  GalleryItem,
  Messages,
  PageSection,
  Teacher,
} from "@/types/content";
import type { HomepageSectionsData } from "@/lib/homepage-sections";

export function AcademicProgramsSection({
  content,
}: {
  content: HomepageSectionsData["academicPrograms"];
}) {
  return (
    <section className="section wrap home-content-section scroll-reveal">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        description={content.description}
      />
      <div className="home-program-grid">
        {content.items.map((program) => (
          <article className="home-program-card" key={program.id}>
            <span className="home-card-icon" aria-hidden="true">
              {program.icon}
            </span>
            <h3>{program.title}</h3>
            <p>{program.description}</p>
            <Link href={program.url}>
              {program.actionLabel} <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AcademicAchievementsSection({
  content,
}: {
  content: HomepageSectionsData["academicAchievements"];
}) {
  return (
    <section className="section home-achievements-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={content.kicker}
          title={content.title}
          description={content.description}
        />
        <div className="home-achievement-grid">
          {content.items.map((item) => (
            <article className="home-achievement-card" key={item.id}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeachersSection({
  content,
  teachers,
}: {
  content: HomepageSectionsData["teachers"];
  teachers: Teacher[];
}) {
  return (
    <section className="section wrap home-content-section scroll-reveal">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        description={content.description}
        action={
          <Link className="text-link" href={content.viewAllUrl}>
            {content.viewAllLabel} ↗
          </Link>
        }
      />
      <div className="home-teacher-grid">
        {teachers.slice(0, 4).map((teacher) => (
          <article className="home-teacher-card" key={teacher.id}>
            <div className="home-teacher-image">
              <Image
                src={getPublicAssetPath("/assets/images/demo/profile-avatar.svg")}
                alt={`${teacher.name} — ${teacher.role}`}
                fill
                sizes="(max-width: 650px) 50vw, (max-width: 1000px) 25vw, 220px"
              />
            </div>
            <div className="home-teacher-copy">
              <span>{teacher.subject}</span>
              <h3>{teacher.name}</h3>
              <p>{teacher.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function GallerySection({
  content,
  actualItems,
}: {
  content: HomepageSectionsData["gallery"];
  actualItems: GalleryItem[];
}) {
  return (
    <section className="section home-gallery-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={content.kicker}
          title={content.title}
          description={content.description}
          action={
            <Link className="text-link" href={content.viewAllUrl}>
              {content.viewAllLabel} ↗
            </Link>
          }
        />
        <div className="home-gallery-grid">
          {actualItems.map((item) => (
            <figure className="home-gallery-card" key={item.id}>
              <div className="home-gallery-image">
                <Image
                  src={getPublicAssetPath(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                />
              </div>
              <figcaption>
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventsSection({
  content,
}: {
  content: HomepageSectionsData["events"];
}) {
  return (
    <section className="section wrap home-content-section scroll-reveal">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        description={content.description}
        action={
          <Link className="text-link" href={content.allEventsUrl}>
            {content.allEventsLabel} ↗
          </Link>
        }
      />
      <div className="home-event-grid">
        {content.items.map((event) => (
          <article className="home-event-card" key={event.id}>
            <div className="home-event-image">
              <Image
                src={getPublicAssetPath(event.image)}
                alt={event.imageAlt}
                fill
                sizes="(max-width: 650px) 100vw, 50vw"
              />
            </div>
            <div className="home-event-copy">
              <div className="home-event-meta">
                <span>
                  {event.status === "upcoming"
                    ? content.upcomingLabel
                    : content.recentLabel}
                </span>
                <span>{event.date}</span>
              </div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function StudentLifeSection({
  content,
}: {
  content: HomepageSectionsData["studentLife"];
}) {
  return (
    <section className="section home-life-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={content.kicker}
          title={content.title}
          description={content.description}
        />
        <div className="home-life-grid">
          {content.items.map((item) => (
            <article className="home-life-card" key={item.id}>
              <span aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({
  content,
}: {
  content: HomepageSectionsData["testimonials"];
}) {
  return (
    <section className="section wrap home-content-section scroll-reveal">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        description={content.description}
      />
      <div className="home-testimonial-grid">
        {content.items.map((item) => (
          <figure className="home-testimonial-card" key={item.id}>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <Image
                src={getPublicAssetPath(item.image)}
                alt={item.imageAlt}
                width={52}
                height={52}
              />
              <span>
                <strong>{item.name}</strong>
                <small>{item.relation}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function AdmissionInfoSection({
  content,
  steps,
  messages,
}: {
  content: HomepageSectionsData["admissionInfo"];
  steps: PageSection[];
  messages: Messages["pages"]["admission"];
}) {
  return (
    <section className="section home-admission-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={content.kicker}
          title={content.title}
          description={content.description}
        />
        <div className="home-admission-grid">
          <article className="home-admission-process">
            <h3>{messages.steps}</h3>
            <ol>
              {steps.slice(0, 4).map((step) => (
                <li key={step.heading}>
                  <strong>{step.heading}</strong>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <Link className="button button-primary" href={content.applyUrl}>
              {content.applyLabel} ↗
            </Link>
          </article>
          <aside className="home-admission-documents">
            <span className="home-card-icon" aria-hidden="true">✓</span>
            <h3>{content.requirementsTitle}</h3>
            <ul>
              {messages.documentItems.map((document) => (
                <li key={document}>{document}</li>
              ))}
            </ul>
            <Link className="text-link" href={content.documentsUrl}>
              {content.documentsLabel} ↗
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function StudentResourcesSection({
  content,
}: {
  content: HomepageSectionsData["studentResources"];
}) {
  return (
    <section className="section wrap home-content-section scroll-reveal">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        description={content.description}
      />
      <div className="home-resource-grid">
        {content.items.map((item) => (
          <Link className="home-resource-card" href={item.url} key={item.id}>
            <span aria-hidden="true">{item.icon}</span>
            <strong>{item.title}</strong>
            <p>{item.description}</p>
            <small>{item.actionLabel} ↗</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FaqSection({
  items,
  messages,
}: {
  items: PageSection[];
  messages: Messages["home"];
}) {
  return (
    <section className="section home-faq-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={messages.faqKicker}
          title={messages.faqTitle}
          action={
            <Link className="text-link" href="/faq">
              {messages.faqLink} ↗
            </Link>
          }
        />
        <div className="home-faq-grid">
          {items.map((item) => (
            <article key={item.heading}>
              <h3>{item.heading}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
