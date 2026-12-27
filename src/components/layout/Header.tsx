"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  Article,
  ChatDots,
  Envelope,
  HouseSimple,
  MoonStars,
  SquaresFour,
  Sun,
  User,
} from "@phosphor-icons/react";
import { NAV_ITEMS, PROFILE_INFO } from "@/data/portfolio";
import type { NavSectionId } from "@/types/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { RollContent } from "@/components/ui/MotionPrimitives";

function NavIcon({ id }: { id: NavSectionId }) {
  switch (id) {
    case "home":
      return <HouseSimple weight="bold" aria-hidden="true" />;
    case "portfolio":
      return <SquaresFour weight="bold" aria-hidden="true" />;
    case "about":
      return <User weight="bold" aria-hidden="true" />;
    case "resume":
      return <Article weight="bold" aria-hidden="true" />;
    case "contact":
      return <Envelope weight="bold" aria-hidden="true" />;
  }
}

export function Header() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("home");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: NavSectionId
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  return (
    <header id="header" className="header">
      <div className="header__navigation">
        <nav id="menu" className="menu" aria-label="Main navigation">
          <ul className="menu__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="menu__item">
                  <a
                    className={`menu__link btn${isActive ? " active" : ""}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className="menu__caption">{item.label}</span>
                    <NavIcon id={item.id} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="header__controls">
        <button
          id="color-switcher"
          className="color-switcher header__switcher btn"
          type="button"
          role="switch"
          aria-label="light/dark mode"
          aria-checked={mounted ? theme === "dark" : true}
          onClick={toggleTheme}
        >
          {mounted && theme === "light" ? (
            <MoonStars weight="bold" aria-hidden="true" />
          ) : (
            <Sun weight="bold" aria-hidden="true" />
          )}
        </button>

        <a
          id="notify-trigger"
          className="header__trigger btn"
          href={PROFILE_INFO.mailtoHref}
        >
          <RollContent>
            <span className="trigger__caption">Let&apos;s Talk</span>
            <ChatDots weight="bold" aria-hidden="true" />
          </RollContent>
        </a>
      </div>
    </header>
  );
}
