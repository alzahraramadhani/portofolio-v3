"use client";

import { ThemeProvider } from "./ThemeProvider";
import { Loader } from "./Loader";
import { Header } from "./Header";
import { SvgBackground } from "./SvgBackground";
import { AvatarSidebar } from "./AvatarSidebar";
import { IntroSection } from "./IntroSection";
import { PortfolioSection } from "./PortfolioSection";
import { AboutSection } from "./AboutSection";
import { ResumeSection } from "./ResumeSection";
import { ContactSection } from "./ContactSection";

export function PortfolioApp() {
  return (
    <ThemeProvider>
      <Loader />
      <Header />
      <SvgBackground />
      <AvatarSidebar />
      <main id="content" className="content">
        <div className="content__wrapper">
          <IntroSection />
          <PortfolioSection />
          <AboutSection />
          <ResumeSection />
          <ContactSection />
        </div>
      </main>
    </ThemeProvider>
  );
}
