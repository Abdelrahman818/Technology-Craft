import { MessageSquareText } from "lucide-react";
import { PageHero, PageShell } from "../../components/InnerPage";
import ContactForm from "./ContactForm";
export { contactMetadata as metadata } from "../../lib/pageMetadata";

export default function Contact() {
  return (
    <PageShell>
      <PageHero eyebrow="Contact" title="Let&apos;s talk about what needs to improve." icon={MessageSquareText}>
        Tell us your goal, timeline, and what already exists. We&apos;ll help clarify the next useful step.
      </PageHero>
      <ContactForm />
    </PageShell>
  );
}
