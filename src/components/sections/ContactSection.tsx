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

const labelClassName =
  "mb-[1rem] block font-sans text-[1.7rem] leading-none font-bold text-t-bright 2xl:text-[1.9rem]";

const fieldClassName =
  "block w-full rounded-pf-m border border-stroke-elements bg-base px-[2rem] py-[1.6rem] font-sans text-[1.85rem] leading-[1.45] font-medium text-t-bright outline-none transition-[border-color,box-shadow] duration-250 ease-in-out placeholder:text-t-placeholder focus:border-accent focus:ring-2 focus:ring-secondary-rgba 2xl:text-[2rem]";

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
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("Name") ?? "").trim();
    const email = String(formData.get("Email") ?? "").trim();
    const subject = String(formData.get("Subject") ?? "").trim();
    const message = String(formData.get("Message") ?? "").trim();

    const subjectText = subject || `Portfolio Inquiry from ${name}`;
    const bodyLines = [`Name: ${name}`, `Email: ${email}`, "", message].join(
      "\n"
    );
    const mailtoUrl = `mailto:${PROFILE_INFO.contactEmail}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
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
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[6rem] px-[1.5rem] md:mb-[8rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[9rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <div className="rounded-pf-xl border-stroke-elements bg-base-tint relative border p-[2.6rem] md:p-[3.6rem] 2xl:p-[4.4rem]">
            {/* Reply Message */}
            <div
              className={`absolute top-1/2 left-1/2 max-w-[38rem] -translate-x-1/2 -translate-y-1/2 px-[2rem] text-center transition-opacity duration-[600ms] ease-in-out ${
                submitted
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
              aria-live="polite"
            >
              <div className="text-accent mb-[1.2rem] flex justify-center">
                <Smiley
                  weight="bold"
                  className="h-[4.8rem] w-[4.8rem]"
                  aria-hidden="true"
                />
              </div>
              <p className="text-t-bright mb-[0.8rem] font-sans text-[2.6rem] leading-none font-bold">
                Done!
              </p>
              <span className="text-t-medium block font-sans text-[1.85rem] leading-[1.45] font-normal">
                Your email app should open shortly addressed to{" "}
                <strong className="text-t-bright font-bold">
                  {PROFILE_INFO.contactEmail}
                </strong>
                .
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
              <div className="grid grid-cols-1 gap-[2.4rem] md:grid-cols-2 md:gap-[3.2rem]">
                {/* Left column: Name, Email, Subject */}
                <div className="flex flex-col gap-[2.2rem]">
                  <div>
                    <label htmlFor="contact-name" className={labelClassName}>
                      Name <span className="text-t-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="Name"
                      placeholder="e.g. Budi Santoso"
                      className={fieldClassName}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClassName}>
                      Email <span className="text-t-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="Email"
                      placeholder="you@example.com"
                      className={fieldClassName}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className={labelClassName}>
                      Subject <span className="text-t-accent">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="Subject"
                      placeholder="Project inquiry / Collaboration"
                      className={fieldClassName}
                      required
                    />
                  </div>
                </div>

                {/* Right column: Message */}
                <div className="flex flex-col">
                  <label htmlFor="contact-message" className={labelClassName}>
                    Message <span className="text-t-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="Message"
                    placeholder="Tell me about your project, timeline, or idea..."
                    className={`${fieldClassName} min-h-[24rem] flex-1 resize-none`}
                    required
                  />
                </div>
              </div>

              {/* Bottom Action Row */}
              <div className="mt-[3rem] flex flex-wrap items-center md:justify-end">
                <button
                  className="group rounded-pf-m text-t-opp-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:ease-portfolio fine-hover:xl:hover:before:scale-[1.03] relative inline-flex h-[5rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-[''] md:w-auto"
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
              </div>
            </form>
          </div>
        </AnimateInUp>
      </div>

      {/* Teaser */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <div className="pb-[2rem] md:pb-[2.6rem] 2xl:pb-[3rem]">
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

      {/* Socials Cards */}
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative mb-[5rem] px-0 md:mb-[6rem] md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:mb-[7rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex flex-wrap justify-start px-[0.5rem] 2xl:px-[1.5rem]">
          {SOCIAL_LINKS.map((social, idx) => (
            <AnimateCard
              key={social.id}
              index={idx}
              columns={4}
              y={50}
              className="mt-[2rem] flex w-1/2 px-[1rem] xl:w-1/4"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base-tint ease-portfolio fine-hover:hover:border-stroke-controls [&_svg]:text-t-placeholder fine-hover:hover:[&_svg]:text-t-bright relative flex w-full items-center justify-center border p-[3rem] text-center transition-[scale,transform,border-color,background-color] duration-300 will-change-transform fine-hover:hover:scale-[1.05] [&_svg]:h-[6rem] [&_svg]:w-[6rem] [&_svg]:transition-colors [&_svg]:duration-300">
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
