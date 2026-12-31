"use client";

import type { MouseEvent } from "react";
import { PROFILE_INFO, SOCIAL_LINKS } from "@/data/portfolio";
import { RollContent, SocialIcon } from "@/components/ui/MotionPrimitives";

export function AvatarSidebar() {
  const handleContactScroll = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      id="avatar"
      className="avatar-aside 3xl:left-[10rem] relative z-[9] mx-auto h-auto w-[calc(100%-3rem)] origin-top-left pt-[1.5rem] pb-[6rem] md:w-[calc(100%-12rem)] md:pt-[3rem] md:pb-[7.5rem] lg:fixed lg:top-[3rem] lg:left-[3rem] lg:m-0 lg:h-[calc(100%-6rem)] lg:w-[30rem] lg:p-0 xl:left-[6rem] 2xl:top-[5rem] 2xl:left-[8rem] 2xl:h-[calc(100%-10rem)] 2xl:w-[40rem]"
    >
      <div className="avatar-card rounded-pf-xl border-stroke-elements bg-base-tint relative flex h-full w-full flex-col border p-[3rem] lg:justify-between 2xl:p-[5rem]">
        {/* Profile image */}
        <div className="relative mb-[3.6rem] md:mb-[4.4rem] lg:mb-0">
          <div className="avatar-photo rounded-pf-l mb-[0.8rem] aspect-[3/4] w-full overflow-hidden md:mx-auto md:max-w-[38rem] lg:mx-0 lg:max-w-none">
            <img
              src={PROFILE_INFO.avatar}
              alt={`${PROFILE_INFO.fullName} Avatar`}
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </div>

        {/* Specialization */}
        <div className="relative mb-[3rem] md:mb-[4rem] lg:mb-0">
          <h6 className="3xl:text-[2.4rem] text-[2rem] leading-[1.2] md:text-[2.2rem] 2xl:text-[2.3rem]">
            <small className="top 3xl:text-[1.7rem] text-[1.5rem] 2xl:text-[1.6rem]">
              Specialization:
            </small>
            {PROFILE_INFO.specializationLines[0]}
            <br />
            {PROFILE_INFO.specializationLines[1]}
          </h6>
        </div>

        {/* Location */}
        <div className="relative mb-[3rem] md:mb-[4rem] lg:mb-0">
          <h6 className="3xl:text-[2.4rem] text-[2rem] leading-[1.2] md:text-[2.2rem] 2xl:text-[2.3rem]">
            <small className="top 3xl:text-[1.7rem] text-[1.5rem] 2xl:text-[1.6rem]">
              Based in:
            </small>
            {PROFILE_INFO.location}
          </h6>
        </div>

        {/* Socials and CTA button */}
        <div className="relative mb-0">
          <div className="mb-[1rem]">
            <ul className="m-0 grid list-none grid-cols-4 gap-[1rem] p-0">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id} className="w-full">
                  <a
                    className="group text-t-bright before:rounded-pf-m before:border-stroke-controls before:bg-base-tint before:ease-portfolio fine-hover:xl:hover:before:scale-[1.06] relative inline-flex aspect-square max-h-[7.2rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent p-0 no-underline outline-none select-none before:absolute before:inset-0 before:block before:border before:transition-transform before:duration-300 before:will-change-transform before:content-[''] lg:max-h-none [&_svg]:h-[2.4rem] [&_svg]:w-[2.4rem] 2xl:[&_svg]:h-[2.6rem] 2xl:[&_svg]:w-[2.6rem]"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <RollContent fullSize>
                      <SocialIcon id={social.id} />
                    </RollContent>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <a
              className="group rounded-pf-m text-t-opp-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:ease-portfolio fine-hover:xl:hover:before:scale-[1.03] relative inline-flex h-[5rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-['']"
              href="#contact"
              onClick={handleContactScroll}
            >
              <RollContent>
                <span>Let&apos;s Work Together!</span>
              </RollContent>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
