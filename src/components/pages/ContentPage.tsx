import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionVisibility from "@/components/SectionVisibility";
import {
  getFeesData,
  getGalleryData,
  getPagesData,
  getTeachersData,
} from "@/lib/data";
import { getHomepageData, getMessages } from "@/lib/site-data";
import { isNavigationRouteVisible } from "@/lib/navigation-visibility";
import { getPhoneHref } from "@/lib/contact";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/locale-shared";
import type { Messages } from "@/types/content";

type Page = {
  path: string;
  title: string;
  subtitle?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  noticeList?: boolean;
  sections: { heading: string; body?: string }[];
};

type Teacher = {
  id: string;
  name: string;
  role: string;
  subject: string;
  education: string;
  initials: string;
  image?: string;
};

type FeeItem = {
  category: string;
  name: string;
  frequency: string;
  amount: number | null;
  note: string;
};

export function resolvePagePath(path: string) {
  if (path === "fees") return "fee-chart";
  if (path === "gallery/img") return "gallery";
  return path;
}

function PageHeading({
  page,
  messages,
}: {
  page: Page;
  messages: Messages["pages"];
}) {
  return (
    <SectionVisibility id={`page.${page.path}.banner`}>
    <section className="page-banner">
      <div className="wrap">
        <div className="section-kicker">{messages.academyName}</div>
        <h1>{page.title}</h1>
        {page.subtitle && <p>{page.subtitle}</p>}
        <div className="breadcrumbs">
          <Link href="/">{messages.home}</Link> / {page.title}
        </div>
      </div>
    </section>
    </SectionVisibility>
  );
}

