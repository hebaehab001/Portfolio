import SectionTitle from "../ui/modals/SectionTitle";
import Link from "next/link";
import GlassCard from "../ui/GlassEffect/GlassCard";

export default function ContactSection({ contact }) {
  return (
    <section id="contacts" className="section-padding pb-10">
      <SectionTitle variant="violet">Get in Touch</SectionTitle>
      <p className="text-responsive-lg text-center max-w-3xl mx-auto">
        {contact.description}
      </p>
      <div className="grid-responsive-4 mt-10">
        <a
          href={"tel:" + contact.phone}
          className="col-span-1 block w-full h-full"
          aria-label={`Call ${contact.phone}`}
        >
          <GlassCard variant="violet" className="h-full">
            <h3 className="text-xl  capitalize font-bold mb-2">Phone</h3>
            <p className="text-lg">{contact.phone}</p>
          </GlassCard>
        </a>
        <a
          href={"mailto:" + contact.email}
          className="col-span-1 block w-full h-full"
          aria-label={`Email ${contact.email}`}
        >
          <GlassCard variant="violet" className="h-full">
            <h3 className="text-xl  capitalize font-bold mb-2">Email</h3>
            <p className="text-lg">{contact.email}</p>
          </GlassCard>
        </a>
        <Link
          href={contact.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-1 block w-full h-full"
          aria-label={`Visit LinkedIn profile: @${contact.linkedin.username}`}
        >
          <GlassCard variant="violet" className="h-full">
            <h3 className="text-xl  capitalize font-bold mb-2">LinkedIn</h3>
            <p className="text-lg">@{contact.linkedin.username}</p>
          </GlassCard>
        </Link>
        <Link
          href={contact.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-1 block w-full h-full"
          aria-label={`Visit GitHub profile: @${contact.github.username}`}
        >
          <GlassCard variant="violet" className="h-full">
            <h3 className="text-xl  capitalize font-bold mb-2">GitHub</h3>
            <p className="text-lg">@{contact.github.username}</p>
          </GlassCard>
        </Link>
      </div>
    </section>
  );
}