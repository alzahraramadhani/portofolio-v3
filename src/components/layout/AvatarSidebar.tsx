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
        {/* Image and logo */}
        <div className="relative mb-[3.6rem] md:mb-[4.4rem] lg:mb-0">
          <div className="avatar-header mb-[1rem] flex items-center 2xl:mb-[2rem]">
            <div className="h-[6rem] w-[6rem] shrink-0 2xl:h-[7.5rem] 2xl:w-[7.5rem]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="85"
                height="85"
                viewBox="0 0 85 85"
                className="h-auto w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="portfolioLogoGradient"
                    gradientUnits="userSpaceOnUse"
                    x1="9.9604"
                    y1="75.0338"
                    x2="75.0387"
                    y2="9.9555"
                  >
                    <stop offset="0" stopColor="var(--accent)" />
                    <stop offset="1" stopColor="var(--secondary)" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#portfolioLogoGradient)"
                  d="M51,0H34C15.2,0,0,15.2,0,34v17c0,14.3,8.9,26.6,21.4,31.6c0,0,0,0,0,0l0,0C25.3,84.1,29.5,85,34,85h17c6,0,11.7-1.6,16.6-4.3c0.1-0.1,0.2-0.1,0.3-0.2C78.1,74.6,85,63.6,85,51V34C85,15.2,69.8,0,51,0z M83,51c0,10.7-5.3,20.2-13.4,26v-2.5v-3.9h3.9v-3.9h-3.9v-3.9h3.9v-3.9h-3.9H67v-3.9V51h-3.9v3.9v3.9h2.6v3.9v3.9v3.9h-3.9h-3.9v3.9h3.9h3.9v3.9v1C61.3,81.7,56.3,83,51,83H34c-4.5,0-8.7-0.9-12.6-2.6v-2v-3.9h3.9h3.9v-3.9h-3.9h-3.9v-3.9v-3.9v-3.9H24v-3.9V51h-3.9v3.9v3.9h-2.6h-3.9v3.9h3.9v3.9h-3.9v3.9h3.9v3.9v3.9C8.2,72.8,2,62.6,2,51V34C2,16.4,16.4,2,34,2h17c17.6,0,32,14.4,32,32V51z M50.1,54.9H54v3.9v3.9h-3.9v-3.9V54.9z M33.1,54.9H37v3.9v3.9h-3.9v-3.9V54.9z M27.9,51H24v-3.9v-3.9v-3.9h3.9v3.9v3.9V51z M31.8,39.3h-3.9v-3.9h3.9V39.3z M31.8,43.2v-3.9h3.9v3.9H31.8z M63.1,47.1V51h-3.9v-3.9v-3.9v-3.9h3.9v3.9V47.1z M35.7,47.1v-3.9h3.9h3.9h3.9h3.9v3.9h-3.9h-3.9h-3.9H35.7z M59.2,39.3h-3.9v-3.9h3.9V39.3z M55.3,43.2h-3.9v-3.9h3.9V43.2z"
                />
              </svg>
            </div>
            <div className="pl-[2rem]">
              <p className="text-t-bright font-sans text-[2.8rem] leading-[1.06] font-bold 2xl:text-[3.6rem]">
                {PROFILE_INFO.firstName}
                <br />
                {PROFILE_INFO.lastName}
              </p>
            </div>
          </div>

          <div className="avatar-photo rounded-pf-l mb-[0.8rem] aspect-square w-full overflow-hidden">
            <img
              src={PROFILE_INFO.avatar}
              alt={`${PROFILE_INFO.fullName} Avatar`}
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </div>

        {/* Specialization */}
        <div className="relative mb-[3rem] md:mb-[4rem] lg:mb-0">
          <h6>
            <small className="top">Specialization:</small>
            {PROFILE_INFO.specializationLines[0]}
            <br />
            {PROFILE_INFO.specializationLines[1]}
          </h6>
        </div>

        {/* Location */}
        <div className="relative mb-[3rem] md:mb-[4rem] lg:mb-0">
          <h6>
            <small className="top">Based in:</small>
            {PROFILE_INFO.location}
          </h6>
        </div>

        {/* Socials and CTA button */}
        <div className="relative mb-0">
          <div className="mb-[1rem]">
            <ul className="m-0 flex list-none justify-between p-0">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <a
                    className="group text-t-bright before:border-stroke-controls before:bg-base-tint before:ease-portfolio fine-hover:xl:hover:before:scale-[1.08] relative inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center border-0 bg-transparent p-0 no-underline outline-none select-none before:absolute before:inset-0 before:block before:rounded-[2rem] before:border before:transition-transform before:duration-300 before:will-change-transform before:content-[''] 2xl:h-[5rem] 2xl:w-[5rem] 2xl:before:rounded-[2.2rem] [&_svg]:h-[1.8rem] [&_svg]:w-[1.8rem]"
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