function GoalsPage({
  page,
  messages,
}: {
  page: Page;
  messages: Messages["pages"];
}) {
  return (
    <main className="institution-page goals-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.goals.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.goals.missions"><div className="goal-grid">
          {page.sections.map((section, index) => (
            <article className="goal-card" key={section.heading}>
              <span className="goal-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="goal-symbol" aria-hidden="true">
                {["✦", "◇", "◎", "↗"][index % 4]}
              </span>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div></SectionVisibility>
        <SectionVisibility id="page.goals.vision"><aside className="goals-promise">
          <span className="section-kicker">{messages.goals.vision}</span>
          <p>{messages.goals.visionText}</p>
        </aside></SectionVisibility>
        <SectionVisibility id="page.goals.actions"><div className="about-actions">
          <Link className="button button-primary" href="/admission-procedure">
            {messages.goals.admission}
          </Link>
          <Link className="button button-light" href="/about">
            {messages.goals.about}
          </Link>
        </div></SectionVisibility>
      </section>
    </main>
  );
}

function SyllabusPage({
  page,
  messages,
}: {
  page: Page;
  messages: Messages["pages"];
}) {
  const levels = page.sections.slice(0, 3);
  const subjects = (page.sections[3]?.body ?? "")
    .split(";")
    .map((subject) => subject.trim())
    .filter(Boolean);
  const pathway = page.sections[4];

  return (
    <main className="institution-page syllabus-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.syllabus.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.syllabus.levels"><><div className="syllabus-section-heading">
          <span className="section-kicker">{messages.syllabus.progress}</span>
          <h2>{messages.syllabus.levels}</h2>
        </div>
        <div className="syllabus-level-grid">
          {levels.map((level, index) => (
            <article className="syllabus-level-card" key={level.heading}>
              <span className="syllabus-level-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{level.heading}</h3>
              <p>{level.body}</p>
              <span className="syllabus-level-rule" />
            </article>
          ))}
        </div></></SectionVisibility>
        <SectionVisibility id="page.syllabus.subjects"><section className="syllabus-subjects">
          <div className="syllabus-section-heading">
            <span className="section-kicker">{messages.syllabus.knowledge}</span>
            <h2>{page.sections[3]?.heading}</h2>
          </div>
          <div className="subject-list">
            {subjects.map((subject) => (
              <span className="subject-chip" key={subject}>
                <span aria-hidden="true">✓</span>
                {subject}
              </span>
            ))}
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.syllabus.pathway">{pathway && (
          <aside className="syllabus-pathway">
            <span className="pathway-icon" aria-hidden="true">
              ↗
            </span>
            <div>
              <h2>{pathway.heading}</h2>
              <p>{pathway.body}</p>
            </div>
          </aside>
        )}</SectionVisibility>
      </section>
    </main>
  );
}

function TeachersPage({
  page,
  locale,
  messages,
}: {
  page: Page;
  locale: Locale;
  messages: Messages["pages"];
}) {
  const teacherRoles = page.sections.slice(0, 5);
  const teachingMethods = page.sections.slice(5);
  const teacherData = getTeachersData(locale);
  const teachers: Teacher[] = teacherData.teachers;
  const canShowTeacherProfiles =
    !teacherData.sampleData || process.env.NODE_ENV === "development";

  return (
    <main className="institution-page teachers-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.teachers.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.teachers.roles"><section className="teacher-practice-section" aria-labelledby="teacher-roles-title">
          <div className="teacher-practice-heading">
            <span className="section-kicker">{messages.teachers.studentSupport}</span>
            <h2 id="teacher-roles-title">{messages.teachers.roles}</h2>
          </div>
          <div className="teacher-practice-grid">
            {teacherRoles.map((section, index) => (
              <article className="teacher-practice-card" key={section.heading}>
                <span className="teacher-practice-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.teachers.methods"><section className="teacher-practice-section" aria-labelledby="teaching-methods-title">
          <div className="teacher-practice-heading">
            <span className="section-kicker">{messages.teachers.classroom}</span>
            <h2 id="teaching-methods-title">{messages.teachers.methods}</h2>
            <p>{messages.teachers.methodsDescription}</p>
          </div>
          <div className="teacher-practice-grid">
            {teachingMethods.map((section, index) => (
              <article className="teacher-practice-card" key={section.heading}>
                <span className="teacher-practice-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.teachers.profiles">
          {canShowTeacherProfiles ? (
            <div className="teacher-grid">
              {teachers.map((teacher, index) => (
                <article className="teacher-card" key={teacher.id}>
                  <div className={`teacher-avatar teacher-avatar-${index % 4}`}>
                    {teacher.image ? (
                      <Image
                        src={teacher.image}
                        alt={`${teacher.name} — ${teacher.role}`}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                      />
                    ) : (
                      <span>{teacher.initials}</span>
                    )}
                    {!teacher.image && <i aria-hidden="true">✦</i>}
                  </div>
                  <div className="teacher-card-content">
                    <span className="teacher-subject">{teacher.subject}</span>
                    <h2>{teacher.name}</h2>
                    <p className="teacher-role">{teacher.role}</p>
                    <span className="teacher-divider" />
                    <p className="teacher-education">{teacher.education}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </SectionVisibility>
      </section>
    </main>
  );
}

function CampusPage({
  page,
  messages,
}: {
  page: Page;
  messages: Messages["pages"];
}) {
  const facilities = page.sections.slice(0, 11);
  const activities = page.sections.slice(11, 16);
  const studentSupport = page.sections.slice(16);

  return (
    <main className="institution-page campus-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.campus.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.campus.facilities"><section className="campus-content-section" aria-labelledby="campus-facilities-title">
          <div className="campus-section-heading">
            <span className="section-kicker">{messages.campus.environment}</span>
            <h2 id="campus-facilities-title">{messages.campus.facilities}</h2>
          </div>
          <div className="campus-card-grid">
            {facilities.map((facility, index) => (
              <article className="campus-card" key={facility.heading}>
                <span className="campus-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{facility.heading}</h3>
                <p>{facility.body}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.campus.activities"><section className="campus-content-section" aria-labelledby="campus-activities-title">
          <div className="campus-section-heading">
            <span className="section-kicker">{messages.campus.outsideClassroom}</span>
            <h2 id="campus-activities-title">{messages.campus.activities}</h2>
            <p>{messages.campus.activitiesDescription}</p>
          </div>
          <div className="campus-card-grid">
            {activities.map((activity, index) => (
              <article className="campus-card" key={activity.heading}>
                <span className="campus-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{activity.heading}</h3>
                <p>{activity.body}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.campus.support"><section className="campus-content-section" aria-labelledby="campus-support-title">
          <div className="campus-section-heading">
            <span className="section-kicker">{messages.campus.support}</span>
            <h2 id="campus-support-title">{messages.campus.supportTitle}</h2>
          </div>
          <div className="campus-card-grid">
            {studentSupport.map((support, index) => (
              <article className="campus-card" key={support.heading}>
                <span className="campus-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{support.heading}</h3>
                <p>{support.body}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
      </section>
    </main>
  );
}

function AdmissionPage({
  page,
  locale,
  messages,
}: {
  page: Page;
  locale: Locale;
  messages: Messages["pages"];
}) {
  const data = getHomepageData(locale);
  const admissionMessages = messages.admission;
  const supportItems = data.homepage.facilities.items;

  return (
    <main className="institution-page admission-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.admission-procedure.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.admission-procedure.applicationForm"><div className="admission-download-card">
          <div className="download-form-icon" aria-hidden="true">
            ↓
          </div>
          <div>
            <span className="section-kicker">{admissionMessages.start}</span>
            <h2>{admissionMessages.formTitle}</h2>
            <p>{admissionMessages.formDescription}</p>
          </div>
          <a
            className="button button-primary admission-download-button"
            href="/admission-application-form.html"
            download
          >
            {admissionMessages.download} <span aria-hidden="true">↓</span>
          </a>
        </div></SectionVisibility>
        <SectionVisibility id="page.admission-procedure.contact"><div className="admission-contact-strip">
          <p>{admissionMessages.questions}</p>
          <a
            className="button button-light"
            href={getPhoneHref(data.site.phone)}
          >
            {admissionMessages.call}
          </a>
          <Link className="admission-contact-link" href="/fee-chart">
            {admissionMessages.fees}
          </Link>
          <Link className="admission-contact-link" href="/contact">
            {admissionMessages.contact}
          </Link>
        </div></SectionVisibility>

        <div className="admission-columns">
          <SectionVisibility id="page.admission-procedure.steps"><section className="admission-process">
            <div className="syllabus-section-heading">
              <span className="section-kicker">{admissionMessages.application}</span>
              <h2>{admissionMessages.steps}</h2>
            </div>
            <ol className="admission-steps">
              {page.sections.map((step, index) => (
                <li key={step.heading}>
                  <span className="admission-step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.heading}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section></SectionVisibility>
          <SectionVisibility id="page.admission-procedure.documents"><aside className="admission-documents">
            <span className="section-kicker">{admissionMessages.prepare}</span>
            <h2>{admissionMessages.documents}</h2>
            <ul>
              {admissionMessages.documentItems.map((document) => (
                <li key={document}>
                  <span aria-hidden="true">✓</span>
                  {document}
                </li>
              ))}
            </ul>
          </aside></SectionVisibility>
        </div>
        <SectionVisibility id="page.admission-procedure.support"><section className="admission-support-section" aria-labelledby="admission-support-title">
          <div className="syllabus-section-heading">
            <span className="section-kicker">{admissionMessages.supportKicker}</span>
            <h2 id="admission-support-title">{admissionMessages.supportTitle}</h2>
          </div>
          <div className="admission-support-grid">
            {supportItems.map((item) => (
              <article className="admission-support-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section></SectionVisibility>
      </section>
    </main>
  );
}

function GalleryPage({
  page,
  locale,
  messages,
}: {
  page: Page;
  locale: Locale;
  messages: Messages["pages"];
}) {
  const galleryData = getGalleryData(locale);

  return (
    <main className="institution-page gallery-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.gallery.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.gallery.items"><div className="gallery-grid">
          {galleryData.items.map((item, index) => (
            <figure className="gallery-card" key={item.id}>
              <a
                className="gallery-image-link"
                href={item.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${item.title} — ${messages.gallery.fullImage}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={960}
                  height={640}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  priority={index === 0}
                />
                <span className="gallery-view-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
              <figcaption>
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div></SectionVisibility>
      </section>
    </main>
  );
}

function FeesPage({
  page,
  locale,
  messages,
}: {
  page: Page;
  locale: Locale;
  messages: Messages["pages"];
}) {
  const data = getHomepageData(locale);
  const feeData = getFeesData(locale);
  const feeItems: FeeItem[] = feeData.items;

  return (
    <main className="institution-page fees-page">
      <PageHeading page={page} messages={messages} />
      <section className="wrap institution-content">
        <SectionVisibility id="page.fee-chart.intro">
          {page.intro && <p className="institution-lead">{page.intro}</p>}
        </SectionVisibility>
        <SectionVisibility id="page.fee-chart.notice"><aside className="fees-notice" role="note">
          <span aria-hidden="true">i</span>
          <p>{feeData.notice}</p>
          <a
            className="button button-primary"
            href={getPhoneHref(data.site.phone)}
          >
            {messages.fees.call}
          </a>
        </aside></SectionVisibility>
        <SectionVisibility id="page.fee-chart.table"><div className="fees-table-wrap">
          <table className="fees-table">
            <caption>{messages.fees.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{messages.fees.category}</th>
                <th scope="col">{messages.fees.item}</th>
                <th scope="col">{messages.fees.frequency}</th>
                <th scope="col">{messages.fees.amount}</th>
                <th scope="col">{messages.fees.details}</th>
              </tr>
            </thead>
            <tbody>
              {feeItems.map((item) => (
                <tr key={item.name}>
                  <td data-label={messages.fees.category}>{item.category}</td>
                  <th scope="row" data-label={messages.fees.item}>
                    {item.name}
                  </th>
                  <td data-label={messages.fees.frequency}>{item.frequency}</td>
                  <td className="fee-amount" data-label={messages.fees.amount}>
                    {item.amount === null
                      ? messages.fees.confirm
                      : `${messages.fees.currency} ${item.amount.toLocaleString(locale === "bn" ? "bn-BD" : "en-US")}`}
                  </td>
                  <td data-label={messages.fees.details}>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div></SectionVisibility>
        <SectionVisibility id="page.fee-chart.policies"><section className="fee-policies">
          <h2>{messages.fees.policies}</h2>
          <ul>
            {feeData.policies.map((policy) => (
              <li key={policy}>{policy}</li>
            ))}
          </ul>
        </section></SectionVisibility>
      </section>
    </main>
  );
}

export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const messages = getMessages(locale).pages;
  const data = getHomepageData(locale);
  const pages: Page[] = getPagesData(locale);
  const path = slug.join("/");
  const resolvedPath = resolvePagePath(path);
  if (!isNavigationRouteVisible(`/${resolvedPath}`)) notFound();
  const page = pages.find((item) => item.path === resolvedPath);
  if (!page) notFound();

  if (path === "goals") return <GoalsPage page={page} messages={messages} />;
  if (path === "syllabus") return <SyllabusPage page={page} messages={messages} />;
  if (path === "teachers") return <TeachersPage page={page} locale={locale} messages={messages} />;
  if (path === "campus") return <CampusPage page={page} messages={messages} />;
  if (path === "admission-procedure") return <AdmissionPage page={page} locale={locale} messages={messages} />;
  if (resolvedPath === "gallery") return <GalleryPage page={page} locale={locale} messages={messages} />;
  if (resolvedPath === "fee-chart") return <FeesPage page={page} locale={locale} messages={messages} />;

  if (path === "chairman-message") {
    const signature = page.sections[0];
    return (
      <main className="chairman-page">
        <SectionVisibility id="page.chairman-message.banner"><section className="chairman-page-heading">
          <div className="wrap">
            <span className="section-kicker">
              {messages.academyName}
            </span>
            <h1>{page.title}</h1>
            <div className="breadcrumbs">
              <Link href="/">{messages.home}</Link> / {page.title}
            </div>
          </div>
        </section></SectionVisibility>
        <SectionVisibility id="page.chairman-message.message"><section className="chairman-message-section">
          <div className="wrap">
            <article className="chairman-message-card">
              <figure className="chairman-portrait">
                {page.image && (
                  <Image
                    src={page.image}
                    alt={page.imageAlt || page.title}
                    width={240}
                    height={240}
                    priority
                  />
                )}
              </figure>
              <div className="chairman-message-copy">
                <span className="chairman-quote-mark" aria-hidden="true">
                  “
                </span>
                {page.intro && <blockquote>{page.intro}</blockquote>}
                <div className="chairman-signature">
                  <strong>{signature?.heading || page.subtitle}</strong>
                  {signature?.body && <span>{signature.body}</span>}
                </div>
              </div>
            </article>
          </div>
        </section></SectionVisibility>
      </main>
    );
  }

  return (
    <main className="content-page">
      <PageHeading page={page} messages={messages} />
      <div className="wrap content-layout">
        <article className="page-content">
          <SectionVisibility id={`page.${page.path}.image`}>{page.image && (
            <Image
              className="content-feature-image"
              src={page.image}
              alt={page.imageAlt || page.title}
              width={960}
              height={640}
              sizes="(max-width: 600px) 100vw, 360px"
            />
          )}</SectionVisibility>
          <SectionVisibility id={`page.${page.path}.intro`}>
            {page.intro && <p className="page-intro">{page.intro}</p>}
          </SectionVisibility>
          <SectionVisibility id={`page.${page.path}.list`}>{page.noticeList && (
            <div className="notice-list">
              {data.announcements.map((notice) => (
                <Link className="notice-card" href={notice.url} key={notice.id}>
                  <span className="notice-date">{notice.date}</span>
                  <h2>{notice.title}</h2>
                  <span className="read-more">{messages.generic.readMore} ↗</span>
                </Link>
              ))}
            </div>
          )}</SectionVisibility>
          {page.sections.map((section, index) => (
            <SectionVisibility
              id={path === "about"
                ? "page.about.pillars"
                : `page.${page.path}.content-${index + 1}`}
              key={section.heading}
            ><section className="content-section">
              <h2>{section.heading}</h2>
              {section.body && <p>{section.body}</p>}
            </section></SectionVisibility>
          ))}
          {page.sourceUrl && page.sourceLabel && (
            <SectionVisibility id={`page.${page.path}.source`}>
              <p className="page-source">
                <a href={page.sourceUrl} target="_blank" rel="noreferrer">
                  {page.sourceLabel} ↗
                </a>
              </p>
            </SectionVisibility>
          )}
          <SectionVisibility id="page.about.actions">{path === "about" && (
            <div className="about-actions">
              <Link className="button button-primary" href="/goals">
                {messages.generic.visionMission}
              </Link>
              <Link className="button button-light" href="/admission-procedure">
                {messages.goals.admission}
              </Link>
            </div>
          )}</SectionVisibility>
          <SectionVisibility id="page.contact.form">{path === "contact" && (
            <section className="content-section">
              <h2>{messages.generic.formHeading}</h2>
              <form
                className="contact-form"
                action={`mailto:${data.site.email}`}
                method="post"
                encType="text/plain"
              >
                <label>
                  {messages.generic.fullName} *
                  <input name="name" required placeholder={messages.generic.namePlaceholder} />
                </label>
                <label>
                  {messages.generic.phone} *
                  <input
                    name="phone"
                    required
                    type="tel"
                    placeholder={messages.generic.phonePlaceholder}
                  />
                </label>
                <label>
                  {messages.generic.email}
                  <input name="email" type="email" placeholder={messages.generic.emailPlaceholder} />
                </label>
                <label>
                  {messages.generic.message}
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={messages.generic.messagePlaceholder}
                  />
                </label>
                <button className="button button-primary" type="submit">
                  {messages.generic.submit} ↗
                </button>
              </form>
            </section>
          )}</SectionVisibility>
          <SectionVisibility id="page.branch.links">{path === "branch" && (
            <div className="page-link-list">
              <Link href="/branch/dhaka">{messages.generic.mainBranchLink} ↗</Link>
            </div>
          )}</SectionVisibility>
          <SectionVisibility id="page.branch/dhaka.links">{path.startsWith("branch/") && (
            <div className="page-link-list">
              <Link href="/branch">{messages.generic.allBranches} ↗</Link>
            </div>
          )}</SectionVisibility>
        </article>
        <SectionVisibility id="page.generic.sidebar"><aside className="page-sidebar">
          <h2>{messages.sidebarTitle}</h2>
          {data.footerLinks.filter((link) => isNavigationRouteVisible(link.url)).map((link) => (
            <a href={link.url} key={link.url}>
              {link.label}
              <span>↗</span>
            </a>
          ))}
          <div className="sidebar-contact">
            <strong>{messages.contactTitle}</strong>
            <a href={getPhoneHref(data.site.phone)}>
              {data.site.phone}
            </a>
            <a href={`mailto:${data.site.email}`}>{data.site.email}</a>
          </div>
        </aside></SectionVisibility>
      </div>
    </main>
  );
}
