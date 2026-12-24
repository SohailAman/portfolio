import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Skills } from "@/components/skills/skills";
import { Services } from "@/components/services/services";
import { Projects } from "@/components/projects/projects";
import { Testimonials } from "@/components/testimonials/testimonials";
import { ContactPrompt } from "@/components/contact/contact-prompt";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/footer/footer";
import { SectionReveals } from "@/components/common/section-reveals";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <SectionReveals />
      <ContactPrompt />
    </>
  );
}
