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
    <header
      id="header"
      className="3xl:h-[6rem] 3xl:w-[calc(100%-50rem)] 3xl:pr-[10rem] 3xl:pl-[5rem] fixed bottom-[1.5rem] left-1/2 z-[11] flex h-[4.4rem] w-auto -translate-x-1/2 items-center justify-between rounded-[2rem] bg-black/[0.03] backdrop-blur-[10px] md:bottom-[3rem] lg:top-[3rem] lg:right-0 lg:bottom-auto lg:left-auto lg:h-[5rem] lg:w-[calc(100%-33rem)] lg:translate-x-0 lg:bg-transparent lg:px-[3rem] lg:backdrop-blur-none xl:w-[calc(100%-36rem)] xl:pr-[6rem] xl:pl-[3rem] 2xl:top-[5rem] 2xl:w-[calc(100%-48rem)] 2xl:pr-[8rem] 2xl:pl-[5rem]"
    >
      <div>
        <nav id="menu" aria-label="Main navigation">
          <ul className="m-0 flex list-none items-center justify-start p-0 lg:gap-[1rem]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="inline-flex">
                  <a
                    className={`lg:rounded-pf-m 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] relative inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] p-0 text-[1.8rem] whitespace-nowrap no-underline transition-all duration-300 ease-in-out outline-none select-none lg:h-[5rem] lg:w-[5rem] xl:w-auto xl:px-[2rem] xl:font-sans xl:text-[1.6rem] xl:leading-[5rem] xl:font-bold [&_svg]:relative [&_svg]:h-[1.8rem] [&_svg]:w-[1.8rem] xl:[&_svg]:hidden ${
                      isActive
                        ? "bg-base-opp text-t-opp-bright lg:border-stroke-controls-neutral lg:text-t-bright border-0 lg:border lg:bg-transparent lg:backdrop-blur-[6px]"
                        : "text-t-disabled fine-hover:xl:hover:text-t-bright border-0 bg-transparent lg:border lg:border-transparent lg:backdrop-blur-[10px]"
                    }`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className="hidden xl:inline">{item.label}</span>
                    <NavIcon id={item.id} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="flex items-center justify-end lg:gap-[1rem]">
        <button
          id="color-switcher"
          className="text-t-muted lg:rounded-pf-m fine-hover:lg:hover:text-t-bright 3xl:h-[6rem] 3xl:w-[6rem] 3xl:[&_svg]:h-[2.2rem] 3xl:[&_svg]:w-[2.2rem] relative inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] border-0 bg-transparent p-0 text-[1.6rem] no-underline transition-all duration-300 ease-in-out outline-none select-none lg:h-[5rem] lg:w-[5rem] lg:backdrop-blur-[10px] [&_svg]:h-[1.8rem] [&_svg]:w-[1.8rem]"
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
          className="group text-t-opp-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:ease-portfolio lg:before:rounded-pf-m fine-hover:xl:hover:before:scale-[1.03] 3xl:[&_svg]:h-[2.2rem] 3xl:[&_svg]:w-[2.2rem] relative inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[1.6rem] whitespace-nowrap no-underline outline-none select-none before:absolute before:inset-0 before:block before:rounded-[2rem] before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-[''] lg:h-[5rem] lg:w-auto lg:px-[2rem] lg:font-sans lg:text-[1.6rem] lg:leading-[5rem] lg:font-bold [&_svg]:h-[1.8rem] [&_svg]:w-[1.8rem] [&_svg]:shrink-0"
          href={PROFILE_INFO.mailtoHref}
        >
          <RollContent>
            <span className="hidden lg:inline">Let&apos;s Talk</span>
            <ChatDots weight="bold" aria-hidden="true" />
          </RollContent>
        </a>
      </div>
    </header>
  );
}
