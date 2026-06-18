import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function ContactPage() {
  return (
    <Container className="py-20">
      <SectionHeader eyebrow="Contact" title="Contact placeholder" />
      <ContactForm />
    </Container>
  );
}
