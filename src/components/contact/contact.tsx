import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { ContactForm } from "./contact-form";
import { ContactInfoList } from "./contact-info-list";
import { NowCard } from "./now-card";

export function Contact() {
  return (
    <SectionFrame id="contact" label="Contact" surface="raised">
      <Container className="flex flex-col gap-5 sm:gap-7 lg:gap-10">
        <SectionHeader
          index="06"
          eyebrow="GET IN TOUCH"
          title="Let's"
          highlight="build together"
          description="Open to projects, collabs and ideas. Reply within hours from Gilgit Baltistan, Pakistan."
        />

        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[auto_1fr] lg:gap-x-6">
          <div className="lg:col-start-1 lg:row-start-1">
            <NowCard />
          </div>
          <div className="grid min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ContactForm />
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <ContactInfoList />
          </div>
        </div>
      </Container>
    </SectionFrame>
  );
}
