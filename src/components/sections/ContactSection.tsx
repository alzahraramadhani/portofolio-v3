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

const inputClassName =
  "relative m-0 block w-full border-0 border-b-2 border-stroke-elements bg-transparent px-[0.4rem] py-[1.4rem] font-sans text-[2rem] leading-[1.4] font-bold text-t-bright outline-none transition-[border-color] duration-250 ease-in-out placeholder:text-t-placeholder focus:border-accent";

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
    <section
      id="contact"
      className="3xl:pt-[16rem] 3xl:pb-[2rem] py-[6rem] md:py-[7.5rem] lg:pt-[11rem] lg:pb-[4rem] 2xl:pt-[15rem] 2xl:pb-[2rem]"
    >
      {/* Section Title */}
      <div className="3xl:mb-[5.3rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[4rem] px-[1.5rem] md:mb-[5rem] md:px-[6rem] lg:px-[3rem] xl:mb-[4.7rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <SectionSubtitle label="Contact" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2>Let&apos;s make something awesome together!</h2>
        </AnimateInUp>
      </div>

      {/* Contact Form */}
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative mb-[10rem] px-0 md:mb-[13rem] md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:mb-[15rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="relative">
          {/* Reply Message */}
          <div
            className={`absolute top-1/2 left-1/2 max-w-[300px] -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-[600ms] ease-in-out ${
              submitted
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
            aria-live="polite"
          >
            <div className="text-accent mb-[1rem] flex justify-center">
              <Smiley
                weight="bold"
                className="h-[4.4rem] w-[4.4rem]"
                aria-hidden="true"
              />
            </div>
            <p className="text-t-bright mb-[0.375rem] font-sans text-[2.4rem] leading-none font-bold">
              Done!
            </p>
            <span className="text-t-medium block font-sans text-[1.8rem] leading-[1.4] font-normal">
              Thanks for your message. I&apos;ll get back as soon as possible.
            </span>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            id="contact-form"
            className={`relative w-full transition-opacity duration-[600ms] ease-in-out ${
              submitted ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
            onSubmit={handleSubmit}
          >
            <div className="flex w-full flex-wrap">
              <AnimateInUp className="mb-[3rem] w-full flex-none px-[1.5rem] md:w-1/2 2xl:px-[2.5rem]">
                <input
                  type="text"
                  name="Name"
                  placeholder="Your Name*"
                  className={inputClassName}
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.05}
                className="mb-[3rem] w-full flex-none px-[1.5rem] md:w-1/2 2xl:px-[2.5rem]"
              >
                <input
                  type="text"
                  name="Company"
                  placeholder="Company Name"
                  className={inputClassName}
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.08}
                className="mb-[3rem] w-full flex-none px-[1.5rem] md:w-1/2 2xl:px-[2.5rem]"
              >
                <input
                  type="email"
                  name="E-mail"
                  placeholder="Email Adress*"
                  className={inputClassName}
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.12}
                className="mb-[3rem] w-full flex-none px-[1.5rem] md:w-1/2 2xl:px-[2.5rem]"
              >
                <input
                  type="tel"
                  name="Phone"
                  placeholder="Phone Number*"
                  className={inputClassName}
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.15}
                className="mb-[3rem] w-full flex-none px-[1.5rem] 2xl:px-[2.5rem]"
              >
                <textarea
                  name="Message"
                  placeholder="A Few Words*"
                  className={`${inputClassName} h-[16rem] resize-none`}
                  required
                />
              </AnimateInUp>
              <AnimateInUp
                delay={0.18}
                className="mb-0 w-full flex-none px-[1.5rem] 2xl:px-[2.5rem]"
              >
                <button
                  className="group rounded-pf-m text-t-opp-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:ease-portfolio fine-hover:xl:hover:before:scale-[1.03] relative inline-flex h-[5rem] cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-['']"
                  type="submit"
                >
                  <RollContent>
                    <span>Send Message</span>
                    <PaperPlaneTilt
                      weight="bold"
                      className="3xl:h-[2.2rem] 3xl:w-[2.2rem] h-[1.8rem] w-[1.8rem] shrink-0"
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
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative px-0 md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex flex-wrap justify-start px-[0.5rem] 2xl:px-[1.5rem]">
          {SOCIAL_LINKS.map((social, idx) => (
            <AnimateCard
              key={social.id}
              index={idx}
              columns={5}
              y={50}
              className="mt-[2rem] flex w-1/2 px-[1rem] md:w-1/3 xl:w-1/5"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base ease-portfolio fine-hover:hover:border-stroke-controls [&_svg]:text-t-placeholder fine-hover:hover:[&_svg]:text-t-bright relative flex w-full items-center justify-center border p-[3rem] text-center transition-[transform,border-color,background-color] duration-300 will-change-transform fine-hover:hover:scale-[1.05] [&_svg]:h-[6rem] [&_svg]:w-[6rem] [&_svg]:transition-colors [&_svg]:duration-300">
                <SocialIcon id={social.id} />
                <a
                  className="absolute inset-0 block"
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
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <div className="3xl:pt-[5.2rem] 3xl:pb-[5.7rem] pt-[4rem] pb-[4.3rem] md:pt-[4.7rem] md:pb-[5.2rem]">
          <AnimateInUp>
            <p className="3xl:max-w-[92rem] 3xl:text-[4.4rem] bg-[linear-gradient(15deg,var(--t-accent)_0%,var(--t-secondary)_80%)] bg-clip-text font-sans text-[2.6rem] leading-[1.2] font-bold [-webkit-text-fill-color:transparent] [font-variant-numeric:lining-nums] md:max-w-[62rem] md:text-[3rem] 2xl:max-w-[80rem] 2xl:text-[3.8rem]">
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
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <div className="border-stroke-elements flex w-full flex-wrap border-t pt-[4.3rem] pb-[4.2rem] md:pt-[3.3rem] md:pb-[3.2rem] lg:pb-[10.3rem] 2xl:pb-[14.4rem]">
            <div className="mb-[1.7rem] w-full flex-none md:mb-0 md:w-1/3">
              <p className="text-t-bright font-sans text-[1.6rem] leading-[1.2] font-bold [font-variant-numeric:lining-nums]">
                Location
              </p>
              <p className="text-t-muted font-sans text-[1.6rem] leading-[1.4] font-normal [font-variant-numeric:lining-nums]">
                <a
                  className="text-link-bold text-t-muted"
                  href={PROFILE_INFO.locationHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {PROFILE_INFO.location}
                </a>
              </p>
            </div>
            <div className="mb-[1.7rem] w-full flex-none md:mb-0 md:w-1/3">
              <p className="text-t-bright font-sans text-[1.6rem] leading-[1.2] font-bold [font-variant-numeric:lining-nums]">
                Phone
              </p>
              <p className="text-t-muted font-sans text-[1.6rem] leading-[1.4] font-normal [font-variant-numeric:lining-nums]">
                <a
                  className="text-link-bold text-t-muted"
                  href={PROFILE_INFO.phoneHref}
                >
                  {PROFILE_INFO.phone}
                </a>
              </p>
            </div>
            <div className="mb-0 w-full flex-none md:w-1/3">
              <p className="text-t-bright font-sans text-[1.6rem] leading-[1.2] font-bold [font-variant-numeric:lining-nums]">
                Email
              </p>
              <p className="text-t-muted font-sans text-[1.6rem] leading-[1.4] font-normal [font-variant-numeric:lining-nums]">
                <a
                  className="text-link-bold text-t-muted"
                  href={PROFILE_INFO.mailtoHref}
                >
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
