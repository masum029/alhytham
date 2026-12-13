"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SectionVisibility from "@/components/SectionVisibility";
import { useLocale } from "@/components/LocaleProvider";
import { getPhoneHref } from "@/lib/contact";
import { getPublicAssetPath } from "@/lib/assets";
import {
  isMainMenuItemVisible,
  isNavigationRouteVisible,
  isSubMenuItemVisible,
} from "@/lib/navigation-visibility";
import { getHomepageData, getMessages } from "@/lib/site-data";

type NavItem = {
  id: string;
  label: string;
  url: string;
  children?: { id: string; label: string; url: string }[];
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { locale, setLocale } = useLocale();
  const pathname = usePathname() || "/";
  const currentPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const activePath = currentPath.startsWith("/notice_details/")
    ? "/notice"
    : currentPath === "/fees"
      ? "/fee-chart"
      : currentPath;
  const data = getHomepageData(locale);
  const messages = getMessages(locale).header;
  const logo = getPublicAssetPath(data.site.logo);
  const isActivePath = (url: string) =>
    url === "/"
      ? activePath === "/"
      : activePath === url || activePath.startsWith(`${url}/`);
  const navigationItems = (data.navigation as NavItem[]).filter(
    (item) =>
      isMainMenuItemVisible(item.id) &&
      isNavigationRouteVisible(item.url),
  );

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setExpanded(null);
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(null);
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <SectionVisibility id="site.header.contactBar">
        <div className="topbar">
          <div className="wrap topbar-inner">
            <div className="top-contact">
              <a href={getPhoneHref(data.site.phone)}>
                ☎ <span>{data.site.phone}</span>
              </a>
              <a href={`mailto:${data.site.email}`}>
                ✉ <span>{data.site.email}</span>
              </a>
            </div>
            <div className="top-message">{data.site.topMessage}</div>
            <a
              className="login-link"
              href={data.site.loginUrl}
              target="_blank"
              rel="noreferrer"
            >
              {messages.login} ↗
            </a>
          </div>
        </div>
      </SectionVisibility>
      <header className="site-header" ref={headerRef}>
        <div className="wrap header-inner">
          <Link className="brand" href="/" aria-label={messages.logoAlt}>
            <Image src={logo} alt={messages.logoAlt} width={55} height={55} />
            <span>
              <strong>{data.site.name}</strong>
              <small>{data.site.tagline}</small>
            </span>
          </Link>
          <SectionVisibility id="site.header.navigation">
            <>
              <button
                type="button"
                className="menu-toggle"
                onClick={() => {
                  setOpen(!open);
                  if (open) setExpanded(null);
                }}
                aria-label={open ? messages.menuClose : messages.menuOpen}
                aria-expanded={open}
                aria-controls="primary-navigation"
              >
                {open ? "✕" : "☰"}
              </button>
              <nav
                id="primary-navigation"
                className={open ? "main-nav is-open" : "main-nav"}
                aria-label={messages.navigation}
              >
                {navigationItems.map((item) => {
                  const children = item.children?.filter(
                    (child) =>
                      isSubMenuItemVisible(item.id, child.id) &&
                      isNavigationRouteVisible(child.url),
                  );
                  const childIsActive = children?.some((child) =>
                    isActivePath(child.url),
                  ) ?? false;
                  const itemIsActive = isActivePath(item.url) || childIsActive;
                  const dropdownIsOpen = expanded === item.id;

                  return (
                  <div
                    className={itemIsActive ? "nav-item is-active" : "nav-item"}
                    key={item.url}
                    onMouseEnter={() => {
                      if (
                        children?.length &&
                        window.matchMedia("(hover: hover) and (pointer: fine)").matches
                      ) {
                        setExpanded(item.id);
                      }
                    }}
                    onMouseLeave={(event) => {
                      if (
                        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
                        !event.currentTarget.contains(document.activeElement)
                      ) {
                        setExpanded((current) =>
                          current === item.id ? null : current,
                        );
                      }
                    }}
                    onFocus={(event) => {
                      if (
                        children?.length &&
                        event.target instanceof HTMLAnchorElement
                      ) {
                        setExpanded(item.id);
                      }
                    }}
                    onBlur={(event) => {
                      const nextTarget = event.relatedTarget;
                      if (
                        !(nextTarget instanceof Node) ||
                        !event.currentTarget.contains(nextTarget)
                      ) {
                        setExpanded((current) =>
                          current === item.id ? null : current,
                        );
                      }
                    }}
                  >
                    <div className={itemIsActive ? "nav-item-line is-active" : "nav-item-line"}>
                      <Link
                        href={item.url}
                        onClick={() => {
                          setOpen(false);
                          setExpanded(null);
                        }}
                        aria-current={currentPath === item.url ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                      {children?.length ? (
                        <button
                          type="button"
                          className="dropdown-toggle"
                          aria-label={`${item.label} ${messages.submenu}`}
                          aria-expanded={dropdownIsOpen}
                          aria-controls={`submenu-${item.id}`}
                          onClick={() => setExpanded(
                            dropdownIsOpen ? null : item.id,
                          )}
                        >
                          <span aria-hidden="true">
                            {dropdownIsOpen ? "−" : "+"}
                          </span>
                        </button>
                      ) : null}
                    </div>
                    {children?.length ? (
                      <div
                        className={`nav-dropdown ${dropdownIsOpen ? "dropdown-open" : ""}`}
                        id={`submenu-${item.id}`}
                      >
                        {children.map((child) => (
                          <Link
                            className={isActivePath(child.url) ? "is-active" : undefined}
                            href={child.url}
                            key={child.url}
                            aria-current={currentPath === child.url ? "page" : undefined}
                            onClick={() => {
                              setOpen(false);
                              setExpanded(null);
                            }}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  );
                })}
                {isMainMenuItemVisible("admissions") &&
                  isNavigationRouteVisible("/admission-procedure") && (
                  <Link
                    className="nav-admission"
                    href="/admission-procedure"
                    onClick={() => {
                      setOpen(false);
                      setExpanded(null);
                    }}
                  >
                    {messages.preAdmission}
                  </Link>
                )}
                <div
                  className="locale-switcher"
                  role="group"
                  aria-label={messages.language}
                >
                  <button
                    type="button"
                    aria-pressed={locale === "bn"}
                    onClick={() => {
                      setLocale("bn");
                      setOpen(false);
                      setExpanded(null);
                    }}
                  >
                    BN
                  </button>
                  <button
                    type="button"
                    aria-pressed={locale === "en"}
                    onClick={() => {
                      setLocale("en");
                      setOpen(false);
                      setExpanded(null);
                    }}
                  >
                    EN
                  </button>
                </div>
              </nav>
            </>
          </SectionVisibility>
        </div>
      </header>
    </>
  );
}
