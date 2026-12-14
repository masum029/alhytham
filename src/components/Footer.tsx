import Link from "next/link";
import Image from "next/image";
import SectionVisibility from "@/components/SectionVisibility";
import { getPublicAssetPath } from "@/lib/assets";
import { getMapHref, getPhoneHref } from "@/lib/contact";
import { isNavigationRouteVisible } from "@/lib/navigation-visibility";
import { getHomepageData, getMessages } from "@/lib/site-data";
import type { Locale } from "@/lib/locale-shared";

export default function Footer({ locale }: { locale: Locale }) {
  const data = getHomepageData(locale);
  const messages = getMessages(locale).footer;
  const logo = getPublicAssetPath(data.site.logo);

  return (
    <footer className="site-footer">
      <SectionVisibility id="site.footer.main">
        <div className="wrap footer-main">
          <div className="footer-brand-col">
            <Link className="footer-brand" href="/">
              <Image src={logo} alt={messages.logoAlt} width={54} height={54} />
              <strong>{data.site.name}</strong>
            </Link>
            <p>{data.site.footerDescription}</p>
            <div className="social-links">
              {data.site.socials.map((social) => (
                <a
                  href={social.url}
                  key={social.label}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-column">
            <h3>{messages.importantLinks}</h3>
            {data.footerLinks.filter((link) => isNavigationRouteVisible(link.url)).map((link) => (
              <a href={link.url} key={link.label}>
                {link.label} <span>↗</span>
              </a>
            ))}
          </div>
          <div className="footer-column">
            <h3>{messages.contact}</h3>
            <a href={getPhoneHref(data.site.phone)}>☎ {data.site.phone}</a>
            <a href={`mailto:${data.site.email}`}>✉ {data.site.email}</a>
            <p>{data.site.address}</p>
            <a
              href={getMapHref(data.site.mapUrl, data.site.address)}
              target="_blank"
              rel="noreferrer"
            >
              {messages.map} ↗
            </a>
          </div>
        </div>
      </SectionVisibility>
      <SectionVisibility id="site.footer.legal">
        <div className="footer-bottom">
          <div className="wrap footer-bottom-inner">
            <span>
              © {data.site.copyrightYear} {data.site.name} — {messages.copyright}
            </span>
            <div>
              {data.legalLinks.filter((link) => isNavigationRouteVisible(link.url)).map((link) => (
                <a href={link.url} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionVisibility>
    </footer>
  );
}
