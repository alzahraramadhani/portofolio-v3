"use client";

import { ThemeProvider } from "./providers/ThemeProvider";
import { Loader } from "./layout/Loader";
import { Header } from "./layout/Header";
import { SvgBackground } from "./layout/SvgBackground";
import { AvatarSidebar } from "./layout/AvatarSidebar";
import { IntroSection } from "./sections/IntroSection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { AboutSection } from "./sections/AboutSection";
import { ResumeSection } from "./sections/ResumeSection";
import { ContactSection } from "./sections/ContactSection";

export function PortfolioApp() {
  return (
    <ThemeProvider>
      <Loader />
      <Header />
      <SvgBackground />
      <AvatarSidebar />
      <main
        id="content"
        className="3xl:pl-[500px] relative z-[1] h-auto w-full min-w-[360px] lg:pl-[330px] xl:pl-[360px] 2xl:pl-[480px]"
      >
        <div className="relative">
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
