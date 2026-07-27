import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { ContactForm } from "./contact-form";
import { ContactInfoList } from "./contact-info-list";
import { NowCard } from "./now-card";

export function Contact() {
  return (
    <SectionFrame id="contact" label="Contact" surface="raised">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          index="06"
          eyebrow="GET IN TOUCH"
          title="Let's"
          highlight="build together"
          description="Open to projects, collabs and ideas. Reply within hours from Gilgit Baltistan, Pakistan."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
          {/* Left: NowCard + info list (fills the empty space) */}
          <div className="flex flex-col gap-4">
            <NowCard />
            <ContactInfoList />
          </div>

          {/* Right: form */}
          <ContactForm />
        </div>
      </Container>
    </SectionFrame>
  );
}
