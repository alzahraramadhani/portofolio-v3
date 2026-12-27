"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { PaperPlaneTilt, Smiley } from "@phosphor-icons/react";
import { PROFILE_INFO, SOCIAL_LINKS } from "@/data/portfolio";
import {
  AnimateCard,
  AnimateInUp,
  RollContent,
  SectionSubtitle,
  SocialIcon,
} from "@/components/ui/MotionPrimitives";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setSubmitted(false);
      formRef.current?.reset();
    }, 5000);
  };

  return (
    <section id="contact" className="inner contact">
      {/* Section Title */}
      <div className="content__block section-title">
        <AnimateInUp>
          <SectionSubtitle label="Contact" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2 className="h2__title">
            Let&apos;s make something awesome together!
          </h2>
        </AnimateInUp>
      </div>

      {/* Contact Form */}
      <div className="content__block grid-block block-grid-large">
        <div className="form-container">
          {/* Reply Message */}
          <div
            className={`form__reply${submitted ? " is-visible" : ""}`}
            aria-live="polite"
          >
            <div className="reply__icon">
              <Smiley weight="bold" aria-hidden="true" />
            </div>
            <p className="reply__title">Done!</p>
            <span className="reply__text">
              Thanks for your message. I&apos;ll get back as soon as possible.
            </span>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            id="contact-form"
            className={`form contact-form${submitted ? " is-hidden" : ""}`}
            onSubmit={handleSubmit}
          >
            <div className="pf-row">
              <AnimateInUp className="pf-col-12 pf-col-md-6 form__item">
                <input
                  type="text"
                  name="Name"
                  placeholder="Your Name*"
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.05}
                className="pf-col-12 pf-col-md-6 form__item"
              >
                <input
                  type="text"
                  name="Company"
                  placeholder="Company Name"
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.08}
                className="pf-col-12 pf-col-md-6 form__item"
              >
                <input
                  type="email"
                  name="E-mail"
                  placeholder="Email Adress*"
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.12}
                className="pf-col-12 pf-col-md-6 form__item"
              >
                <input
                  type="tel"
                  name="Phone"
                  placeholder="Phone Number*"
                  required
                />
              </AnimateInUp>
              <AnimateInUp delay={0.15} className="pf-col-12 form__item">
                <textarea
                  name="Message"
                  placeholder="A Few Words*"
                  required
                />
              </AnimateInUp>
              <AnimateInUp delay={0.18} className="pf-col-12 form__item">
                <button
                  className="btn btn-default btn-hover btn-hover-accent"
                  type="submit"
                >
                  <RollContent>
                    <span>Send Message</span>
                    <PaperPlaneTilt
                      weight="bold"
                      className="btn-icon"
                      aria-hidden="true"
                    />
                  </RollContent>
                </button>
              </AnimateInUp>
            </div>
          </form>
        </div>
      </div>

      {/* Socials Cards */}
      <div className="content__block grid-block">
        <div className="socials-cards">
          {SOCIAL_LINKS.map((social, idx) => (
            <AnimateCard
              key={social.id}
              index={idx}
              columns={5}
              y={50}
              className="socials-cards__item grid-item-s"
            >
              <div className="socials-cards__card">
                <SocialIcon id={social.id} />
                <a
                  className="socials-cards__link"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                />
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* Teaser */}
      <div className="content__block">
        <div className="teaser">
          <AnimateInUp>
            <p className="teaser__text">
              Want to know more about me, tell me about your project or just to
              say hello?{" "}
              <a className="text-link-bold" href={PROFILE_INFO.mailtoHref}>
                Drop me a line
              </a>{" "}
              and I&apos;ll get back as soon as possible.
            </p>
          </AnimateInUp>
        </div>
      </div>

      {/* Contact Lines Footer */}
      <div className="content__block">
        <AnimateInUp className="contact-lines">
          <div className="pf-row contact-lines__item">
            <div className="pf-col-12 pf-col-md-4 contact-lines__data">
              <p className="contact-lines__title">Location</p>
              <p className="contact-lines__text">
                <a
                  className="text-link-bold"
                  href={PROFILE_INFO.locationHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {PROFILE_INFO.location}
                </a>
              </p>
            </div>
            <div className="pf-col-12 pf-col-md-4 contact-lines__data">
              <p className="contact-lines__title">Phone</p>
              <p className="contact-lines__text">
                <a className="text-link-bold" href={PROFILE_INFO.phoneHref}>
                  {PROFILE_INFO.phone}
                </a>
              </p>
            </div>
            <div className="pf-col-12 pf-col-md-4 contact-lines__data">
              <p className="contact-lines__title">Email</p>
              <p className="contact-lines__text">
                <a className="text-link-bold" href={PROFILE_INFO.mailtoHref}>
                  {PROFILE_INFO.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </AnimateInUp>
      </div>
    </section>
  );
}
