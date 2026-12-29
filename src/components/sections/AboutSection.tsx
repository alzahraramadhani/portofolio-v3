"use client";

import { DownloadSimple } from "@phosphor-icons/react";
import { ACHIEVEMENTS, PROFILE_INFO, SERVICES } from "@/data/portfolio";
import {
  AnimateCard,
  AnimateInUp,
  RollContent,
  SectionSubtitle,
} from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="3xl:pt-[16rem] 3xl:pb-[2rem] py-[6rem] md:py-[7.5rem] lg:pt-[11rem] lg:pb-[4rem] 2xl:pt-[15rem] 2xl:pb-[2rem]"
    >
      {/* Section Title */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[1.4rem] px-[1.5rem] md:mb-[1.9rem] md:px-[6rem] lg:px-[3rem] xl:mb-[1.6rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[0.4rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <SectionSubtitle label="About Me" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2>Turning complex problems into simple design</h2>
        </AnimateInUp>
      </div>

      {/* Achievements */}
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative px-0 md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex flex-col md:flex-row md:items-stretch">
          {ACHIEVEMENTS.map((item, idx) => (
            <AnimateCard
              key={item.label}
              index={idx}
              columns={3}
              y={50}
              className="mt-[3rem] flex w-full flex-col px-[1.5rem] md:w-1/3 2xl:mt-[5rem] 2xl:px-[2.5rem]"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base h-full border p-[3rem] text-center">
                <p className="3xl:text-[8rem] bg-[linear-gradient(15deg,var(--t-accent)_0%,var(--t-secondary)_80%)] bg-clip-text font-sans text-[6rem] leading-none font-bold tracking-[-0.2rem] text-transparent [font-variant-numeric:lining-nums] xl:text-[7rem]">
                  {item.number}
                </p>
                <p className="text-t-bright 3xl:text-[2rem] mt-[0.6rem] font-sans text-[1.6rem] leading-[1.2] font-bold xl:text-[1.8rem]">
                  {item.label}
                </p>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* About Me Data */}
      <div className="3xl:mb-[15.6rem] 3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative mb-[11rem] px-0 md:mb-[13rem] md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:mb-[14.6rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex w-full flex-wrap justify-between">
          {/* Description */}
          <div className="mt-[3rem] w-full flex-none px-[1.5rem] pt-[1rem] md:pt-[2rem] xl:w-2/3 2xl:mt-[5rem] 2xl:px-[2.5rem] 2xl:pt-[0.9rem]">
            <AnimateInUp>
              <p className="mb-[1.5rem] 2xl:mb-[2.1rem]">
                I wonder if I&apos;ve been changed in the night? Let me think.
                Was I the same when I got up this morning? I almost think I can
                remember feeling a little different. But if I&apos;m not the
                same, the{" "}
                <a href="#0" className="text-link">
                  next question
                </a>{" "}
                is &apos;Who in the world am I?&apos; Ah, that&apos;s the great
                puzzle!
              </p>
            </AnimateInUp>
            <AnimateInUp delay={0.08}>
              <p className="mb-0">
                Be what you would seem to be - or, if you&apos;d like it put
                more simply - never imagine yourself not to be otherwise than
                what it might appear to others that what you were or{" "}
                <a href="#0" className="text-link">
                  might have been
                </a>{" "}
                was not otherwise than what you had been would have appeared to
                them to be otherwise.
              </p>
            </AnimateInUp>
            <AnimateInUp
              delay={0.14}
              className="3xl:mt-[3.2rem] mt-[2.5rem] 2xl:mt-[3.1rem]"
            >
              <a
                className="group rounded-pf-m text-t-opp-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:ease-portfolio fine-hover:xl:hover:before:scale-[1.03] relative flex h-[5rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-[''] sm:inline-flex sm:w-auto"
                href="#0"
              >
                <RollContent>
                  <span>Download CV</span>
                  <DownloadSimple
                    weight="bold"
                    className="3xl:h-[2.2rem] 3xl:w-[2.2rem] h-[1.8rem] w-[1.8rem] shrink-0"
                    aria-hidden="true"
                  />
                </RollContent>
              </a>
            </AnimateInUp>
          </div>

          {/* Personal Info */}
          <div className="mt-[3rem] w-full flex-none px-[1.5rem] pt-[1.7rem] md:pt-[2.7rem] xl:w-1/3 2xl:mt-[5rem] 2xl:px-[2.5rem] 2xl:pt-[1.6rem]">
            <AnimateInUp className="3xl:mb-[3.2rem] mb-[2.6rem] 2xl:mb-[3rem]">
              <h6>
                <small className="top">Name</small>
                {PROFILE_INFO.fullName}
              </h6>
            </AnimateInUp>
            <AnimateInUp
              delay={0.06}
              className="3xl:mb-[3.2rem] mb-[2.6rem] 2xl:mb-[3rem]"
            >
              <h6>
                <small className="top">Phone</small>
                <a className="text-link-bold" href={PROFILE_INFO.phoneHref}>
                  {PROFILE_INFO.phone}
                </a>
              </h6>
            </AnimateInUp>
            <AnimateInUp
              delay={0.12}
              className="3xl:mb-[3.2rem] mb-[2.6rem] 2xl:mb-[3rem]"
            >
              <h6>
                <small className="top">Email</small>
                <a className="text-link-bold" href={PROFILE_INFO.mailtoHref}>
                  {PROFILE_INFO.aboutEmail}
                </a>
              </h6>
            </AnimateInUp>
            <AnimateInUp delay={0.18} className="mb-0">
              <h6>
                <small className="top">Location</small>
                <a
                  className="text-link-bold"
                  href={PROFILE_INFO.locationHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {PROFILE_INFO.location}
                </a>
              </h6>
            </AnimateInUp>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative px-0 md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex w-full flex-wrap items-stretch">
          {SERVICES.map((service, idx) => (
            <AnimateCard
              key={service.image}
              index={idx}
              columns={2}
              y={100}
              className="relative mt-[3rem] h-[52rem] w-full flex-none overflow-hidden px-[1.5rem] md:w-1/2 2xl:mt-[5rem] 2xl:h-[62rem] 2xl:px-[2.5rem]"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base flex h-full flex-col overflow-hidden border">
                <div className="p-[3rem] 2xl:p-[5rem]">
                  <h4>
                    {service.titleLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < service.titleLines.length - 1 && <br />}
                      </span>
                    ))}
                  </h4>
                  <div className="3xl:mt-[0.9rem] mt-[0.7rem] flex flex-wrap 2xl:mt-[0.8rem]">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-pf-s border-stroke-elements text-t-medium my-[0.5rem] mr-[1rem] inline-flex h-[3.4rem] items-center border bg-transparent px-[1.4rem] font-sans text-[1.5rem] leading-none font-normal [font-variant-numeric:lining-nums]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="small mt-[2.3rem]">{service.description}</p>
                </div>
                <div className="relative flex min-h-0 flex-1">
                  <img
                    src={service.image}
                    alt={service.titleLines.join(" ")}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>
    </section>
  );
}
