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
    <section id="about" className="inner about">
      {/* Section Title */}
      <div className="content__block section-grid-title">
        <AnimateInUp>
          <SectionSubtitle label="About Me" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2 className="h2__title">
            Turning complex problems into simple design
          </h2>
        </AnimateInUp>
      </div>

      {/* Achievements */}
      <div className="content__block grid-block">
        <div className="achievements">
          {ACHIEVEMENTS.map((item, idx) => (
            <AnimateCard
              key={item.label}
              index={idx}
              columns={3}
              y={50}
              className="achievements__item flex flex-col grid-item"
            >
              <div className="achievements__card">
                <p className="achievements__number">{item.number}</p>
                <p className="achievements__descr">{item.label}</p>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* About Me Data */}
      <div className="content__block grid-block block-large">
        <div className="pf-row justify-between">
          {/* Description */}
          <div className="pf-col-12 pf-col-xl-8 grid-item about-descr">
            <AnimateInUp>
              <p className="about-descr__text">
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
              <p className="about-descr__text">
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
            <AnimateInUp delay={0.14} className="about-descr__btnholder">
              <a
                className="btn mobile-vertical btn-default btn-hover btn-hover-accent"
                href="#0"
              >
                <RollContent>
                  <span>Download CV</span>
                  <DownloadSimple
                    weight="bold"
                    className="btn-icon"
                    aria-hidden="true"
                  />
                </RollContent>
              </a>
            </AnimateInUp>
          </div>

          {/* Personal Info */}
          <div className="pf-col-12 pf-col-xl-4 grid-item about-info">
            <AnimateInUp className="about-info__item">
              <h6>
                <small className="top">Name</small>
                {PROFILE_INFO.fullName}
              </h6>
            </AnimateInUp>
            <AnimateInUp delay={0.06} className="about-info__item">
              <h6>
                <small className="top">Phone</small>
                <a className="text-link-bold" href={PROFILE_INFO.phoneHref}>
                  {PROFILE_INFO.phone}
                </a>
              </h6>
            </AnimateInUp>
            <AnimateInUp delay={0.12} className="about-info__item">
              <h6>
                <small className="top">Email</small>
                <a className="text-link-bold" href={PROFILE_INFO.mailtoHref}>
                  {PROFILE_INFO.aboutEmail}
                </a>
              </h6>
            </AnimateInUp>
            <AnimateInUp delay={0.18} className="about-info__item">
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
      <div className="content__block grid-block">
        <div className="pf-row items-stretch">
          {SERVICES.map((service, idx) => (
            <AnimateCard
              key={service.image}
              index={idx}
              columns={2}
              y={100}
              className="pf-col-12 pf-col-md-6 cards__item grid-item"
            >
              <div className="cards__card">
                <div className="cards__descr">
                  <h4 className="cards__title">
                    {service.titleLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < service.titleLines.length - 1 && <br />}
                      </span>
                    ))}
                  </h4>
                  <div className="cards__tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="rounded-tag tag-outline">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="small cards__text">{service.description}</p>
                </div>
                <div className="cards__image">
                  <img src={service.image} alt={service.titleLines.join(" ")} />
                </div>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>
    </section>
  );
}
