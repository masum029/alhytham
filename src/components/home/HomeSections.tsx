import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import type {
  Announcement,
  Branch,
  HomepageContent,
  Messages,
  PageSection,
  SiteData,
} from "@/types/content";
import { getMapHref, getPhoneHref } from "@/lib/contact";

export function AnnouncementsSection({
  announcements,
  messages,
}: {
  announcements: Announcement[];
  messages: Messages["home"];
}) {
  return (
    <section className="important-updates-section scroll-reveal">
      <div className="wrap important-updates-inner">
        <div className="important-updates-heading">
          <span className="updates-mark">▤</span>
          <div>
            <div className="section-kicker">{messages.announcementsKicker}</div>
            <h2>{messages.announcementsTitle}</h2>
          </div>
          <Link href="/notice">{messages.allNotices} ↗</Link>
        </div>
        <div
          className="important-updates-scroll"
          aria-label={messages.announcementsLabel}
        >
          <div className="important-updates-track">
            {[...announcements, ...announcements].map((item, index) => (
              <Link
                className="important-update-item"
                href={item.url}
                key={`${item.id}-${index}`}
              >
                <span className="update-date">{item.date}</span>
                <strong>{item.title}</strong>
                <span className="update-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ about }: { about: HomepageContent["about"] }) {
  return (
    <section className="section wrap intro-section scroll-reveal">
      <div className="section-kicker">{about.kicker}</div>
      <div className="intro-grid">
        <div>
          <h2>{about.title}</h2>
          <p className="lead">{about.description}</p>
          <Link className="text-link" href="/about">
            {about.linkLabel} ↗
          </Link>
        </div>
        <div className="stats-card">
          {about.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IbnHaythamSection({
  page,
  kicker,
  readMoreLabel,
}: {
  page: {
    path: string;
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
  };
  kicker: string;
  readMoreLabel: string;
}) {
  return (
    <section className="section wrap ibn-haytham-section scroll-reveal">
      <div className="ibn-haytham-copy">
        <div className="section-kicker">{kicker}</div>
        <h2>{page.title}</h2>
        <p className="lead">{page.intro}</p>
        <Link className="button button-primary" href={`/${page.path}`}>
          {readMoreLabel} ↗
        </Link>
      </div>
      <div className="ibn-haytham-image">
        <Image
          src={page.image}
          alt={page.imageAlt}
          fill
          sizes="(max-width: 850px) 100vw, 46vw"
        />
      </div>
    </section>
  );
}

export function PillarsSection({
  sections,
  messages,
}: {
  sections: PageSection[];
  messages: Messages["home"];
}) {
  return (
    <section
      className="section pillars-section scroll-reveal"
      aria-labelledby="home-pillars-title"
    >
      <div className="wrap">
        <SectionHeading
          kicker={messages.pillarsKicker}
          title={messages.pillarsTitle}
          titleId="home-pillars-title"
          description={messages.pillarsDescription}
        />
        <div className="pillar-grid">
          {sections.map((pillar, index) => (
            <article className="pillar-card" key={pillar.heading}>
              <span className="pillar-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="pillar-icon" aria-hidden="true">
                {["۞", "✦", "◇", "↗"][index % 4]}
              </span>
              <h3>{pillar.heading}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection({
  features,
  messages,
}: {
  features: HomepageContent["features"];
  messages: Messages["home"];
}) {
  return (
    <section className="section features-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={features.kicker}
          title={features.title}
          description={features.description}
        />
        <div className="feature-grid">
          {features.items.map((item, index) => (
            <article className="feature-card" key={item.title}>
              <div className={`feature-icon feature-icon-${index + 1}`}>
                {item.icon}
              </div>
              <span className="feature-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link href={item.url}>{messages.more} ↗</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FacilitiesSection({
  facilities,
  messages,
}: {
  facilities: HomepageContent["facilities"];
  messages: Messages["home"];
}) {
  return (
    <section className="section wrap facilities-section scroll-reveal">
      <div className="facility-photo">
        <Image
          src={facilities.image}
          alt={facilities.imageAlt}
          fill
          sizes="(max-width: 850px) 100vw, 50vw"
        />
        <div className="photo-caption">
          <span>⌂</span>
          <div>
            <strong>{facilities.photoTitle}</strong>
            <small>{facilities.photoSubtitle}</small>
          </div>
        </div>
      </div>
      <div className="facility-copy">
        <div className="section-kicker">{facilities.kicker}</div>
        <h2>{facilities.title}</h2>
        <p className="lead">{facilities.description}</p>
        <div className="facility-list">
          {facilities.items.map((item) => (
            <div className="facility-item" key={item.title}>
              <span className="check">✓</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        <Link className="button button-primary" href="/campus">
          {messages.facilitiesLink} ↗
        </Link>
      </div>
    </section>
  );
}

export function ChairmanMessageSection({
  quote,
}: {
  quote: HomepageContent["quote"];
}) {
  return (
    <section className="quote-section scroll-reveal">
      <div className="wrap quote-inner">
        <div className="quote-mark">“</div>
        <div>
          <div className="section-kicker">{quote.kicker}</div>
          <blockquote>{quote.text}</blockquote>
          <div className="quote-author">
            <Image
              src={quote.image}
              alt={quote.imageAlt}
              width={49}
              height={49}
            />
            <div>
              <strong>{quote.name}</strong>
              <span>{quote.role}</span>
            </div>
          </div>
        </div>
        <div className="quote-decoration">۞</div>
      </div>
    </section>
  );
}

export function ContactInfoSection({
  site,
  messages,
}: {
  site: SiteData;
  messages: Messages["home"];
}) {
  return (
    <section className="section wrap contact-info-section scroll-reveal">
      <SectionHeading
        kicker={messages.contactKicker}
        title={messages.contactTitle}
        description={messages.contactDescription}
      />
      <div className="contact-info-grid">
        <article>
          <span className="contact-symbol">☎</span>
          <h3>{messages.phone}</h3>
          <a href={getPhoneHref(site.phone)}>{site.phone}</a>
          <p>{site.addressHours}</p>
        </article>
        <article>
          <span className="contact-symbol">✉</span>
          <h3>{messages.email}</h3>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{messages.feedback}</p>
        </article>
        <article>
          <span className="contact-symbol">⌖</span>
          <h3>{messages.address}</h3>
          <p>{site.address}</p>
          <a
            href={getMapHref(site.mapUrl, site.address)}
            target="_blank"
            rel="noreferrer"
          >
            {messages.map} ↗
          </a>
        </article>
      </div>
    </section>
  );
}

export function BranchesSection({
  branches,
  content,
  messages,
}: {
  branches: Branch[];
  content: HomepageContent["branches"];
  messages: Messages["home"];
}) {
  return (
    <section className="section branches-section scroll-reveal">
      <div className="wrap">
        <SectionHeading
          kicker={content.kicker}
          title={content.title}
          action={
            <Link className="text-link" href="/branch">
            {messages.branchesLink} ↗
            </Link>
          }
        />
        <div className="branch-grid">
          {branches.map((branch) => {
            return (
              <article className="branch-card" key={branch.name}>
                <div className="branch-top">
                  <span className="branch-icon">⌖</span>
                  <span className="branch-tag">{branch.tag}</span>
                </div>
                <h3>{branch.name}</h3>
                <p>{branch.address}</p>
                <div className="branch-contact">
                  <a href={`mailto:${branch.email}`}>{branch.email}</a>
                  <a href={getPhoneHref(branch.phone)}>
                    {branch.phone} ({branch.phoneNote})
                  </a>
                </div>
                <Link href={branch.url}>{messages.branchDetails} →</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactCtaSection({
  content,
  site,
}: {
  content: HomepageContent["cta"];
  site: SiteData;
}) {
  return (
    <section className="contact-cta scroll-reveal">
      <div className="wrap contact-inner">
        <div>
          <div className="section-kicker">{content.kicker}</div>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="contact-actions">
          <a className="button button-white" href={getPhoneHref(site.phone)}>
            ☎ {content.phoneLabel}
          </a>
          <Link className="button button-outline-white" href="/contact">
            {content.contactLabel} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
